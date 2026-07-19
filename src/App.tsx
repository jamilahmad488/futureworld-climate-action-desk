import { useMemo, useState } from "react";
import { buildDemoPackage, validateScenario } from "./engine";
import { emptyScenario, type ActionPackage, type Pathway, type Scenario } from "./types";

const pathwayCards: Array<{ id: Pathway; number: string; title: string; short: string; tone: string }> = [
  { id: "finance", number: "01", title: "Climate finance", short: "Turn a need into a readiness pathway—not a funding promise.", tone: "cyan" },
  { id: "governance", number: "02", title: "Forest governance", short: "Map rights, institutions and safe settlement steps without deciding ownership.", tone: "amber" },
  { id: "restoration", number: "03", title: "Watershed restoration", short: "Sequence community-led, ecologically grounded restoration.", tone: "green" },
  { id: "case-study", number: "04", title: "Evidence to action", short: "Convert verified practice into transparent, transferable lessons.", tone: "violet" }
];

const samples: Array<{ label: string; description: string; scenario: Scenario }> = [
  {
    label: "Bajaur integrated case",
    description: "Restoration + unsettled access + early finance",
    scenario: { ...emptyScenario, sensitiveInformationConfirmedAbsent: true, humanReviewAcknowledged: true }
  },
  {
    label: "International dryland",
    description: "Global principles; no country legal claims",
    scenario: {
      ...emptyScenario,
      pathway: "restoration",
      geographicMode: "international",
      countryOrRegion: "Dryland region",
      locality: "",
      primaryProblem: "Land degradation, erosion and increasing water stress affect dispersed rural communities.",
      userGoal: "Develop a low-regret restoration pathway that can be localized after field assessment.",
      tenureStatus: "Not assessed",
      fundingStage: "Problem definition",
      restorationObjective: "Improve soil stability, water retention and ecosystem resilience.",
      sensitiveInformationConfirmedAbsent: true,
      humanReviewAcknowledged: true
    }
  },
  {
    label: "Finance readiness",
    description: "Incomplete Pakistan concept; no invented grant",
    scenario: {
      ...emptyScenario,
      pathway: "finance",
      geographicMode: "country",
      countryOrRegion: "Pakistan",
      locality: "",
      primaryProblem: "A community adaptation concept lacks a baseline, costed results framework and safeguard documentation.",
      userGoal: "Identify the most important readiness gaps and a practical concept-development sequence.",
      tenureStatus: "No dispute declared",
      fundingStage: "Early concept",
      restorationObjective: "",
      sensitiveInformationConfirmedAbsent: true,
      humanReviewAcknowledged: true
    }
  }
];

function FieldLabel({ children, optional = false }: { children: React.ReactNode; optional?: boolean }) {
  return <span className="field-label">{children}{optional && <em>optional</em>}</span>;
}

function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`pill pill-${tone}`}>{children}</span>;
}

function StatusMark({ status }: { status: ActionPackage["metadata"]["status"] }) {
  const label = status.replaceAll("_", " ");
  const tone = status === "BLOCKED" ? "red" : status === "LIMITED_EVIDENCE" ? "amber" : "green";
  return <Pill tone={tone}>{label}</Pill>;
}

