# Deliverable 5 — Product Roadmap

**Flagship:** the **Malagasy Voice & Knowledge Agent** — a user speaks naturally in
Malagasy; the system transcribes, understands intent, retrieves answers from an approved
knowledge base, answers in natural Malagasy speech, executes authorized actions, and
escalates to a human when needed.

---

## 1. Why This Flagship First

1. It exercises **all six pillars** (ASR, TTS, NLP, Knowledge, Conversation, Agents) —
   the prototype *is* the platform's first integration test.
2. It monetizes the core asset (consented corpus + evaluation) into measurable
   enterprise value instead of a consumer novelty.
3. It is scoped: one organization, one department, one workflow, one knowledge base,
   one integration (§6).
4. Voice is the highest-differentiation modality: no competitor ships governed,
   benchmarked Malagasy voice agents (doc 02 §6).

---

## 2. MVP Boundary

### MUST (Phase 2, Months 5–6)
- Voice and text input in Malagasy; verbatim transcript preserved and shown.
- Streaming ASR + streaming TTS conversation loop with barge-in.
- RAG answers over one approved knowledge base, **with source attribution on every
  answer**.
- French code-switching tolerated in input (experimental label shown).
- One authorized write-action (e.g., structured incident/field report creation) with
  **read-back confirmation** before execution.
- Human escalation (handoff transcript + context summary).
- Audit log for every session and every tool action.
- Latency instrumentation (time-to-first-audio P50/P95).

### SHOULD (Phase 2–3)
- Text-normalization layer for retrieval robustness; terminology hints from the
  Lexical Atlas to ASR/TTS; variety self-registration in user profile.
- Session history; "what did I report this week" style queries.

### COULD (Phase 3+, post-pilot)
- Additional tools; tenant analytics dashboard; scheduled reports.

### WON'T (explicitly out of MVP)
- ❌ Payments or money movement of any kind.
- ❌ Voice cloning or custom voices (deferred; charter §4).
- ❌ Autonomous consequential actions (every write requires confirmation).
- ❌ Multi-tenant self-service onboarding.
- ❌ Multi-agent swarms (ADR-07).
- ❌ Claims of full regional-variety coverage (only the evaluated baseline + labeled
  experimental handling, per charter P2).

---

## 3. User Journeys

### Journey A — Field knowledge query (voice)
| Step | System behavior | Acceptance criterion |
|---|---|---|
| 1. User opens agent, says greeting + question (e.g., *"Salama"*, then a question about a machine procedure) | VAD → streaming ASR; verbatim text visible as it forms | First partial <300 ms [target]; verbatim shown before normalization |
| 2. Utterance ends | Endpointing → final transcript (verbatim + normalized) | Final <500 ms [target] |
| 3. Retrieval | KB query under tenant scope; top chunks with source refs | 100% of answers display ≥1 source |
| 4. Answer composed in Malagasy; spoken reply streams | LLM → TTS with terminology pronunciation | First audio <1.5 s P50 [target]; user interrupts (barge-in) works |
| 5. Follow-up turns | Context retained (multi-turn) | ≥3-turn coherence in MVI-BENCH conversation set |

### Journey B — Field report (the one authorized write)
| Step | System behavior | Acceptance criterion |
|---|---|---|
| 1. User reports an event in spoken Malagasy (mixed with French technical words) | ASR + normalization → structured fields extracted (what/where/severity) | Field extraction correct on ≥80% of pilot scenario set [HYP target] |
| 2. Agent reads back the structured report | TTS read-back of parsed fields | Read-back uses the user's terms verbatim |
| 3. User confirms | Tool executes with tenant authorization check | 0 executions without confirmation + audit record |
| 4. Confirmation + summary spoken; record lands in the business system via the single integration | Write with idempotency key; failure path → escalation | ≥95% write success in pilot [HYP target] |

