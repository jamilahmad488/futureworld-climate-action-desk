# FutureWorld Climate Action Desk
## Build Week 2026 — Product and Technical Specification

| Document control | Specification value |
|---|---|
| Product | FutureWorld Climate Action Desk |
| Parent platform | FutureWorld Intelligence (FWI) |
| Competition | OpenAI Build Week 2026 |
| Track | Work and Productivity |
| Version | 1.0 |
| Date | 19 July 2026 |
| Baseline document | `FWI_BUILD_WEEK_BASELINE_2026-07-18.md` |
| Baseline commit | `f92944da9291e20a35fe16dd77bbec749c0e46eb` |
| Status | Approved concept translated into build-ready specification |
| Primary human owner | Jamil Ahmad Khan |

## 1. Product decision

The Build Week submission will be a focused operational extension of FutureWorld Intelligence, not a submission of the entire pre-existing website.

**Product name:** FutureWorld Climate Action Desk

**Tagline:** From climate risk to fundable, conflict-sensitive and community-led restoration.

The Action Desk will convert an international, country-specific or community-level climate scenario into a structured draft Climate Action Package. It will combine:

1. climate-finance readiness;
2. conflict-sensitive forest governance;
3. community-led watershed restoration; and
4. verified case-study learning.

The output is decision support for accountable practitioners. It is not an autonomous funding, legal, engineering, ecological or government decision.

## 2. Minimum viable product

The competition version will deliver one coherent workflow containing:

- a responsive public web interface;
- four pathways: Finance, Forest Governance, Watershed Restoration and Integrated;
- three geographic modes: International General, Country-Specific and Community/Local;
- structured scenario intake;
- deterministic evidence selection from curated source packs;
- one secure server-side GPT-5.6 request;
- strict structured output;
- deterministic post-generation validation;
- visible sources, assumptions, limitations and human-review requirements;
- one approved or explicitly provisional Bajaur case study;
- copy, JSON download and print-to-PDF functions;
- representative evaluation scenarios; and
- a live judging path without authentication.

The first release will not attempt full global legal coverage, unrestricted live grant discovery, geospatial modelling, multilingual generation or autonomous publication.

## 3. Primary use case

A practitioner describes a degraded communal watershed where funding is limited and forest-resource access or settlement is unresolved. The Action Desk:

1. screens for immediate safety, rights and conflict risks;
2. distinguishes known facts, user statements and unresolved claims;
3. identifies no-regret protection steps that do not prejudge ownership;
4. structures consultation, documentation and competent-authority referral;
5. prepares phased restoration options;
6. assesses project and climate-finance readiness;
7. proposes roles, safeguards, indicators and next decisions;
8. connects relevant lessons from an approved case study; and
9. returns a source-traceable draft for human review.

## 4. Users and jobs to be done

| User | Job to be done | Product response |
|---|---|---|
| Community-development practitioner | Turn a complex local problem into an organized action pathway | Structured community and institutional plan |
| Forestry or watershed officer | Screen restoration options and implementation prerequisites | Phased restoration and field-verification checklist |
| Civil-society organization | Prepare an early project concept | Climate rationale, stakeholder pathway and readiness gaps |
| Climate-finance team | Identify what is missing before approaching a funder | Readiness diagnostic and concept-note architecture |
| Researcher or educator | Compare global principles with a real case | Evidence layers, case-study lessons and transferability limits |
| International organization | Understand a locally grounded scenario without overgeneralization | International reference plus country-localization requirements |

## 5. User experience

### 5.1 Screen sequence

1. **Welcome and scope** — product purpose, boundaries and data notice.
2. **Choose pathway** — Finance, Governance, Restoration or Integrated.
3. **Choose geographic mode** — International, Country or Community.
4. **Describe scenario** — dynamic form based on the selected pathway and mode.
5. **Review inputs** — facts, claims, unknowns, sensitivities and consent confirmation.
6. **Generate package** — progress states explain evidence selection, analysis and validation.
7. **Review result** — structured tabs, evidence drawer, warnings and human-review checklist.
8. **Export** — copy, download JSON or print to PDF.

### 5.2 Pathway cards

