# Deliverable 4 — Technical Architecture

**Design philosophy:** a modular platform, not a distributed microservice empire. A small
number of well-contracted components; new services only when scale, reliability, security,
or team boundaries demand them. Provider independence is architectural, not aspirational.
Evaluation is a first-class service, not an afterthought.

---

## 1. Architecture Principles

1. **Contracts first.** Components talk through the versioned contracts in §5. Breaking a
   contract requires a version bump and a migration note.
2. **Model providers are replaceable.** Every model (ASR/TTS/LLM/embeddings/MT) sits
   behind a `ModelAdapter` (§4). Swapping providers is configuration + regression run.
3. **Data is governed at rest.** All corpora flow through manifests with consent refs;
   evaluation data is physically separated (doc 03 §7.4).
4. **Evaluation is a service.** MVI-BENCH runs in CI and pre-release gates (doc 06).
5. **Start modular-monolith.** One deployable backend (FastAPI) with clear module
   boundaries; split into services only at documented pain points.
6. **Honest telemetry.** Stage-level latency tracing exists from the first prototype
   (§6.4), because "time to first useful audio" is the product's core UX metric.

---

## 2. System Overview

```mermaid
flowchart LR
  subgraph Clients
    A[Voice Agent Web App]
    B[Enterprise / API clients]
  end
  subgraph Gateway
    G[API Gateway - OIDC/OAuth2, RBAC, rate limits, audit]
  end
  subgraph MLI Platform [Modular monolith v0 → services when justified]
    O[Conversation Orchestrator - explicit state machine]
    ASR[ASR Service - adapters]
    TTS[TTS Service - adapters]
    NLP[NLP Service - normalize, langid, embeddings, terminology]
    KN[Knowledge Service - ingestion, retrieval, RAG, citations]
    AG[Tool Layer - permission-aware, audited]
    EV[Evaluation Service - MVI-BENCH harness]
  end
  subgraph Data
    PG[(PostgreSQL + pgvector)]
    RD[(Redis - sessions, queues, cache)]
    S3[(S3-compatible - audio, docs, manifests)]
  end
  subgraph Governance
    REG[Consent & License Registry]
    AUD[(Audit log store)]
  end
  A --> G --> O
  B --> G
  O --> ASR & TTS & NLP & KN & AG
  ASR & TTS & NLP & KN & AG & EV --> PG & RD & S3
  O --> AUD
  REG --> ASR & TTS & EV
  EV -.->|gates| ASR & TTS & O
```

**Phase mapping:** Phase 0–2 = one monolith + worker processes (GPU inference colocated
or via hosted adapters). Phase 3–4 = split ASR/TTS inference into their own deployables
when throughput or enterprise isolation justifies it (ADR when it happens).

---

## 3. Component Responsibilities

| Component | Responsibility | Tech (initial) | Phase |
|---|---|---|---|
| Gateway | AuthN/Z (OIDC/OAuth2), tenant routing, rate limiting, request audit | FastAPI middleware / reverse proxy | 0 |
| Conversation Orchestrator | Session state machine: turn handling, endpointing decisions, LLM calls, tool dispatch, escalation, audit events | Python; explicit state machine (LangGraph optional; plain FSM preferred until complexity earns more) | 0 |
| ASR Service | Streaming/async transcription via adapters; verbatim + normalized outputs; language/code-switch reporting | Python + torchaudio; adapters per §4 | 0 |
| TTS Service | Speech synthesis; pronunciation control (lexicon hooks); streaming chunks | Python; adapters per §4 | 0–1 |
| NLP Service | Text normalization, language ID, terminology normalization, embeddings, MT bridge (interim only), intent classification | Python; HF models | 0–1 |
| Knowledge Service | Document ingestion, chunking, embedding, retrieval, RAG with source attribution, access filters | Python + pgvector | 0–1 |
| Tool Layer | Permission-aware tool execution with confirmation for consequential actions; audit trail | Python | 1 |
| Evaluation Service | MVI-BENCH harness; regression gates; latency measurement; reports | Python (`mli-eval`) | 0 |
| Data & Governance | Manifests, consent refs, license registers, deletion jobs | PostgreSQL + S3 + CI checks | 0 |

---

## 4. Model-Provider Abstraction

```python
class ASRAdapter(Protocol):
    id: str                      # e.g. "whisper-large-v3", "mli-whisper-mg-v1"
    license: str                 # from LICENSES/model-register.md
    supports_streaming: bool
    languages: set[str]          # {"mg", "fr", "mg-fr-cs"}
    async def transcribe(self, req: SpeechRequest) -> AsyncIterator[TranscriptResult]: ...

class TTSAdapter(Protocol):
    id: str; license: str; streaming: bool
    async def synthesize(self, req: SpeechSynthesisRequest) -> AsyncIterator[AudioChunk]: ...

class LLMAdapter(Protocol):
    id: str; license: str; deployment: str   # hosted | self-hosted
    async def stream(self, session: ConversationSession) -> AsyncIterator[Token]: ...

class EmbeddingAdapter(Protocol): ...
class MTAdapter(Protocol): ...
```