### Journey C — Escalation
| Step | System behavior | Acceptance criterion |
|---|---|---|
| 1. Confidence low / out-of-scope / user requests a human | Agent states it will hand off, captures context summary | Escalation reason logged (taxonomy) |
| 2. Handoff package | Transcript (verbatim+normalized), extracted intent, sources attempted | Human receives package in <1 min |
| 3. Audit | Full trail retained per retention policy | 100% of escalations reconstructable |

---

## 4. Product Architecture Mapping

| Product capability | Platform service (doc 04 §3) |
|---|---|
| Speak/listen loop | ASR Service, TTS Service, Conversation Orchestrator |
| Answers with sources | Knowledge Service (pgvector RAG + access filters) |
| Field report write | Tool Layer (`create_incident_report`, `risk_class: write_consequential`) |
| Language handling | NLP Service (normalization, code-switch detection, terminology) |
| Quality honesty | Evaluation Service (MVI-BENCH gates on every release) |
| Governance | Consent/License registry + audit store + TenantPolicy |

Every feature lands as a contract change + eval scenario, never as a bespoke hack (P7).

---

## 5. Feature Prioritization (mapped to phases)

| Feature | Priority | Phase | Gate |
|---|---|---|---|
| End-to-end voice loop (hosted adapters) | P0 | 0 (prototype) | Week-3 demo (doc 08) |
| MSA-Eval v0 + ASR baseline report | P0 | 0 | Week-4 gate |
| Whisper fine-tune v0 on MSA-Read | P0 | 1 | Doc 06 E2 decision rule |
| RAG with source attribution (one KB) | P0 | 1 | MVI-BENCH groundedness ≥ target |
| Confirmed write-action + escalation + audit | P0 | 2 | Pilot security checklist |
| Streaming TTS voice (consented, MLI-trained) | P1 | 1–2 | MOS gate (doc 06 T-series) |
| Variety self-registration & hints | P1 | 2–3 | Per-variety eval report |
| Tenant analytics | P2 | 3–4 | Post-pilot demand |
| Studio/developer APIs (beta) | P2 | 4 | Charter Year-1 targets |

---

## 6. Initial Pilot Specification (illustrative 8-week design)

**Constraints (from the charter, non-negotiable):** one organization, one department,
one measurable workflow, one approved knowledge base, one integration; human
confirmation for all consequential writes; 20–30 users; eight weeks.

**Measured (weekly):**

| Metric | Definition | Target [HYP] |
|---|---|---|
| Task completion rate | Sessions achieving the workflow goal without human help | ≥60% by week 4; ≥75% by week 8 |
| Answer correctness | Human-judged correct+complete on sampled answers | ≥85% on KB-covered topics |
| Groundedness | Answers with correct source attribution, judged | ≥95% |
| ASR quality (field audio) | WER on sampled pilot audio, native-audited | ≤30% (improving via fine-tune) |
| Time-to-first-audio | P50/P95 instrumentation | Meet or beat measured baseline; target P50 <1.5 s |
| Time saved | User-reported vs. current process (baseline captured in week 0) | ≥30 min/user/week |
| Escalation rate | Sessions escalated | ≤30% by week 8, trending down |
| User satisfaction | Weekly 2-minute survey (Malagasy), 1–5 | ≥4.0 by week 8 |
| Cost per completed task | Fully-loaded compute+ops / completed tasks | Tracked from day 1; target set after week 2 baseline |
| Reliability | Session success without technical failure | ≥98% |

**Pilot exit conditions:** success = measurable value + a credible path to production
adoption (renewal conversation started). Failure = honest kill or re-scope decision,
recorded in the dashboard (doc 10) — not a silent wind-down.

---

## 7. Product Success Metrics (beyond the pilot)

- Activation: % of pilot users active weekly (target ≥60% [HYP]).
- Depth: median turns/session; ratio of KB-covered vs. out-of-scope questions (drives KB
  curation priorities).
- Trust: barge-in usage (people interrupt a voice agent they trust), confirmation
  acceptance rate, escalation feedback quality.
- Language honesty: published per-variety support matrix, updated only with evaluation.

---

*Next: [Research and Experimentation Plan](06-research-and-experimentation-plan.md) —
the experiments that make every release defensible.*
