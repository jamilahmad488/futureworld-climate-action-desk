import type { VercelRequest, VercelResponse } from "@vercel/node";
import OpenAI from "openai";
import { z } from "zod";
// Vercel executes this function as native ESM. Keep explicit .js extensions so
// Node can resolve the compiled runtime modules in the serverless bundle.
import { buildDemoPackage, buildReadinessPassport, classifyConflict } from "../src/engine.js";
import { selectEvidence } from "../src/evidence.js";
import type { ActionPackage, Scenario } from "../src/types.js";

const scenarioSchema = z.object({
  pathway: z.enum(["integrated", "finance", "governance", "restoration", "case-study"]),
  geographicMode: z.enum(["international", "country", "community"]),
  countryOrRegion: z.string().trim().min(2).max(120),
  locality: z.string().trim().max(160),
  primaryProblem: z.string().trim().min(10).max(2000),
  userGoal: z.string().trim().min(10).max(2000),
  tenureStatus: z.string().trim().max(240),
  fundingStage: z.string().trim().max(120),
  restorationObjective: z.string().trim().max(1000),
  sensitiveInformationConfirmedAbsent: z.literal(true),
  humanReviewAcknowledged: z.literal(true)
});

const modelResultSchema = z.object({
  scenarioSummary: z.string().min(40),
  recommendedInterventions: z.array(z.object({
    sequence: z.number().int().positive(),
    title: z.string(),
    purpose: z.string(),
    timeframe: z.string(),
    responsibleActor: z.string(),
    resourceIntensity: z.enum(["Low", "Medium", "High"]),
    evidenceIds: z.array(z.string()),
    safeguards: z.array(z.string()).min(1)
  })).min(2).max(6),
  financeReadiness: z.object({
    stage: z.string(),
    gaps: z.array(z.string()),
    nextActions: z.array(z.string())
  }),
  monitoringIndicators: z.array(z.string()),
  uncertainties: z.array(z.string()).min(1),
  humanReview: z.array(z.string()).min(1)
});

const outputJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["scenarioSummary", "recommendedInterventions", "financeReadiness", "monitoringIndicators", "uncertainties", "humanReview"],
  properties: {
    scenarioSummary: { type: "string" },
    recommendedInterventions: {
      type: "array",
      minItems: 2,
      maxItems: 6,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["sequence", "title", "purpose", "timeframe", "responsibleActor", "resourceIntensity", "evidenceIds", "safeguards"],
        properties: {
          sequence: { type: "integer", minimum: 1 },
          title: { type: "string" },
          purpose: { type: "string" },
          timeframe: { type: "string" },
          responsibleActor: { type: "string" },
          resourceIntensity: { type: "string", enum: ["Low", "Medium", "High"] },
          evidenceIds: { type: "array", items: { type: "string" } },
          safeguards: { type: "array", items: { type: "string" }, minItems: 1 }
        }
      }
    },
    financeReadiness: {
      type: "object",
      additionalProperties: false,
      required: ["stage", "gaps", "nextActions"],
      properties: {
        stage: { type: "string" },
        gaps: { type: "array", items: { type: "string" } },
        nextActions: { type: "array", items: { type: "string" } }
      }
    },
    monitoringIndicators: { type: "array", items: { type: "string" } },
    uncertainties: { type: "array", items: { type: "string" }, minItems: 1 },
    humanReview: { type: "array", items: { type: "string" }, minItems: 1 }
  }
} as const;

const boundaries = [
  "Decision support only—not legal advice, title determination or authorization.",
  "No funding opportunity, award or eligibility is guaranteed.",
  "No field impact is claimed without verified monitoring evidence.",
  "Human approval is required before external use or publication."
];

function setSecurityHeaders(response: VercelResponse) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
}

export default async function handler(request: VercelRequest, response: VercelResponse) {
  setSecurityHeaders(response);

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const declaredLength = Number(request.headers["content-length"] || 0);
  if (declaredLength > 32_768) return response.status(413).json({ error: "Request exceeds 32 KB." });

  const parsed = scenarioSchema.safeParse(request.body);
  if (!parsed.success) {
    return response.status(400).json({ error: "Invalid scenario", details: z.treeifyError(parsed.error) });
  }

  const scenario = parsed.data as Scenario;
  if (classifyConflict(scenario) === "RED") {
    return response.status(200).json(buildDemoPackage(scenario));
  }

  if (!process.env.OPENAI_API_KEY) {
    return response.status(503).json({ error: "AI generation is not configured. Use the transparent demo package." });
  }

  const evidence = selectEvidence(scenario);
  const allowedIds = new Set(evidence.map((record) => record.id));
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const completion = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.6-sol",
      store: false,
      reasoning: { effort: "medium" },
      max_output_tokens: 4000,
      input: [
        {
          role: "developer",
          content: "You are the FWI Climate Action Desk. Produce practical, conflict-sensitive decision support. Use only supplied evidence for external factual claims. Cite exact evidence IDs. Treat scenario statements as user-supplied and unverified. Never determine ownership, promise funding, invent a law, grant, consent, result or source. Preserve uncertainties and competent human review. Return only the required JSON object."
        },
        {
          role: "user",
          content: JSON.stringify({ scenario, evidence })
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "fwi_climate_action_package",
          strict: true,
          schema: outputJsonSchema
        }
      }
    } as Parameters<typeof client.responses.create>[0]) as { output_text: string };

    const modelResult = modelResultSchema.parse(JSON.parse(completion.output_text));
    const invalidCitation = modelResult.recommendedInterventions
      .flatMap((item) => item.evidenceIds)
      .find((id) => !allowedIds.has(id));

    if (invalidCitation) throw new Error("Model returned an evidence ID outside the selected pack.");

    const conflictLevel = classifyConflict(scenario);

    const result: ActionPackage = {
      metadata: {
        generatedAt: new Date().toISOString(),
        engine: "GPT-5.6",
        pathway: scenario.pathway,
        geographicMode: scenario.geographicMode,
        jurisdictionConfidence: evidence.some((record) => record.layer !== "international") ? "medium" : "low",
        evidenceCount: evidence.length,
        status: evidence.length ? "DRAFT_FOR_HUMAN_REVIEW" : "LIMITED_EVIDENCE"
      },
      ...modelResult,
      conflictAndSafeguardScreen: {
        level: conflictLevel,
        finding: conflictLevel === "AMBER"
          ? "Unsettled rights are material. Restrict irreversible investment pending consultation, documentation and lawful review."
          : "No material dispute was declared; routine safeguards still apply."
      },
      readinessPassport: buildReadinessPassport(scenario, evidence.length),
      boundaries,
      sources: evidence
    };

    return response.status(200).json(result);
  } catch (error) {
    console.error("Generation failed", error instanceof Error ? error.message : "Unknown error");
    const apiStatus = error && typeof error === "object" && "status" in error
      ? Number((error as { status?: unknown }).status)
      : 0;
    if (apiStatus === 429) {
      return response.status(429).json({ error: "OpenAI API quota is not currently available. The transparent deterministic fallback remains usable." });
    }
    if (apiStatus === 401 || apiStatus === 403) {
      return response.status(503).json({ error: "OpenAI API credentials were rejected. The transparent deterministic fallback remains usable." });
    }
    return response.status(502).json({ error: "A validated action package could not be generated. Please retry." });
  }
}