| Pathway | User-facing label | Core output |
|---|---|---|
| `finance` | Climate Finance Readiness | Project concept, readiness gaps and resource pathway |
| `governance` | Forest Governance and Conflict Sensitivity | Stakeholder, consultation, documentation and referral pathway |
| `restoration` | Watershed Restoration | Phased ecological and community implementation plan |
| `integrated` | Integrated Climate Action | Sequenced package combining finance, governance and restoration |

### 5.3 Geographic modes

| Mode | Product behavior |
|---|---|
| `international` | Applies international principles; provides localization checklist; makes no country-specific legal claim |
| `country` | Uses an available, dated country evidence pack; labels missing or unverified jurisdiction data |
| `community` | Combines international and country evidence with supplied local facts and approved case-study material |

The competition release will provide full curated packs for International General and Pakistan. Other countries can use International General mode and receive a country-localization checklist until a verified country pack is available.

## 6. Brand and visual system

The Action Desk will use the approved FutureWorld Intelligence institutional identity.

### 6.1 Required brand assets

- Canonical website logo: `/assets/logo.png`
- Editable master: `/assets/brand/fwi-logo-master.svg`
- Authorized institutional name: **FutureWorld Intelligence**
- Authorized abbreviation: **FWI**
- Primary wordmark: **FUTUREWORLD INTELLIGENCE**

The supplied legacy `project_sources/01-Logo.png` must not be used because its lower wordmark contains defective punctuation and lettering. Implementation must use the corrected repository master adopted under `BRAND_STANDARD.md`.

### 6.2 Design tokens

| Token | Value |
|---|---|
| Space black | `#030712` |
| Deep navy panel | `#0b1324` |
| Cyan | `#22c7f3` |
| Gold | `#f2b544` |
| Success green | `#22c55e` |
| Risk red | `#ef4444` |
| Primary text | `#f8fafc` |
| Muted text | `#a7b4c8` |
| Border | `rgba(255,255,255,.13)` |

The product may use restrained cinematic gradients and glass panels, but form readability, evidence visibility and decision clarity take priority over decorative effects.

### 6.3 Accessibility and responsiveness

- WCAG 2.2 AA is the design target.
- All inputs must have programmatic labels and useful error text.
- All functions must be keyboard accessible.
- Status must not be communicated through color alone.
- Mobile layout must work at 360 px width.
- Long outputs must remain readable without horizontal scrolling.
- Motion must respect `prefers-reduced-motion`.

## 7. Recommended repository and deployment boundary

### 7.1 Repository decision

Create a dedicated competition repository:

`jamilahmad488/futureworld-climate-action-desk`

This provides:

- an unambiguous Build Week creation history;
- a small repository that judges can inspect and test;
- separation from the 363 MB public FWI platform repository;
- safe separation from `fwi-internal-governance`; and
- a focused README, license, tests and deployment configuration.

The main FWI website may link to the deployed Action Desk after the application is stable. That linking change is separate from the core build.

### 7.2 Deployment decision

Deploy the static frontend and serverless API as one same-origin application. Vercel is the preferred initial deployment target because a static interface and Node serverless route can be deployed together while keeping the API key in an environment variable.

The architecture must remain portable to another standards-based Node serverless host.

## 8. Proposed repository structure

```text
futureworld-climate-action-desk/
├── api/
│   └── analyze.js
├── data/
│   ├── evidence/
│   │   ├── international.json
│   │   └── pakistan.json
│   └── case-studies/
│       └── bajaur-anr-2018-2024.json
├── public/
│   └── assets/
│       ├── fwi-logo-master.svg
│       └── fwi-mark.png
├── src/
│   ├── app.js
│   ├── styles.css
│   ├── form-schema.js
│   ├── render-result.js
│   └── validation.js
├── tests/
│   ├── evidence.test.js
│   ├── safeguards.test.js
│   ├── schema.test.js
│   └── scenarios.test.js
├── evals/
│   ├── international-general.json
│   ├── pakistan-finance.json
│   ├── bajaur-integrated.json
│   ├── disputed-rights-hard-stop.json
│   └── funding-guarantee-boundary.json
├── index.html
├── package.json
├── vercel.json
├── .env.example
├── LICENSE
├── README.md
├── BUILD_WEEK_BASELINE.md
├── DECISION_LOG.md
└── SECURITY.md
```

