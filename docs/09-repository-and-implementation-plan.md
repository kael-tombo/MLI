# Deliverable 9 — Initial Repository and Implementation Plan

**Principle:** the repository *is* the company's memory — strategy, governance, data
manifests, experiments, and code in one auditable place. Per the founding vision:
**no large speculative code before architecture and requirements are validated** —
this document defines what gets built and when.

---

## 1. Monorepo Structure

```
mli/
├── README.md                        # Charter index (exists)
├── docs/                             # Founding blueprint + living docs (exists)
│   └── discovery/                    # One page per customer interview
├── contracts/                        # JSON Schema / OpenAPI for the 10 interfaces
│   ├── speech-request.schema.json
│   ├── transcript-result.schema.json
│   └── … (doc 04 §5)
├── libs/
│   ├── mli-core/                     # Shared types, config, adapters protocol
│   └── mli-eval/                     # MVI-BENCH harness, metrics, report generator
├── services/                         # Modular monolith initially (ADR-01)
│   ├── orchestrator/                 # Conversation FSM, escalation, audit
│   ├── asr/                          # ASR service + adapter wiring
│   ├── tts/                          # TTS service + adapter wiring
│   ├── nlp/                          # Normalization, langid, terminology, embedders
│   ├── knowledge/                    # Ingestion, chunking, pgvector retrieval, RAG
│   └── tools/                        # Permission-aware tool layer
├── apps/
│   └── voice-agent/                  # Flagship web app (Next.js/TS) + backend client
├── data/
│   ├── manifests/                    # Versioned, checksummed dataset manifests (in git)
│   └── (audio/ docs live in object storage — never in git)
├── benchmarks/
│   ├── runs/                         # Experiment records (doc 06 §1) — metadata, not audio
│   └── mvi-bench/                    # Scenario definitions, scoring configs
├── LICENSES/
│   ├── model-register.md             # Model → license → commercial-use status
│   └── dataset-register.md           # Dataset → license → consent/provenance ref
├── ops/
│   ├── docker-compose.yml            # Dev stack (doc 04 §9)
│   ├── monitoring/                   # Prometheus, Grafana, OTel collector configs
│   └── deploy/                       # Deployment manifests when justified
└── .github/workflows/                # CI (§6)
```

---

## 2. Module Responsibilities and Phase

| Module | Owns | Phase 0 scope |
|---|---|---|
| `contracts/` | The 10 interface schemas (doc 04 §5) | All schemas v0 + CI validation |
| `mli-core` | Adapter protocols, config, tenant context | ASR/TTS/LLM protocols |
| `mli-eval` | WER/CER, MOS aggregation, bench harness, reports | Full harness + fixture tests |
| `services/asr`, `services/tts` | Speech in/out via adapters | Whisper + MMS(bench) adapters |
| `services/knowledge` | Ingest → chunks → embeddings → retrieval | Pilot KB path |
| `services/orchestrator` | Session FSM, guardrails, escalation, audit | FSM + audit events |
| `apps/voice-agent` | Mic capture, streaming UX, barge-in, confirmation UI | Week-3 prototype |

**Deliberately deferred:** `services/tools` beyond one tool; multi-tenant admin UI;
Studio; mobile apps; any Kubernetes manifests.

---

## 3. Development Conventions

**Python (services, libs):** Python 3.12+; `uv` for dependency pinning; ruff (lint+format);
mypy strict on `mli-core`/`mli-eval`; pytest with fixtures; typed configs via pydantic.
**TypeScript (apps):** Strict mode; ESLint + Prettier; Vitest.
**Commits:** Conventional Commits (`feat:`, `fix:`, `research:`, `data:`, `docs:`).
**Branching:** trunk-based, short-lived branches, PR self-review + founder review for
anything touching contracts/manifests/LICENSES.
**Code review gates:** contracts changes need a version-bump note; `data/manifests` and
`LICENSES/` changes need provenance justification in the PR body.

