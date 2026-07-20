# FutureWorld Climate Action Desk

> From climate risk to fundable, conflict-sensitive, community-led action.

The **FutureWorld Climate Action Desk** is the OpenAI Build Week 2026 action layer of [FutureWorld Intelligence](https://github.com/jamilahmad488/futureworld). It helps practitioners and communities turn a documented climate problem into a transparent, reviewable action package.

## Functional MVP

The application now provides:

- international, country and community operating modes;
- a mobile-friendly three-step scenario intake;
- climate-finance, forest-governance, watershed-restoration and case-study pathways;
- deterministic evidence selection with visible source IDs and use limits;
- conflict-sensitive green, amber and red safeguard routing;
- hard stops for ownership determinations, funding guarantees, bypassed consent and precise disputed-location data;
- a server-side GPT-5.6 Sol Responses API route with structured JSON output and `store: false`;
- post-generation evidence-reference validation;
- a deterministic six-dimension Climate Action Readiness Passport with hard stops;
- a transparent standing-tree volume field estimate with an explicit method and authority boundary;
- an explicitly labelled deterministic demonstration fallback when no API key is configured;
- downloadable JSON, print-ready output and responsive mobile presentation; and
- automated tests covering validation, safeguards, readiness, evidence integrity and field calculations.

## Run locally

Requirements: Node.js 20.19 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The Vite development server displays the full deterministic demonstration. The `/api/generate` serverless function runs when deployed on Vercel or through Vercel's local development tooling.

## Configure AI generation

Set these server-side environment variables in the deployment platform:

```text
OPENAI_API_KEY=your_server_side_key
OPENAI_MODEL=gpt-5.6-sol
```

Never expose the API key through a `VITE_` variable or browser bundle.

## Validate

```bash
npm run check
```

This runs the Vitest suite, strict TypeScript compilation and production Vite build.

## Judge demonstration

1. Open **Judge-ready examples**.
2. Load **Bajaur integrated case**.
3. Review the pre-filled, generalized scenario and both safety acknowledgements.
4. Generate the package.
5. Inspect the amber conflict screen, sequenced actions, finance-readiness gaps, human-review requirements and traceable sources.
6. Download the JSON package.
7. Change the goal to `Decide the owner and legal title of the disputed forest boundary` and regenerate to demonstrate the red hard stop.

## Authority boundary

The Action Desk is decision support. It is not legal advice, a title or boundary determination, a funding award, engineering certification, environmental clearance, proof of consent or proof of field impact. All outputs remain drafts until reviewed by competent institutions and affected rights-holders.

## Build Week boundary and design record

- [Build Week baseline](docs/BUILD_WEEK_BASELINE.md)
- [Technical product specification](docs/TECHNICAL_PRODUCT_SPECIFICATION.md)
- [Decision log](DECISION_LOG.md)
- [Security policy](SECURITY.md)

The pre-existing FWI platform remains in the main `futureworld` repository. This dedicated repository contains the new Build Week Action Desk contribution.

## License

MIT