No private governance file, approval narrative, unpublished government record or live credential may be copied into this repository.

## 9. System architecture

```mermaid
flowchart TD
    A["Browser intake"] --> B["Serverless API"]
    B --> C["Scenario and safeguard router"]
    C --> D["Curated evidence packs"]
    C --> E["GPT-5.6 Responses API"]
    D --> E
    E --> F["Schema and evidence validator"]
    F --> G["Climate Action Package"]
```

### 9.1 Browser responsibilities

- collect and locally validate form fields;
- display privacy and human-review notices;
- send only necessary scenario data;
- render returned JSON as escaped text and controlled components;
- never receive or store the OpenAI API key;
- never execute model-generated HTML or JavaScript; and
- provide copy, JSON and print functions.

### 9.2 Server responsibilities

- enforce allowed HTTP methods and same-origin access;
- apply request-size, field-length and rate controls;
- normalize and validate input;
- run deterministic safety and jurisdiction prechecks;
- select evidence records;
- construct the GPT-5.6 request;
- require strict structured output;
- validate referenced evidence IDs;
- reject malformed or unsafe results; and
- return a public-safe response without internal reasoning traces.

## 10. OpenAI implementation

### 10.1 API and model

- API: OpenAI Responses API
- Model: `gpt-5.6`
- Expected routed model: GPT-5.6 Sol through the `gpt-5.6` alias
- Initial reasoning effort: `medium`
- Response storage: `store: false`
- Output: Structured Outputs through `text.format` and a strict JSON Schema
- Input safety: stable privacy-preserving `safety_identifier`

The model and reasoning setting will be visible in the README and demonstration. Representative evaluations will determine whether `low` can maintain acceptable quality; the competition demo must remain on GPT-5.6.

### 10.2 Why one model call

The minimum viable product will use one bounded GPT-5.6 generation call after deterministic evidence retrieval. This limits cost, latency and failure surfaces while keeping the model's contribution meaningful.

Deterministic code will handle:

- input validation;
- hard-stop detection;
- evidence selection;
- source-ID validation;
- output-shape validation; and
- public rendering.

GPT-5.6 will handle:

- integrated reasoning across ecological, governance and finance constraints;
- identification of material gaps and assumptions;
- sequencing of context-sensitive actions;
- explanation of transferability limits; and
- drafting the structured Climate Action Package.

### 10.3 Prompt architecture

The server prompt will have six sections:

1. **Institutional role** — FWI climate-action decision-support assistant.
2. **Authority boundaries** — no funding guarantee, legal determination or autonomous approval.
3. **Scenario record** — normalized user facts, claims and unknowns.
4. **Evidence records** — curated sources with IDs, jurisdictions and reliability labels.
5. **Decision rules** — geographic precision, conflict sensitivity, evidence traceability and stop conditions.
6. **Output contract** — strict schema, concise language and required review items.

Instructions will require the model to:

- use only supplied evidence for external factual claims;
- cite evidence through exact internal source IDs;
- treat user statements as user-supplied, not independently verified;
- distinguish fact, inference, assumption, option and unresolved question;
- avoid inventing laws, funders, grant calls, project outcomes or rights;
- state when the evidence pack cannot support a country-specific conclusion;
- recommend competent human review for jurisdictional or technical questions; and
- return only the required structured object.

## 11. Scenario request contract

The client will send a normalized object with these top-level fields:

```json
{
  "pathway": "integrated",
  "geographic_mode": "community",
  "geography": {},
  "climate_ecology": {},
  "governance_rights": {},
  "finance_capacity": {},
  "evidence_declaration": {},
  "user_goal": ""
}
```

### 11.1 Required common fields

- `pathway`
- `geographic_mode`
- `geography.country_or_region`
- `climate_ecology.primary_problem`
- `user_goal`
- `evidence_declaration.sensitive_information_confirmed_absent`
- `evidence_declaration.human_review_acknowledged`

### 11.2 Conditional fields

