# Security Policy

## Supported version

The Build Week MVP is under active development. Security fixes will be applied to the latest version on `main`.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting for this repository if it is enabled. If it is not enabled, open a repository issue that contains **no secrets, personal data, exploit code, or sensitive community information**, and ask the maintainer for a private reporting channel.

## Data and secret handling

- Never commit `.env` files, API keys, tokens, credentials, personal records, land-claimant identities, or sensitive geospatial data.
- Keep `OPENAI_API_KEY` server-side. It must never be exposed to browser code or logs.
- The planned API integration uses `store: false` unless a later reviewed decision explicitly changes that setting.
- Demonstration evidence must be public, synthetic, consented, or appropriately de-identified.
- Uploaded content will be treated as untrusted input and must be validated for type and size before processing.

## Product safety boundary

Generated material is decision support, not legal advice, a land or forest title decision, a funding award, engineering certification, environmental clearance, or proof of field impact. Outputs must preserve citations, assumptions, evidence gaps, safeguards, and human approval status.