- A **registry** maps `task → adapter id → endpoint/license/cost/latency class`.
- A **routing policy** resolves per-request: tenant policy → task → adapter, with
  license-aware selection (NC adapters are research-bench only and flagged in CI if
  referenced by production configs).
- **Cost & latency classes** are part of the registry so the dashboard can attribute
  spend per interaction (doc 10).

---

## 5. API Contracts (v0)

JSON Schema files live in `contracts/` (doc 09); illustrative shapes:

**SpeechRequest**
```json
{
  "request_id": "uuid", "session_id": "uuid", "tenant_id": "string",
  "audio": {"format": "wav|opus-webm", "sample_rate_hz": 16000, "channels": 1},
  "context": {"variety_hint": "self-registered|none", "domain": "mining|agriculture|general",
              "expected_languages": ["mg", "fr"]},
  "options": {"streaming": true, "partials": true, "punctuation": true, "code_switch_aware": true}
}
```

**TranscriptResult**
```json
{
  "request_id": "uuid", "status": "partial|final",
  "transcript_verbatim": "…", "transcript_normalized": "…",
  "code_switch_segments": [{"span": [0, 14], "lang": "fr"}],
  "timings": {"audio_ms": 0, "processing_ms": 0, "first_partial_ms": 0},
  "model": {"id": "mli-whisper-mg-v0", "provider": "self-hosted"}
}
```

**SpeechSynthesisRequest → AudioChunk stream** with `voice_id`, `speaking_rate`,
`pronunciation_overrides[]` (from the Lexical Atlas), `text`, `format`.

**ConversationSession**
```json
{
  "session_id": "uuid", "tenant_id": "string", "user_ref": "pseudonymous",
  "language_policy": {"primary": "mg", "allow_code_switch": ["fr"], "response_lang": "mg"},
  "history_ref": "store://sessions/…", "kb_scopes": ["kb:industrial-safety-v1"],
  "tool_permissions": [{"tool": "create_incident_report", "mode": "confirm-then-execute"}]
}
```

**AgentDefinition** — `{agent_id, intent_scope, kb_scopes, tools[], escalation_policy,
guardrails{topic_limits, refusal_policy}, evaluation_set_ref}`

**ToolDefinition** — `{tool_id, description_mg, parameters_schema, risk_class:
read|write_consequential, confirmation_required: bool, audit_schema}`

**KnowledgeSource** — `{kb_id, name, source_provenance, license, ingestion_ref,
chunking_policy, access_policy, freshness}`

**EvaluationResult** — `{bench_version, model_id, metrics{wer, cer, per_variety…},
dataset_version, environment, report_uri}`

**TenantPolicy** — `{tenant_id, data_residency, retention_days, allowed_providers,
model_routing_overrides, pii_filters, audit_level}`

**ModelDeployment** — `{deployment_id, adapter_id, endpoint, hardware, license_ref,
status, eval_gate_ref}`

---

## 6. Real-Time Voice Pipeline

### 6.1 Stage flow

```
mic → capture (WebRTC/WebSocket) → VAD → streaming ASR (partials)
→ endpoint detection → final ASR → normalize → orchestrator:
   intent + retrieval (RAG) → LLM (streamed) → TTS (streamed)
→ playback;   barge-in cancels TTS + current generation at any point
```

### 6.2 Provisional latency budget (stretch targets — measured before optimized)

| Metric | Provisional target | Measurement |
|---|---:|---|
| ASR partial update | <300 ms | OTel span `asr.partial` |
| Final ASR after endpoint | <500 ms | `asr.final` |
| LLM time to first token | <500 ms | `llm.ttft` |
| TTS time to first audio | <250 ms | `tts.first_audio` |
| First audible response P50 | <1.5 s | `e2e.first_audio` |
| First audible response P95 | <2.5 s | `e2e.first_audio` |

**These are targets, not SLOs.** Week-1 action: measure the naive pipeline end-to-end and
record the real baseline (doc 08 W3). Optimization is then data-driven.

### 6.3 Conversational mechanics
Voice activity detection (energy + lightweight model) → endpointing (fixed silence
threshold + adaptive) → **barge-in** (cancel TTS playback + in-flight generation; new
turn supersedes) → backpressure (bounded queues per stage; drop policy defined) →
**session recovery** (Redis-backed session state; reconnect resumes mid-conversation;
idempotent tool calls) → network resilience (client jitter buffer; server-side
audio re-clocking).

### 6.4 Instrumentation
OpenTelemetry spans for every stage; Prometheus counters/histograms; a per-session
waterfall report for debugging UX. Primary experience metric: **time to first useful
audio**, reported P50/P95 weekly (doc 10).

---

## 7. Data Architecture