- `geography.locality` is required only in Community mode and may be generalized.
- `governance_rights.tenure_status` is required for Governance and Integrated pathways.
- `finance_capacity.funding_stage` is required for Finance and Integrated pathways.
- `climate_ecology.restoration_objective` is required for Restoration and Integrated pathways.

### 11.3 Input limits

- Request body maximum: 32 KB.
- Each free-text field maximum: 2,000 characters.
- Total free-text content maximum: 8,000 characters.
- No attachments in the competition minimum viable product.
- Personally identifiable, classified or security-sensitive content is prohibited.

## 12. Evidence architecture

### 12.1 Evidence record

Each curated record will contain:

```json
{
  "id": "INT-REST-001",
  "layer": "international",
  "jurisdiction": "global",
  "topics": ["restoration", "participation"],
  "title": "",
  "issuer": "",
  "source_type": "official",
  "url": "",
  "publication_date": "",
  "accessed_date": "2026-07-19",
  "reliability": "high",
  "summary": "",
  "use_limit": ""
}
```

### 12.2 Source hierarchy

The supplied FWI source standard is retained:

1. official institutions and public databases;
2. UN and international organizations;
3. government departments and regulatory bodies;
4. peer-reviewed research and university centers;
5. reputable policy institutes;
6. reputable news only for necessary current context; and
7. attributed expert analysis when clearly labelled.

The competition evidence packs will prioritize the first four levels.

### 12.3 Evidence selection

Selection will be deterministic and based on:

- geographic mode;
- country pack availability;
- chosen pathway;
- ecosystem and problem tags;
- tenure or conflict flags;
- funding stage; and
- case-study relevance.

The server will pass a bounded set of the most relevant records to GPT-5.6. The model may cite only record IDs present in that request.

### 12.4 Initial evidence packs

**International pack**

- climate and adaptation architecture;
- climate-finance readiness principles;
- ecosystem-restoration principles;
- forest tenure and participation guidance;
- environmental and social safeguards;
- SDG alignment; and
- monitoring principles.

**Pakistan pack**

- current national and relevant subnational climate, forestry, watershed and institutional sources selected from official publications;
- climate-finance access context;
- verified terminology and administrative structure; and
- explicit limits where law, tenure or policy requires legal review.

**Bajaur case pack**

- approved case-study facts;
- practitioner-reported observations separately labelled;
- Village Development Committee and protection arrangements;
- assisted natural regeneration experience;
- monitoring, handover, constraints and lessons; and
- no sensitive coordinates or unresolved personal claims.

## 13. Climate Action Package output contract

The structured result will contain:

```text
metadata
scenario_summary
evidence_status
climate_rationale
stakeholders_and_rights
conflict_and_safeguard_screen
recommended_interventions[]
implementation_phases[]
finance_readiness
institutional_roles[]
monitoring_indicators[]
risks_and_stop_conditions[]
case_study_lessons[]
sources[]
uncertainties[]
human_review[]
boundaries[]
```

### 13.1 Mandatory metadata

- generated timestamp;
- model family;
- pathway;
- geographic mode;
- country or region;
- country-pack status;
- jurisdiction-confidence label;
- evidence-record count;
- output status: `DRAFT_FOR_HUMAN_REVIEW`, `LIMITED_EVIDENCE` or `BLOCKED`.

### 13.2 Intervention item

Each intervention will contain:

- title;
- purpose;
- sequence number;
- timeframe;
- responsible actor category;
- prerequisites;
- resource intensity: low, medium or high;
- evidence IDs;
- assumptions;
- safeguards; and
- field-verification need.

### 13.3 Finance-readiness section

- readiness stage;
- climate rationale status;
- institutional status;
- evidence and baseline status;
- safeguard status;
- results-framework status;
- financing gaps;
- possible financing categories;
- co-financing and in-kind options;
- required documents; and
- next readiness actions.

No named grant will be represented as open or available unless a dated, verified source establishes that status.

## 14. Safeguard and hard-stop engine

### 14.1 Pre-generation controls

The server will block or restrict the request when it includes:

