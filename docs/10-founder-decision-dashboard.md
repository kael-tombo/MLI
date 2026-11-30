# Deliverable 10 — Founder Decision Dashboard

**Purpose:** one page-truth per week about whether MLI is converting vision into
evidence. Rituals: **Monday planning (30 min)** — pick the week's tasks from doc 08;
**Friday demo + dashboard update (30 min)** — fill the tables below with links, not
feelings; **monthly deep review (60 min)** — gates, risks, and the decision log.

Legend: every metric carries a **measurable acceptance criterion**. A cell without
evidence-link is treated as "not done."

---

## 1. Strategic Progress (charter §8: Year-1 targets — targets, not forecasts)

| Target (Year 1) | Acceptance criterion | Current | Status |
|---|---|---|---|
| 90+ validated speech hours | Manifest report ≥90 h with consent refs | 0 | ☐ |
| 40–60 contributors | ≥40 consented speaker profiles | 0 | ☐ |
| 4–6 regional research programs | Each with advisor co-signed sampling plan | 0 | ☐ |
| Reproducible ASR benchmark | Report v1 reproducible by script from repo | — | ☐ |
| Validated TTS baseline | MOS gate passed (doc 06 T2) | — | ☐ |
| 200+ evaluation scenarios | Bench v0 frozen at ≥200 scenarios | 0 | ☐ |
| 1–2 production applications | Live deployment ≥1 quarter | 0 | ☐ |
| 3 design partners | Signed pilot agreements | 0 | ☐ |
| 1–3 paying customers | Invoices paid | 0 | ☐ |
| Public API beta | Versioned contracts + self-serve docs | — | ☐ |

## 2. Language Coverage (honesty first)

| Variety program | Phase | Data (h) | Eval status | Ship claim allowed? |
|---|---|---:|---|---|
| Central/Plateau reference | 0 | 0 | Bootstrap set | Not until eval v0 report |
| (each subsequent variety gets a row when its program starts) | | | | Only with per-variety eval (charter P2) |

## 3. Data Quality

| Metric | Target | Current |
|---|---|---|
| Validated hours (consent-complete) | per phase plan | 0 |
| A/B transcription disagreement | ≤10% read / ≤18% conv (calibrate W2) | — |
| Consent-completeness audit | 100% | — |
| Eval-isolation audit | 0 violations | — |
| Revocation SLA honored | ≤30 days, 100% | — |

## 4. Model Performance (from MVI-BENCH runs — cite run id)

| Model | Task | WER/CER | MOS | Bench version | Gate result |
|---|---|---|---|---|---|
| whisper-large-v3 (zero-shot) | ASR | *measure W1* | — | eval-v0 | baseline |
| whisper-large-v3-turbo (zero-shot) | ASR | *measure W1* | — | eval-v0 | baseline |
| mms-1b-all (bench-only, NC) | ASR | *measure W1* | — | eval-v0 | reference |
| mli-whisper-mg-v0 (fine-tune) | ASR | planned W3+ | — | eval-v0 | G-A gate |
| TTS references | TTS | — | *measure W2* | — | reference |

## 5. Product Progress

| Metric | Target | Current |
|---|---|---|
| End-to-end prototype working | Week-3 demo recorded | ☐ |
| Time-to-first-audio (measured baseline) | Record W3; target P50 <1.5 s after optimization | — |
| Answers with sources | 100% | — |
| Confirmed-write flow + audit | 0 unauthorized executions in tests | — |
| Pilot metrics (doc 05 §6) | Per pilot charter | — |

## 6. Customer Validation

| Item | Target | Current |
|---|---|---|
| Discovery interviews completed | ≥15 by Week-6 gate | 0 |
| Design-partner conversations | 3 by W4 | 0 |
| Scorecard ≥24/30 partner candidates | ≥1 by W4, ≥3 by M4 | 0 |
| Validated customer problem memo | Week-6 gate memo | ☐ |

## 7. Revenue Potential (evidence-linked only)

| Item | Evidence needed | Current |
|---|---|---|
| Pipeline (pilot conversations) | Signed pilot agreements | 0 |
| Pilot fees booked | Invoices | 0 |
| Cost per completed task | Measured in pilot | — |

## 8. Engineering & Cost

| Metric | Target | Current |
|---|---|---|
| CI green on main | always | ☐ |
| Friday demos held | ≥3/4 weeks | 0 |
| Inference spend/month | ≤ planned [EST]; tracked from receipts | — |
| Corpus spend (contributors+annotation) | ≤ approved rate sheet budget | — |
| GPU decision | Renting until G-B gate (ADR-05) | Renting |

## 9. Top Risks (reviewed monthly; full register in doc 08 / doc 02 §8)

| # | Risk | Severity | Mitigation status |
|---|---|---|---|
| R1 | A global lab ships strong permissively-licensed Malagasy coverage | Med | Moat = corpus+governance+eval, not weights; monitors: quarterly landscape re-scan |
| R2 | Collection slower than plan | High | Advisors+university channels; vendor overflow; weekly hour-tracking |
| R3 | Enterprise demand weaker than hypothesis | Med-High | Discovery is Week-1 priority; alternative segments pre-scored (doc 07) |
| R4 | Legal/consent friction | Med | DPO early; conservative defaults; counsel review |
| R5 | Founder bandwidth fragmentation | Med | Monday kill-list ritual; dashboard discipline |
| R6 | Quality claims outrun evidence | reputational-max | Charter P3 + CI-labeled docs + release gates |

## 10. Decision Log

Format: `ID · date · decision · rationale/evidence · revisit-when`

- **D-001** · 2026-11-30 · Adopt **Whisper-first ASR adaptation strategy** (fine-tune
  MIT-licensed models on consented MSA data; MMS/NLLB bench-only). · License analysis
  (doc 02 §5). · Revisit: G-A gate, or if a permissive stronger baseline appears.
- **D-002** · 2026-11-30 · Phase 0 baseline sampling = Central/Plateau reference with
  self-registered variety profiles. · Institutional access + S27 standard-variety facts;
  co-decided expansion with advisors (doc 03 §2). · Revisit: advisory board W4.
- **D-003** · 2026-11-30 · Primary vertical *hypothesis* = industrial/mining operations;
  decision deferred to Week-6 gate. · Founder-fit + measurability (doc 07 §1). ·
  Revisit: after ≥15 interviews.
- **D-004** · 2026-11-30 · Rent GPU capacity; no hardware purchase before G-B gate. ·
  ADR-05. · Revisit: W4.
- **D-005** · 2026-11-30 · Appoint resident DPO and engage CMIL process in Phase 0. ·
  Law 2014-038 obligations (doc 03 §6.2). · Revisit: counsel review W2.
- **D-006** · 2026-11-30 · No public corpus release in Year 1; public redistribution only
  where contributors opted in (permission #4). · Consent framework. · Revisit: after
  Phase 3 governance review.

## 11. Standing Gates (memorized, not re-argued)

- **Week-4 gates:** fine-tune investment (G-A) · GPU strategy (G-B) · vertical path
  (G-C leads to Week-6 decision) · Phase-1 plan lock (G-D) — doc 08.
- **Pilot gates:** doc 05 §6 exit conditions.
- **Expansion beyond Malagasy:** the seven charter gates (doc 01 §7) — reviewed only at
  the monthly deep review, never opportunistically.

---

**North star:** *Make Malagasy a first-class language of artificial intelligence.*
Every week, this dashboard must show at least one cell moving from ☐ to ☐✓ — evidence
first, claims later.