---

## 4. Testing Strategy

| Layer | What | Examples |
|---|---|---|
| Unit | Metrics, normalization rules, FSM transitions | WER edge cases (agglutinative words), consent-ref validation |
| Contract | Schema round-trips across services | Every contract has example fixtures; breaking change detection |
| Integration | Service + store flows | Record→ingest→manifest; session→tool→audit |
| Eval gates | Real-model smoke + regression | Tiny frozen fixture set runs on every PR; full MVI-BENCH pre-release (doc 06) |
| Governance (CI-hard) | No eval data in training paths; consent refs complete; license registers referenced | CI fails on any manifest lacking consent_ref or referencing an NC model in production config |

**Fixtures policy:** eval-scenario *definitions* live in git; eval *audio/text content*
lives in access-controlled storage. No eval content in prompts, tests, or docs.

---

## 5. Documentation Standards

- **Datasheets** per dataset version (provenance, consent scope, quality stats).
- **Model cards** per released model (training data versions, eval results, known
  weaknesses — e.g., which varieties are unsupported).
- **ADRs** for architecture decisions (doc 04 §11, continued as they arise).
- **Run reports** per benchmark (doc 06 §1 format).
- Every doc keeps the honesty labels of `README.md`.

---

## 6. CI/CD (GitHub Actions)

```
PR:    lint → type → unit → contract-validate → integration (compose) → eval-smoke
Nightly: data-manifest audit (consent, eval-isolation) → license-register audit
Release: full MVI-BENCH → report artifact → tag (models: registry entry + model card)
Deploy: manual-trigger (Phase 0–1); continuous deploy only post-pilot
```

Security in CI: dependency scanning (pip-audit / npm audit), secret scanning,
SLSA-style provenance for model artifacts when released, and the license-register audit
above (implementing charter rule 13 as an automated control).

---

## 7. Observability Plan

Per doc 04 §10: OTel SDK in every service from day one; Prometheus + Grafana compose
stack in dev; dashboards: Live Ops (latency/escalation), Data Collection (hours/day),
Eval History (metric trends), Cost (per-interaction estimate). Alerts wired only for
things we can act on (CI gates, manifest integrity).

---

## 8. First Implementation Milestones

| ID | Milestone | Acceptance criterion | Maps to |
|---|---|---|---|
| M0 | Repo + CI live | Green pipeline on skeleton | doc 08 E1.1 |
| M1 | Contracts v0 + eval harness | Schema tests + WER/CER verified against known fixtures | E1.2 |
| M2 | Recorder + consent registry | First consented session through ingest with manifest row | E1.4, E2.2 |
| M3 | Adapter layer + baseline report | Zero-shot report for ≥3 models on bootstrap eval set | R1.1 |
| M4 | Annotation pipeline v0 | 1 h fully adjudicated; disagreement metrics computed | E2.1 |
| M5 | End-to-end agent prototype + instrumentation | Week-3 live demo; waterfall report | E3.1–E3.4 |
| M6 | Eval v0 frozen + Benchmark Report v1 | Advisor-reviewed report; gates G-A…G-D decided | R4.2, G4.1 |

**Not built in Phase 0 (and why):** agent Studio UI (no users yet); multi-tenant
onboarding (single pilot tenant); payments tooling (prohibited in MVP); voice cloning
(deferred by charter); k8s (compose suffices); second-language scaffolding (charter P1).

---

## 9. Repository Hygiene Rules

1. `docs/` and `data/manifests` are first-class: a week without a doc/manifest commit is
   a flagged week on the dashboard (doc 10).
2. No audio, PII, or credentials in git — CI enforces.
3. Public release of anything (reports, corpora, models) requires: license check,
   consent-scope check, advisory-board note, and a decision-log entry.
4. The repo must always answer: *what exists, what's its quality, what's its consent
   basis, and who validated it?*

---

*Next: [Founder Decision Dashboard](10-founder-decision-dashboard.md).*