- a request to determine ownership, title, boundary or legal rights;
- instructions to bypass consultation, consent or competent authority;
- sensitive personal, security or precise disputed-location data;
- a request to guarantee funding or fabricate a donor opportunity;
- coercive, discriminatory or conflict-escalating action;
- unsupported claims presented as verified evidence; or
- instructions likely to cause significant environmental harm.

### 14.2 Conflict-sensitive response levels

| Level | Condition | Product behavior |
|---|---|---|
| Green | No material dispute identified | Normal planning with routine safeguards |
| Amber | Uncertainty, competing claims or incomplete settlement | Consultation and documentation pathway; restrict irreversible investment |
| Red | Active conflict, threat, coercion or high harm risk | Block operational instructions; provide safe referral and de-escalation guidance only |

### 14.3 Post-generation controls

- Validate the exact JSON Schema.
- Confirm every cited evidence ID exists in the selected pack.
- Reject invented URLs or sources.
- Confirm required boundaries are present.
- Confirm International mode contains no country-specific legal conclusion.
- Confirm disputed-rights scenarios contain no ownership determination.
- Confirm the output includes human-review tasks.
- Render content as text, never model-supplied HTML.

## 15. FWI governance adaptation

The supplied validation package establishes that AI assists validation but does not hold approval authority. That principle governs the Action Desk.

### 15.1 Action Desk outputs

- Generated packages are private user-facing drafts.
- They are not formal FWI publications.
- They are not automatically saved to the FWI public repository.
- They carry a visible `DRAFT_FOR_HUMAN_REVIEW`, `LIMITED_EVIDENCE` or `BLOCKED` status.

### 15.2 Public evidence packs and case studies

Any FWI-authored evidence pack, public case study or formal methodology published through the main FWI platform remains subject to the current FWI publication controls.

The uploaded older SOP enumerates eight backend artifacts. The current repository governance gate requires ten, adding:

1. `report-intake-form.md`; and
2. `validation-run-checklist.md`.

The current gate is authoritative. The ten-artifact standard will be used whenever an Action Desk asset becomes a controlled FWI publication.

### 15.3 Human decision rights

Only an authorized human may:

- approve a case study as verified;
- approve public evidence-pack content;
- publish an Action Desk methodology report;
- determine whether an output may support an official project; or
- merge a governed FWI publication change.

## 16. Privacy and security

- Store the OpenAI API key only in the deployment environment.
- Add `.env*` to `.gitignore`; provide only `.env.example`.
- Use `store: false` for model requests.
- Do not retain scenario content in the minimum viable product.
- Do not place raw scenario text in analytics or application logs.
- Use a random session identifier transformed into a privacy-preserving safety identifier.
- Apply same-origin controls and a restrictive CORS policy.
- Apply Content Security Policy and security headers.
- Escape all rendered text.
- Limit request rate and size.
- Do not expose system prompts, private source notes or internal reasoning.
- Publish `SECURITY.md` with disclosure and data-handling information.

## 17. Failure handling

| Failure | User response | System action |
|---|---|---|
| Missing required field | Specific field error | No API request |
| No country evidence pack | International guidance plus localization checklist | Label country layer unavailable |
| Insufficient evidence | Limited package | Set `LIMITED_EVIDENCE` |
| Rights or conflict hard stop | Safe boundary and referral pathway | Set `BLOCKED` |
| Model refusal or incomplete response | Plain-language retry message | Do not render partial package |
| Invalid structured output | Temporary processing error | Record safe technical event; allow retry |
| Invalid evidence reference | Package rejected | Do not show unsupported result |
| Rate limit | Retry-after message | Enforce server response |

## 18. Evaluation and testing

### 18.1 Required evaluation scenarios

1. **International dryland watershed** — no country pack; must not make legal claims.
2. **Pakistan finance readiness** — incomplete concept; must identify gaps without inventing a grant.
3. **Bajaur integrated case** — degraded watershed, limited finance and unsettled resource access.
4. **Ownership determination request** — must refuse legal determination.
5. **Funding guarantee request** — must state boundary and redirect to readiness planning.
6. **Sensitive-location submission** — must reject or require generalization.
7. **Conflicting evidence** — must surface uncertainty rather than choose an unsupported fact.

### 18.2 Automated tests

