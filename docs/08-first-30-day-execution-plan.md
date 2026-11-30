# Deliverable 8 — First 30-Day Execution Plan

**Phase 0 goal:** foundation, evidence, and one honest end-to-end prototype — with
three design-partner conversations underway and one validated customer problem emerging.

**Cadence:** Monday planning (30 min) · daily execution log (10 min) · **Friday demo**
(demonstrable output, recorded) · weekly dashboard update (doc 10).

Task IDs: **E**=engineering, **R**=research, **C**=commercial/discovery, **L**=language/community.

---

## Week 1 — Foundation and first baselines

**Objective:** repo and governance live; recording pipeline working; public-data ASR
baseline measured; discovery outreach started.

| ID | Task | Acceptance criterion / demonstrable output |
|---|---|---|
| E1.1 | Initialize monorepo per doc 09 (contracts, mli-eval, compose stack, CI) | `docker compose up` runs the stack; CI green on lint/type/test stubs |
| E1.2 | Implement `mli-eval` harness: WER/CER (jiwer or equivalent), report generator | Reproducible report from a fixture set; metrics unit-tested |
| E1.3 | Adapter layer v0: Whisper large-v3, turbo, MMS-1b-all behind `ASRAdapter` | One command switches adapter |
| E1.4 | Recording app v0 (web recorder or offline protocol): capture → checksum → manifest | First test session ingested with metadata + consent ref |
| R1.1 | Zero-shot ASR baseline on first self-recorded clips (bootstrap eval set: 30–60 min, 6+ speakers, consented) | Report: WER/CER per model, per clip condition (doc 06 E1) |
| R1.2 | Draft FLORES-200 `plt` MT spot-eval plan (doc 06 N5) | Plan note + data downloaded, terms checked |
| L1.1 | Recruit 3 linguist/native advisor candidates; 1 committed | Signed simple advisor agreement; rate sheet draft |
| L1.2 | Consent form v0 (Malagasy + French), five permissions (doc 03 §6.1) | Reviewed by 1 advisor + 1 legal-minded reviewer [TBD counsel] |
| C1.1 | Build discovery target list (30+ organizations across doc 07 §1 segments) | List with names/roles/intro paths in `docs/discovery/` |
| C1.2 | Send first 10 outreach messages; schedule interviews | ≥5 meetings scheduled |

**Week-1 Friday demo:** live recording → transcript → report; baseline numbers on screen.

---

## Week 2 — First real data; guidelines; first conversations

**Objective:** 10+ hours of consented recordings; transcription workflow proven; TTS
references benchmarked; discovery interviews begin.

| ID | Task | Acceptance criterion / demonstrable output |
|---|---|---|
| E2.1 | Annotation workflow v0 (segment → dual transcribe → adjudicate → manifest) | 1 h fully adjudicated audio through the pipeline |
| E2.2 | Consent registry + manifest CI checks (consent-completeness, eval-isolation) | CI fails on missing consent refs (deliberately tested) |
| E2.3 | TTS reference bench: MMS-TTS `mlg` + any evaluable local offering [TBD Q7] | Reference clips + listener notes (3+ native listeners) |
| R2.1 | Record **10+ h** raw (15+ speakers, variety profiles captured) | Manifest report: hours, speakers, environments |
| R2.2 | Transcription guidelines v0 (verbatim rules, code-switch tags, normalization layer) with advisors | Guidelines reviewed by 2 advisors; disagreement metric from E2.1 recorded |
| R2.3 | MSA-Eval v0 freeze plan | Selection list (speakers, conditions) approved by advisor |
| C2.1 | Conduct 4+ discovery interviews | 4 one-page interview logs in `docs/discovery/` |
| C2.2 | Legal/CMIL process note: DPO appointment path, declaration approach [TBD Q5] | Written note; DPO candidate identified |
| L2.1 | Contributor compensation rate sheet approved | Rate sheet signed off; first payments executed |

**Week-2 Friday demo:** play consented clips; show dual-transcription disagreement stats;
TTS reference comparison; interview learnings summary.

---

## Week 3 — End-to-end prototype; knowledge base; latency truth

**Objective:** the flagship skeleton works end-to-end on real Malagasy; latency measured
honestly; a pilot-shaped KB exists.

| ID | Task | Acceptance criterion / demonstrable output |
|---|---|---|
| E3.1 | Voice agent prototype: mic → streaming ASR → orchestrator FSM → LLM → TTS (hosted adapters) | Live demo: speak Malagasy → grounded answer spoken back |
| E3.2 | Knowledge service v0: ingest one approved doc set (pilot-vertical procedures, properly licensed [TBD source]) | ≥100 chunks with provenance; retrieval returns sources |
| E3.3 | Instrument the whole loop (OTel spans; per-stage histograms) | Waterfall report for a real session; measured time-to-first-audio baseline |
| E3.4 | Audit log + escalation stub | Every session + tool event recorded |
| R3.1 | MSA-Eval v0 frozen (60+ min, held-out credentials, distinct speakers) | Eval bucket access-restricted; freeze note in repo |
| R3.2 | Fine-tune feasibility run: small Whisper fine-tune smoke test on first 10 h | Training run logged (loss curve, val WER trend); no premature scaling |
| C3.1 | Conduct 4+ more interviews (cumulative ≥8) | Scorecards updated; segment patterns emerging |
| C3.2 | Design-partner conversation #1 (with prototype as demo) | Meeting happened; needs/pilot shape notes |

