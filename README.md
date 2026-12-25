# Maveric GTM & Solution Workbench

**Live demo (static / offline mode):** https://saumyajitghosh-collab.github.io/maveric-gtm-workbench/ — the optional AI Analyst needs the local Node server described below.

Independent discussion prototype for the **Platform GTM & Solution Consulting Lead** role. Not an official Maveric product or an integration with its internal platforms. Uses a Maveric-inspired blue, white and magenta palette; no official logo asset.

## Run immediately

Open `index.html` with its sibling files in a desktop browser, or use the separately supplied single-file demo. Four synthetic opportunities are included; the default NS Solutions example is an illustrative hypothesis, not a statement about a real customer, relationship, systems, or pipeline. Data is saved in browser localStorage when supported. No dependency installation required.

For a local web server (Node 18+):

```sh
npm start
# Open http://127.0.0.1:8787
npm test
```

## Optional actual AI model

Offline mode is explicitly a transparent keyword/weighted-rule analyser, not an LLM. The AI Analyst tab calls a server-side OpenAI-compatible Chat Completions endpoint only when configured and authorised. Model output is a draft and never changes approved decisions. Use synthetic or explicitly authorised data only. API usage may incur costs.

```sh
# macOS/Linux: set provider credentials in your environment (never commit them)
export AI_API_KEY='your-provider-key'
export AI_MODEL='your-provider-supported-model-id'
# Optional: export AI_ENDPOINT='https://your-approved-provider/v1/chat/completions'
npm start
```

Windows PowerShell: `$env:AI_API_KEY='your-provider-key'`, `$env:AI_MODEL='your-provider-supported-model-id'`, then `npm start`. Node 20+ also supports `node --env-file=.env server.js` after copying `.env.example` to `.env`. The default endpoint is OpenAI Chat Completions; use a model that accepts the supplied messages and max_tokens parameter. No API key is in the client. Live provider inference has not been tested with credentials. The server binds to localhost by default; do not expose it on the public internet without authentication, TLS, authorisation, quotas, monitoring, robust validation and security review. No CRM, Jira, GitHub, or Maveric API is connected.

## GitHub Pages (offline mode)

1. Create a private repository initially, or a public repository only after confirming that all content is safe to publish. This repository contains synthetic examples and public platform descriptions, not the recruitment email or proprietary data.
2. Upload the contents of this folder to the repository root (not the enclosing ZIP). Alternatively run `git init`, `git add .`, `git commit -m "Initial GTM workbench"`, `git branch -M main`, `git remote add origin YOUR_REPO_URL`, `git push -u origin main`.
3. In repository Settings > Pages, choose Deploy from a branch, `main`, `/ (root)` (subject to your GitHub plan/repository visibility). GitHub Pages is static hosting: the rule-based application runs, the model server does not. Never embed an API key in GitHub Pages. Deploy the local model server separately behind enterprise controls if needed.

## Role-to-function map

| Role outcome | Functional capability |
|---|---|
| A: Demand creation | Account workspace, opportunity pipeline, stakeholder and discovery fields, qualification evidence, urgency/impact/access heuristic, annual capacity value hypothesis |
| B: Platform enablement | Public catalogue with source links; evidence-based fit suggestions; per-requirement override; configuration/extension/bespoke classification; product-owner validation |
| C: Solution consulting | Functional blueprint, editable scope, acceptance-test templates, working synthetic trade reconciliation lab, PoC evidence |
| D: Engineering handover | Traceability matrix, interface/security/dependency notes, role accountability, sequential self-attested approval gates, Markdown/JSON exports |

## Suggested 8-minute demonstration

- Open the capital markets example. State that NS Solutions is a hypothetical strategic-account opportunity, not confirmed demand. Show the priority and missing qualification evidence. Explain how discovery creates demand instead of responding to an RFP.
- In Demand & discovery, discuss target COO/CIO/QA/data stakeholders and change the time-reduction assumption. Explain that released capacity is not guaranteed cost savings.
- In Portfolio & fit, show Prism (reconciliation/data controls), Pulse (regression assurance) and Context.OS (governed SDLC). Review mapping evidence and override an extension candidate. A settlement engine remains the system of record.
- In Prototype & PoC, run the synthetic reconciliation: two matches, one amount break, one missing feed, two duplicate rows at zero tolerance. Change tolerance to 5,000 to discuss rule governance (per-currency rules would be required in reality). No auto-repair or settlement execution occurs.
- Show requirement-linked draft tests, PoC evidence, engineering architecture and handover. Explain approval gates are self-attested, not enterprise authentication.
- Export a Markdown handover pack. Load the retail, corporate or wealth scenario to demonstrate portfolio breadth. If an approved model is configured, run AI Analyst with consent.

## Public research basis

Reviewed 25 December 2026: [Pulse](https://maveric-systems.com/pulse-platform/), [Prism](https://maveric-systems.com/prism-platform/), [Context.OS](https://maveric-systems.com/ai-native-sdlc-solution/), [Modernize](https://maveric-systems.com/application-rationalization-modernization/), [T-Rex](https://maveric-systems.com/t-rex/), [Agent Assist](https://maveric-systems.com/agent-assist-solution/), [DSprawl](https://maveric-systems.com/dsprawl/), [FraudSight](https://maveric-systems.com/fraud-sight/). Further context: [Kishan Sundar on scaling AI beyond pilots](https://maveric-systems.com/news-events/ai-in-banking-beyond-pilots/). Public feature descriptions are not internal API specifications, licensing, or contractual guarantees. Verify fit with platform owners.

## Scope and constraints

This is an MVP, not enterprise software: local single-user storage is mutable, unencrypted and browser-specific; gate history is not immutable or authenticated. Do not store confidential information. No automated research, CRM, external tool integration, semantic retrieval, or customer system access. Matching is heuristic and can be wrong; manual overrides and explicit owner validation are provided. Acceptance criteria are generic starting templates; actual pass/fail thresholds and data must be negotiated. The reconciliation lab is a fixed synthetic illustration, not a production matching engine or a model output. Offline and AI modes do not imply any actual Maveric deployment. No model training or vendor performance assertions. To productionise: add tenant isolation, IAM, approval identities, durable audit, secure persistence, evidence ingestion, versioned catalogue/RAG, model evaluations, workflow integration, commercial governance and platform-owner sign-off.
