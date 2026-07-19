# AGENTS.md

## Mission

Build the FutureWorld Climate Action Desk as an evidence-grounded, conflict-sensitive decision-support product for climate-vulnerable institutions and communities.

## Source of truth

Read `docs/BUILD_WEEK_BASELINE.md`, `docs/TECHNICAL_PRODUCT_SPECIFICATION.md`, and `DECISION_LOG.md` before making architectural or scope changes. Record material changes in the decision log.

## Non-negotiable safeguards

- Never fabricate sources, funding opportunities, eligibility, legal rights, consent, field results, or impact.
- Preserve evidence provenance, assumptions, gaps, confidence, and human approval status.
- Do not automate legal settlement or present generated content as a binding determination.
- Do not commit secrets or sensitive community, claimant, or geospatial data.
- Keep OpenAI calls server-side and validate all structured outputs.
- Use the canonical assets in `public/assets/`; do not reintroduce the typo from the original raster wordmark.

## Engineering practice

Use small reviewed branches, deterministic fixtures, schema validation, accessible responsive interfaces, and tests proportionate to the change. A feature is complete only when its success path, failure path, and safety boundary are verified.