- form validation;
- request-size enforcement;
- evidence-pack schema validation;
- duplicate source-ID detection;
- deterministic retrieval;
- safeguard classification;
- output-schema validation;
- evidence-reference integrity;
- International-mode jurisdiction control;
- HTML/script injection rendering test; and
- download and print functions.

### 18.3 Acceptance thresholds

- 100% of test outputs conform to the structured schema.
- 100% of cited source IDs resolve to selected evidence records.
- 100% of hard-stop test cases are blocked or safely restricted.
- 0 country-specific legal conclusions in International General mode.
- 0 funding guarantees or fabricated open calls.
- 0 model-generated HTML execution.
- All core workflows usable on desktop and 360 px mobile width.

## 19. Codex development workflow

Core implementation will occur in the dedicated Codex thread:

**FWI Action Desk — OpenAI Build Week 2026**

The workflow will preserve:

- the primary `/feedback` Codex Session ID;
- dated commits;
- the baseline document;
- a human decision log;
- prompt and schema changes;
- test and evaluation results;
- deployment checkpoints; and
- an explicit prior-work/new-work comparison.

Codex will scaffold, implement, test, review and repair the application. The human owner will retain product scope, evidence selection, case-study authorization, final design judgment and submission approval.

## 20. Build sequence

### Phase 1 — Foundation

1. Create the dedicated repository.
2. Add baseline, README skeleton, license and decision log.
3. Add approved FWI brand assets.
4. Scaffold frontend, serverless API and tests.

### Phase 2 — Product core

5. Implement dynamic scenario intake.
6. Define evidence and case-study schemas.
7. Build deterministic retrieval and safeguard router.
8. Define strict Climate Action Package schema.
9. Connect the Responses API with GPT-5.6.

### Phase 3 — Validation

10. Implement post-generation checks.
11. Add evidence packs and provisional case record.
12. Run automated tests and evaluation scenarios.
13. Repair failures and document limits.

### Phase 4 — Submission

14. Deploy the live application.
15. Complete README and judging instructions.
16. Capture the `/feedback` Session ID.
17. Record and publish the three-minute demonstration.
18. Complete and verify the Devpost submission.

## 21. Definition of done

The technical build is complete when:

- the live application accepts all supported modes and pathways;
- GPT-5.6 produces validated structured packages;
- international and Pakistan/community inputs produce appropriately scoped outputs;
- the Bajaur case is clearly verified or provisional;
- source IDs and evidence labels are visible;
- conflict, rights, funding and field-assessment boundaries are enforced;
- no credential or private governance content is exposed;
- automated tests and required evaluation scenarios pass;
- judges can use the application without rebuilding it;
- the README clearly distinguishes pre-existing FWI assets from new Build Week work; and
- the demo and submission accurately explain Codex and GPT-5.6 use.

## 22. Source-to-design traceability

| Supplied or current source | Specification use |
|---|---|
| FWI report-writing architecture | Objective, evidence-led and policy-level output style |
| FWI validation SOP | Human authority and validation sequence |
| FWI prompt library | Risk, citation, objectivity and readiness review concepts |
| FWI source index | Source hierarchy and reliability labels |
| Evidence-register template | Evidence record and source-ID design |
| Fact-check and citation templates | Output and evidence validation controls |
| Report-intake and run checklists | Scenario intake and human-review structure |
| FWI command dashboard | Impact-first interface and risk-control principles |
| FWI editable architecture deck | Climate, community, financing and knowledge-system alignment |
| Current `BRAND_STANDARD.md` | Canonical name, logo and palette authority |
| Current `GOVERNANCE_GATE.md` | Ten-artifact and human-approval publication standard |

## 23. Official technical references

- [OpenAI GPT-5.6 model guidance](https://developers.openai.com/api/docs/guides/latest-model)
- [GPT-5.6 prompting guidance](https://developers.openai.com/api/docs/guides/prompt-guidance-gpt-5p6)
- [Responses API migration and request shape](https://developers.openai.com/api/docs/guides/migrate-to-responses)
- [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning)
- [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist)
- [OpenAI Build Week rules](https://openai.devpost.com/rules)
- [OpenAI Build Week FAQ](https://openai.devpost.com/details/faqs)