| Store | Contents |
|---|---|
| PostgreSQL (+pgvector) | Identity/tenants, manifests, consent registry refs, sessions metadata, chunks & embeddings, evaluation results, audit index |
| Redis | Live session state, streaming queues, rate limits, caches |
| S3-compatible | Audio (raw archival 48k + working 16k), documents, exports, reports |
| Bucket policy | `msa-raw/` (immutable, consent-tagged), `msa-working/`, `msa-eval/` (separate credentials, no training pipeline access), `tenant-docs/` (per-tenant prefixes) |

Versioning: dataset versions = manifest snapshots (immutable, checksummed); model
versions reference dataset versions used in training. Deletion jobs propagate: audio →
working copies → training exclusion lists → published-model data maps.

---

## 8. Security Architecture

- **Identity:** OIDC/OAuth2; short-lived tokens; per-tenant scopes.
- **RBAC roles (v0):** `founder-admin`, `researcher`, `annotator`, `linguist-reviewer`,
  `tenant-admin`, `tenant-user`, `eval-runner`. Eval assets readable only by
  `eval-runner` + `founder-admin`.
- **Tenant isolation:** row-level security in PostgreSQL; per-tenant object prefixes;
  per-tenant encryption keys [Phase 2+]; no cross-tenant retrieval by construction.
- **Encryption:** TLS in transit; AES-256 at rest (storage-level; DB-level later).
- **Audit events (append-only):** `auth.login`, `asr.request`, `tts.request`,
  `session.start/end`, `retrieval.query`, `tool.execute`, `tool.confirm`,
  `escalation.human`, `consent.grant/revoke`, `data.delete`, `model.deploy`.
- **Voice-data rules:** voice = personal data under Law 2014-038 [FACT S28]: pseudonymized
  storage, access-logged, retention per consent, no biometric identification uses in
  Phases 0–2 (doc 03 §6.2).
- **Secrets:** env-injected from a secret store; no secrets in git; CI scans for
  leakage; dependency & license scanning in CI (doc 09 §6).
- **Threat model v0 (concise):** prompt injection via KB documents (mitigate: source
  attribution, tool confirmation, refusal policy); audio PII leakage (mitigate: tenant
  isolation, retention); eval leakage (separate credentials + CI checks); insider
  misuse of voice data (access logs, advisory board oversight).

---

## 9. Infrastructure & Deployment Strategy

| Stage | Setup | Notes |
|---|---|---|
| Dev (Phase 0) | `docker compose`: api, worker, postgres+pgvector, redis, minio, otel-collector, prometheus, grafana | One command bring-up |
| Prototype serving | Hosted inference APIs for LLM; self-hosted Whisper (GPU cloud rental) **[EST cost tracked in doc 10]** | No GPU purchase before Week-4 gate (charter/ADR-05) |
| Pilot (Phase 2) | Single-region cloud (eu/africa latency measured) + optional in-country node for tenant data residency [TBD Q9] | TenantPolicy drives residency |
| Enterprise (Phase 3+) | Private deployment bundle (compose→k3s), air-gapped option; SIEM export | Driven by industrial/public-sector demand (doc 07) |

**Provider independence test:** the release checklist includes a scripted swap of the
primary ASR and LLM adapters to alternates with a full regression run (doc 06 §7).

---

## 10. Observability

- **Metrics (Prometheus):** per-stage latency histograms, WER-proxy spot checks, tool
  execution success, escalation rate, cost per interaction, queue depths.
- **Traces (OTel):** session-level waterfall (§6.4).
- **Dashboards (Grafana):** Live Ops; Data Collection; Eval History; Cost.
- **Alerting:** eval-gate failures, latency SLO breaches (once SLOs are declared), storage
  anomalies, consent-registry integrity failures.

---

## 11. Architecture Decision Records (initial set)

| ADR | Decision | Rationale |
|---|---|---|
| ADR-01 | Modular monolith first; service split on evidence | Team size; iteration speed; doc 02 §6 shows infrastructure discipline is the moat, not topology |
| ADR-02 | Whisper-family as the first fine-tune base (MIT license) | Commercially clean adaptation path on our own consented data (doc 02 §5); MMS/NLLB remain bench-only references (CC-BY-NC) |
| ADR-03 | No foundation-model pretraining in Years 0–1 | Evidence first (charter rule 11–12); 0.2 h-data reality makes data+adaptation the bottleneck, not model capacity |
| ADR-04 | PostgreSQL + pgvector for RAG v0 | Operational simplicity; vector DB swap later if scale demands |
| ADR-05 | No GPU hardware purchase before Week-4 technical gate | Rent first; buy only when utilization math justifies (doc 07 §8 cost model) |
| ADR-06 | Translation-bridge (Malagasy→FR/EN reasoning→Malagasy) permitted only as an **interim** pipeline, always measured against native-processing targets in MVI-BENCH | Charter: translation quality ≠ native understanding (doc 06 N5) |
| ADR-07 | Explicit FSM orchestration over autonomous multi-agent swarms | One reliable, auditable agent first (charter Pillar 6) |

---

*Next: [Product Roadmap](05-product-roadmap.md) — the first flagship these components power.*