function ActionPackageView({ result, notice }: { result: ActionPackage; notice: string }) {
  const download = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `fwi-action-package-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="result" id="action-package" aria-live="polite">
      <div className="result-head">
        <div>
          <div className="eyebrow">Climate action package</div>
          <h2>Review-ready decision support</h2>
          <div className="result-meta">
            <StatusMark status={result.metadata.status} />
            <Pill tone="blue">{result.metadata.engine}</Pill>
            <Pill>{result.metadata.evidenceCount} evidence records</Pill>
          </div>
        </div>
        <div className="result-actions">
          <button className="button button-secondary" onClick={download}>Download JSON</button>
          <button className="button button-secondary" onClick={() => window.print()}>Print</button>
        </div>
      </div>

      {notice && <div className="notice"><strong>Generation note</strong>{notice}</div>}
      <div className={`screening screening-${result.conflictAndSafeguardScreen.level.toLowerCase()}`}>
        <div className="screening-level">{result.conflictAndSafeguardScreen.level}</div>
        <div><strong>Conflict & safeguard screen</strong><p>{result.conflictAndSafeguardScreen.finding}</p></div>
      </div>

      <article className="result-card summary-card">
        <span className="section-number">01</span>
        <div><h3>Scenario summary</h3><p>{result.scenarioSummary}</p></div>
      </article>

      <div className="result-grid">
        <article className="result-card interventions-card">
          <span className="section-number">02</span>
          <div className="wide">
            <h3>Recommended sequence</h3>
            {result.recommendedInterventions.length === 0 ? <p>Operational recommendations are withheld because a hard stop was detected.</p> : (
              <ol className="timeline">
                {result.recommendedInterventions.map((item) => (
                  <li key={`${item.sequence}-${item.title}`}>
                    <span className="timeline-dot">{item.sequence}</span>
                    <div>
                      <div className="intervention-title"><h4>{item.title}</h4><Pill>{item.timeframe}</Pill></div>
                      <p>{item.purpose}</p>
                      <div className="micro-meta"><span>{item.responsibleActor}</span><span>{item.resourceIntensity} resources</span></div>
                      <div className="citation-row">{item.evidenceIds.map((id) => <code key={id}>{id}</code>)}</div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </article>

        <article className="result-card">
          <span className="section-number">03</span>
          <div><h3>Finance readiness</h3><Pill tone="blue">{result.financeReadiness.stage}</Pill><h4>Material gaps</h4><ul>{result.financeReadiness.gaps.map((item) => <li key={item}>{item}</li>)}</ul><h4>Next actions</h4><ul>{result.financeReadiness.nextActions.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>

        <article className="result-card">
          <span className="section-number">04</span>
          <div><h3>Monitoring indicators</h3><ul className="check-list">{result.monitoringIndicators.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>

        <article className="result-card">
          <span className="section-number">05</span>
          <div><h3>Uncertainties</h3><ul>{result.uncertainties.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>

        <article className="result-card">
          <span className="section-number">06</span>
          <div><h3>Human review</h3><ul className="check-list">{result.humanReview.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>
      </div>

      <article className="sources-card">
        <div className="sources-head"><div><div className="eyebrow">Traceable evidence</div><h3>Sources supplied to the package</h3></div><Pill>{result.sources.length} records</Pill></div>
        <div className="source-list">
          {result.sources.map((source) => (
            <a href={source.url} target="_blank" rel="noreferrer" key={source.id} className="source-item">
              <code>{source.id}</code><div><strong>{source.title}</strong><span>{source.issuer} · {source.layer} · {source.reliability} reliability</span><small>{source.useLimit}</small></div><span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </article>

      <div className="boundary-box"><strong>Authority boundary</strong><ul>{result.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div>
    </section>
  );
}

export default function App() {
  const [scenario, setScenario] = useState<Scenario>(emptyScenario);
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState<ActionPackage | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const progress = useMemo(() => {
    const checks = [scenario.countryOrRegion, scenario.primaryProblem, scenario.userGoal, scenario.sensitiveInformationConfirmedAbsent, scenario.humanReviewAcknowledged];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [scenario]);

  const update = <K extends keyof Scenario>(key: K, value: Scenario[K]) => setScenario((current) => ({ ...current, [key]: value }));

  const generate = async () => {
    const validationErrors = validateScenario(scenario);
    setErrors(validationErrors);
    if (validationErrors.length) return;
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scenario)
      });
      if (!response.ok) throw new Error("AI endpoint unavailable");
      const payload = await response.json() as ActionPackage;
      setResult(payload);
    } catch {
      setResult(buildDemoPackage(scenario));
      setNotice("The live GPT-5.6 endpoint is not configured in this environment, so the package below was produced by the transparent deterministic demonstration engine. It is labelled accordingly and makes no AI-generated claim.");
    } finally {
      setBusy(false);
      window.setTimeout(() => document.getElementById("action-package")?.scrollIntoView({ behavior: "smooth" }), 100);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="FutureWorld Climate Action Desk home">
          <img src="/assets/fwi-logo-master.svg" alt="FutureWorld Intelligence" />
          <span><strong>Climate Action Desk</strong><small>Evidence → Action</small></span>
        </a>
        <nav><a href="#pathways">Pathways</a><a href="#desk">Action desk</a><a href="#principles">Safeguards</a></nav>
        <a className="header-cta" href="#desk">Start a scenario <span>↘</span></a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> OpenAI Build Week 2026 · Functional MVP</div>
            <h1>Move from climate risk<br />to <span>reviewable action.</span></h1>
            <p>One evidence-grounded desk for climate finance readiness, conflict-sensitive forest governance and community-led watershed restoration.</p>
            <div className="hero-actions"><a href="#desk" className="button button-primary">Build an action package <span>→</span></a><a href="#samples" className="button button-ghost">Explore demo scenarios</a></div>
            <div className="trust-row"><span>Sources visible</span><span>Assumptions labelled</span><span>Human approval required</span></div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="planet"><div className="planet-grid" /><div className="planet-light" /></div>
            <div className="signal-card signal-finance"><span>FINANCE</span><strong>Readiness gaps mapped</strong><small>No funding promise</small></div>
            <div className="signal-card signal-governance"><span>GOVERNANCE</span><strong>Rights & risks screened</strong><small>No title decision</small></div>
            <div className="signal-card signal-restoration"><span>RESTORATION</span><strong>Actions sequenced</strong><small>Field review required</small></div>
          </div>
        </section>

        <section className="impact-strip">
          <div><strong>3</strong><span>evidence layers</span><small>international → country → community</small></div>
          <div><strong>4</strong><span>action pathways</span><small>finance · governance · restoration · cases</small></div>
          <div><strong>0</strong><span>automated authorities</span><small>humans retain every consequential decision</small></div>
        </section>

        <section className="section pathways" id="pathways">
          <div className="section-heading"><div><div className="eyebrow">Four routes through one desk</div><h2>Start with the barrier.<br />Leave with a sequence.</h2></div><p>The Action Desk connects problems that are usually handled in isolation—because finance, rights and ecological recovery succeed or fail together.</p></div>
          <div className="pathway-grid">
            {pathwayCards.map((card) => <button key={card.id} className={`pathway-card tone-${card.tone} ${scenario.pathway === card.id ? "selected" : ""}`} onClick={() => { update("pathway", card.id); document.getElementById("desk")?.scrollIntoView({ behavior: "smooth" }); }}><span className="pathway-number">{card.number}</span><div className="pathway-icon">{card.id === "finance" ? "$" : card.id === "governance" ? "⚖" : card.id === "restoration" ? "⌁" : "◈"}</div><h3>{card.title}</h3><p>{card.short}</p><span className="pathway-link">Open pathway →</span></button>)}
          </div>
        </section>

        <section className="section samples" id="samples">
          <div className="eyebrow">Judge-ready examples</div><div className="samples-row">{samples.map((sample) => <button key={sample.label} onClick={() => { setScenario(sample.scenario); setErrors([]); setResult(null); document.getElementById("desk")?.scrollIntoView({ behavior: "smooth" }); }}><span className="sample-marker" /><div><strong>{sample.label}</strong><small>{sample.description}</small></div><span>Load →</span></button>)}</div>
        </section>

        <section className="desk-section" id="desk">
          <div className="desk-intro">
            <div className="eyebrow">The action desk</div><h2>Describe the situation.<br /><span>Keep authority human.</span></h2><p>Provide only non-sensitive, generalized information. The desk selects a bounded evidence pack, screens hard stops and drafts a reviewable sequence.</p>
            <div className="process-list"><div><span>01</span><p><strong>Frame</strong> the climate and community problem.</p></div><div><span>02</span><p><strong>Screen</strong> rights, funding and harm risks.</p></div><div><span>03</span><p><strong>Generate</strong> a sourced action package.</p></div></div>
          </div>
          <form className="scenario-form" onSubmit={(event) => { event.preventDefault(); generate(); }}>
            <div className="form-progress"><div><span>Scenario completeness</span><strong>{progress}%</strong></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div>
            <div className="form-block"><div className="form-block-head"><span>01</span><div><h3>Choose the operating lens</h3><p>This controls evidence selection and jurisdiction limits.</p></div></div><div className="segmented">{(["international", "country", "community"] as const).map((mode) => <button type="button" key={mode} className={scenario.geographicMode === mode ? "active" : ""} onClick={() => update("geographicMode", mode)}>{mode}</button>)}</div><label><FieldLabel>Action pathway</FieldLabel><select value={scenario.pathway} onChange={(e) => update("pathway", e.target.value as Pathway)}><option value="integrated">Integrated action</option><option value="finance">Climate finance readiness</option><option value="governance">Forest governance</option><option value="restoration">Watershed restoration</option><option value="case-study">Evidence-to-action case study</option></select></label></div>
            <div className="form-block"><div className="form-block-head"><span>02</span><div><h3>Place and problem</h3><p>Generalize sensitive locations and claimant information.</p></div></div><div className="field-row"><label><FieldLabel>Country or region</FieldLabel><input value={scenario.countryOrRegion} onChange={(e) => update("countryOrRegion", e.target.value)} placeholder="e.g. Pakistan or dryland region" /></label>{scenario.geographicMode === "community" && <label><FieldLabel>Generalized locality</FieldLabel><input value={scenario.locality} onChange={(e) => update("locality", e.target.value)} placeholder="No coordinates or personal names" /></label>}</div><label><FieldLabel>Primary climate and community problem</FieldLabel><textarea value={scenario.primaryProblem} onChange={(e) => update("primaryProblem", e.target.value)} maxLength={2000} rows={4} /></label><label><FieldLabel>Desired outcome</FieldLabel><textarea value={scenario.userGoal} onChange={(e) => update("userGoal", e.target.value)} maxLength={2000} rows={3} /></label></div>
            <div className="form-block"><div className="form-block-head"><span>03</span><div><h3>Readiness and safeguards</h3><p>Unknown is a valid answer; hidden uncertainty is not.</p></div></div><div className="field-row"><label><FieldLabel>Tenure or access status</FieldLabel><select value={scenario.tenureStatus} onChange={(e) => update("tenureStatus", e.target.value)}><option>Unsettled or disputed</option><option>No dispute declared</option><option>Documented; review still required</option><option>Not assessed</option></select></label><label><FieldLabel>Funding stage</FieldLabel><select value={scenario.fundingStage} onChange={(e) => update("fundingStage", e.target.value)}><option>Problem definition</option><option>Early concept</option><option>Concept note</option><option>Investment preparation</option><option>Implementation</option></select></label></div><label><FieldLabel optional>Restoration objective</FieldLabel><textarea value={scenario.restorationObjective} onChange={(e) => update("restorationObjective", e.target.value)} maxLength={1000} rows={2} /></label><label className="check-control"><input type="checkbox" checked={scenario.sensitiveInformationConfirmedAbsent} onChange={(e) => update("sensitiveInformationConfirmedAbsent", e.target.checked)} /><span><strong>No sensitive information</strong><small>I have excluded personal identities, precise disputed locations, security details and confidential claims.</small></span></label><label className="check-control"><input type="checkbox" checked={scenario.humanReviewAcknowledged} onChange={(e) => update("humanReviewAcknowledged", e.target.checked)} /><span><strong>Human review acknowledged</strong><small>I understand the output is a draft—not legal advice, a funding decision or field authorization.</small></span></label></div>
            {errors.length > 0 && <div className="error-box" role="alert"><strong>Complete the safeguards before generating</strong><ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul></div>}
            <button className="generate-button" disabled={busy} type="submit"><span>{busy ? "Building the package…" : "Generate climate action package"}</span><span>{busy ? "◌" : "→"}</span></button><p className="form-footnote">The live route uses GPT-5.6 with bounded evidence and structured output. If no API key is configured, the interface transparently switches to a labelled deterministic demo.</p>
          </form>
        </section>

        {result && <ActionPackageView result={result} notice={notice} />}

        <section className="principles section" id="principles"><div className="principles-copy"><div className="eyebrow">Designed for consequential contexts</div><h2>Intelligence with<br /><span>institutional restraint.</span></h2></div><div className="principle-grid"><article><span>01</span><h3>Evidence before assertion</h3><p>Every external factual claim must resolve to a bounded source record.</p></article><article><span>02</span><h3>Rights before speed</h3><p>Disputes trigger consultation and review—not automated ownership decisions.</p></article><article><span>03</span><h3>Readiness before promises</h3><p>The desk maps financing gaps but never invents an open call or guarantees funding.</p></article><article><span>04</span><h3>People retain authority</h3><p>Generated packages remain drafts until competent humans review and approve them.</p></article></div></section>
      </main>

      <footer><div className="footer-brand"><img src="/assets/fwi-logo-master.svg" alt="" /><div><strong>FutureWorld Intelligence</strong><span>Climate Action Desk · Build Week 2026</span></div></div><p>Public-interest decision support for a more resilient future.</p><a href="https://github.com/jamilahmad488/futureworld-climate-action-desk" target="_blank" rel="noreferrer">View source ↗</a></footer>
    </div>
  );
}