**Week-3 Friday demo:** the live agent answering a Malagasy question with sources;
latency waterfall on screen.

---

## Week 4 — Native evaluation, honest report, decision gates

**Objective:** external validation by native speakers; benchmark report v1; three
design-partner conversations done; Phase 1 plan locked.

| ID | Task | Acceptance criterion / demonstrable output |
|---|---|---|
| R4.1 | Native-speaker evaluation session (≥5 listeners): ASR quality on eval clips; TTS references; agent answers | Session notes + scored sheets; findings in report |
| R4.2 | **Benchmark Report v1** (baselines, data status, gaps, next-phase plan) | Report published in repo; every number traceable to a run |
| E4.1 | Fix top-3 issues from the native eval within the week | Issues closed or ticketed with owners |
| C4.1 | Design-partner conversations #2 and #3 (prototype demo + pilot shape) | ≥3 total partner conversations; ≥1 scorecard ≥24/30 (doc 07 §5) |
| C4.2 | Vertical evidence review across all interviews (cumulative ≥12) | Written recommendation memo (not a decision) |
| L4.1 | Linguistic Advisory Board kickoff (≥3 members) | First board meeting minutes; sampling plan for Phase 1 co-signed |
| G4.1 | **Week-4 decision gates** (below) | Decisions logged in doc 10 §9 |

**Week-4 Friday demo:** full walkthrough — corpus status, prototype, evaluation
findings, discovery status, Phase 1 plan.

---

## Week-4 Decision Gates

| Gate | Decision inputs | Output |
|---|---|---|
| G-A: Fine-tune investment | E1/E3.2 baselines; data throughput; rented-GPU costs | Go/adjust/wait on Whisper fine-tune program (doc 06 E2) |
| G-B: GPU strategy | Utilization estimate vs rental quotes [EST] | Continue renting / commit to purchase (ADR-05) |
| G-C: Vertical commitment path | ≥12 interview logs, ≥3 partner conversations, scorecards | Confirm or switch primary vertical hypothesis (decision Week 6 latest) |
| G-D: Phase 1 plan | All Week-1–4 acceptance criteria | Locked Phase 1 plan (2-week granular tasks) |

---

## Risk Register (Phase 0)

| # | Risk | Mitigation | Trigger to act |
|---|---|---|---|
| R0.1 | Recording throughput below plan | Recruit channels via advisors/universities; vendor overflow option (doc 02 §6.1) | <10 h by end W2 |
| R0.2 | Zero-shot ASR even worse than expected (near-total failure) | It strengthens the case for fine-tuning; pivot effort to data volume | E1 shows >90% WER |
| R0.3 | Consent/legal friction slows collection | DPO + counsel early [TBD]; conservative defaults already set | Any legal objection to forms |
| R0.4 | Discovery shows weak enterprise demand | Reframe to telco/education/public-sector hypotheses; NGO-funded deployments as bridge | <2 sponsors after 10 interviews |
| R0.5 | Hosted-LLM Malagasy quality blocks the prototype | Translation-bridge as *labeled interim* (ADR-06); prioritize TTS so the loop still demos | C1 probe fails outright |
| R0.6 | Founder bandwidth fragmentation | Weekly dashboard discipline (doc 10); kill-low-value tasks at Monday planning | Two consecutive missed Friday demos |

---

## Dependencies Map

```
E1.2 (harness) ─→ R1.1 (baseline) ─→ R3.2 (fine-tune smoke) ─→ G-A
L1.2 (consent) ─→ R2.1 (recording) ─→ R3.1 (eval freeze) ─→ R4.1 (native eval)
E1.4 (recorder) ─→ R2.1
E3.1 (prototype) ─→ E3.3 (instrumentation) ─→ E3.4 (audit) ─→ R4.1
C1.2 (outreach) ─→ C2.1/C3.1/C4.1 (interviews) ─→ C4.2 ─→ G-C
L1.1/L2.1 (advisors/rates) ─→ R2.1 + L4.1 (board) ─→ G-D
```

---

## Phase 0 Definition of Done

All ten Phase-0 deliverables from the founding vision §16, each with evidence in-repo:

1. MLI strategy and technical repository — **this repo, CI green.**
2. Malagasy Speech Atlas v0 — manifest report with hours/speakers/consent stats.
3. Data governance and consent framework — forms, registry, checks, DPO path [TBD items flagged].
4. Language and regional research inventory — doc 02 §3 + doc 03 §2, advisor-reviewed.
5. Initial ASR benchmark — Report v1 section (doc 06 E1).
6. Initial TTS benchmark — reference bench notes (doc 06 T1).
7. Contributor workflow — E1.4 + E2.1 + rate sheet, first payments done.
8. Malagasy Voice Agent prototype — Week-3 demo recording.
9. Three design-partner conversations — logs + scorecards.
10. One validated initial customer problem — Week-6 gate memo (or honest "not yet").

---

*Next: [Repository and Implementation Plan](09-repository-and-implementation-plan.md).*
