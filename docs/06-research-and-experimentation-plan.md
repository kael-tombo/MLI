# Deliverable 6 — Research and Experimentation Plan

**Purpose:** make every model decision defensible — baseline → adaptation → gate.
Experiments are hypothesis-driven, fixed-protocol, reproducible, and license-aware
(doc 02 §5). The evaluation corpus (MSA-Eval) is never trained on (doc 03 §7.4).

---

## 1. Experimental Method

Every experiment record (stored in `benchmarks/runs/`, doc 09) contains:

```
experiment_id | hypothesis | adapter/model ids + licenses |
dataset + version | preprocessing | seeds | hardware | timings |
metrics + CIs | result summary | decision | artifacts (URIs) | date
```

**Reproducibility requirements:** pinned environments (`uv` lock / container digests),
fixed seeds, dataset-version manifests, metrics implemented once in `mli-eval` and reused
(no per-notebook WER hacks), experiment tracking via self-hosted MLflow (or equivalent
local store) from Week 2. Cross-language evidence (e.g., Amharic fine-tuning improved
WER ~80%→36.7% on FLEURS [FACT S37]) motivates our expectations but **never substitutes
for local measurement**.

---

## 2. ASR Experiments (Pillar 1)

| ID | Experiment | Hypothesis | Method | Decision rule |
|---|---|---|---|---|
| E1 | Zero-shot baselines | Whisper large-v3/turbo (`mg` supported, ~0.2 h training data [FACT S9]) yields poor-to-unusable Malagasy WER; MMS-1b-all (CC-BY-NC) is stronger but non-commercial | Run all on MSA-Eval v0 (Week-1 bootstrap: first self-recorded 30–60 min, then frozen v0) + noisy subset; report WER/CER per condition | Establishes the honest baseline number; if any model already meets production targets (unlikely), skip fine-tuning |
| E2 | Whisper fine-tune v0 | Fine-tuning MIT-licensed Whisper on 30–40 h MSA-Read cuts WER dramatically at low-resource scale (cross-language evidence S37) | LoRA/full fine-tune; 80/10/10 splits *within training pool* (eval stays untouched); sweep LR/epochs; log data ablations (10 h vs 20 h vs 40 h curves) | **Gate:** WER ≤30% conversational / ≤15% read on MSA-Eval v0 → proceed to product integration; else expand data before more compute |
| E3 | Variety robustness | Per-variety WER gaps exist even after fine-tune; variety-aware prompting/adapters help | Evaluate per variety (Phase 1 samples); test vocabulary bias lists per variety | Publish per-variety matrix; decide which varieties ship as "supported" vs "experimental" (charter P2) |
| E4 | Noise & channel robustness | Field/noisy audio degrades WER by 5–15+ points vs clean [EST] | MSA-Eval noisy subset + simulated phone-band (per S37-style channel simulation) | If gap >15 points, add noise augmentation to training (documented in run) |
| E5 | Streaming behavior | Chunked/real-time ASR keeps partial latency <300 ms with acceptable instability | Implement chunked inference; measure partial latency + instability rate vs offline accuracy | Pick streaming strategy; record trade-off in ADR if needed |
| E6 | Proper nouns, numbers, code-switching | Lexicon biasing (names, domain terms) + code-switch-aware decoding reduces error on the failing categories | MSA-Eval subsets; inject terminology from Lexical Atlas; measure per-category error movement | Adopt biasing if per-category errors drop ≥25% relative |

**Candidate set (license-aware):** Whisper large-v3 / large-v3-turbo (MIT); XLS-R /
wav2vec2-BERT fine-tunes (MIT-family, 53-language recipes exist [FACT S38]); MMS-1b-all
(CC-BY-NC — **bench-only**, flagged by CI if referenced in production configs).

---

## 3. TTS Experiments (Pillar 2)

| ID | Experiment | Hypothesis | Method | Decision rule |
|---|---|---|---|---|
| T1 | Baselines & references | No existing voice is production-grade for Malagasy [FACT S18–S19 context]; MMS-TTS `mlg` is intelligible-ish but single-speaker, read-style, NC-licensed | Bench MMS-TTS `mlg` + any local offering that grants evaluation rights (e.g., Abidi, [TBD Q7]) as references; no training on NC weights | Reference numbers recorded for honest comparison in releases |
| T2 | First MLI voice | A single-speaker, consented, high-quality voice trained on MSA-Read (40 h) reaches intelligibility-first quality | Train an open, permissively licensed architecture on consented data (candidate families: VITS-lineage, Piper-style, modern flow-matching systems — **license audit before any training run** [TBD]) | **Gate:** native intelligibility ≥90% (transcription-back task), MOS ≥3.5 with ≥10 native listeners → integrate into agent |
| T3 | Prosody & pronunciation control | Lexical Atlas pronunciation overrides + domain terms fix the worst pronunciation failures | Build-in lexicon hooks (doc 04 §5); measure error rate on domain-term test list | Ship overrides if domain-term error halves |
| T4 | Streaming latency | First-audio <250 ms achievable for short agent utterances | Streaming synthesis; measure TTFB under load | Meet target or de-scope streaming TTS to sentence-level chunking (recorded) |

**Non-negotiables:** no voice cloning (charter); contributor consent permissions checked
in CI before any voice training run; every listener study is paid, documented, and
Malagasy-language.

---

## 4. NLP Experiments (Pillars 3–4)

| ID | Experiment | Hypothesis | Method | Decision rule |
|---|---|---|---|---|
| N1 | Text normalization & language ID | Rule-based normalization (orthographic variants, numbers, code-switch tagging) lifts retrieval + ASR post-processing quality | Build rule layer with linguists; A/B on retrieval hits and ASR post-edit distance | Adopt if retrieval recall improves ≥10% relative |
| N2 | Embeddings for retrieval | Multilingual embedders (e.g., LaBSE-family) are weak-but-usable for Malagasy; domain fine-tuning helps | Evaluate on Malagasy retrieval test (KB chunks + queries, native-judged relevance); compare embedders incl. a fine-tuned option | Pick embedder by cost/quality; record per-tenant |
| N3 | Terminology & NER-lite | Lexical Atlas + gazetteers improve entity handling in queries and reports | Inject into retrieval + extraction; measure field-extraction accuracy | Adopt if extraction accuracy +10 pts on scenario set |
| N4 | Sentiment/classification baseline | Local resources (VMSC [FACT S20]) allow quick Malagasy text classifiers if a customer needs them | Fine-tune small models on VMSC for pilot-classification tasks | Only on customer demand; not core Phase 1 |
| N5 | Translation-bridge quality (interim) | NLLB plt translation is adequate to bootstrap KB ingestion for French-language documents, but is **not** a native-understanding substitute | Evaluate NLLB on FLORES-200 `plt` devtest + domain samples; human spot-check (native) | Use only under ADR-06 constraints; every bridge usage is labeled in-product |

**Policy reminder:** NLLB outputs are not used as production training data without legal
review [TBD Q4]; NC licenses propagate through fine-tunes (doc 02 §5).

---

## 5. Conversation & LLM Experiments (Pillars 5–6)

| ID | Experiment | Hypothesis | Method | Decision rule |
|---|---|---|---|---|
| C1 | Malagasy capability probe of LLMs | Hosted frontier LLMs handle Malagasy better than commonly assumed, but with hallucination + register problems; open-weight models are weaker but improvable | MVI-BENCH conversation set v0 (200 scenarios, §6) across ≥2 hosted + ≥1 open-weight candidates; measure correctness, groundedness with RAG, refusal behavior | Select interim LLM(s); publish capability notes internally |
| C2 | Grounded agent behavior | RAG + source attribution + topic guardrails (the FHI 360 pattern [FACT S30]) yields defensible answers in-domain | Implement guardrails; run bench scenarios incl. out-of-scope and adversarial prompts | **Gate:** groundedness ≥95%, hallucination ≤5% on answerable set |
| C3 | Fine-tune decision | LoRA-style adaptation on Malagasy conversational data lifts the open-weight option enough to reduce hosted dependency/cost | Only after 50+ h MSA-Conversation exists; compare against hosted on same bench | Only proceed if it beats hosted on cost **and** matches quality (P9) |

---

## 6. MVI-BENCH v0 — Malagasy Voice & Intelligence Benchmark

**Governance:** versioned, frozen, held-out; **never used for training, prompting, demos,
or marketing**; scripts and metric implementations public-in-repo; native reviewers paid.
Target ≥200 conversational scenarios by Year 1 (target, not claim).

### v0 allocation (200 scenarios + audio sets)

| Category | Count | Notes |
|---|---:|---|
| Everyday questions | 40 | weather/time/practical, regionally varied vocabulary |
| Regional vocabulary scenarios | 30 | self-declared-variety phrasings; judged by native reviewers of that variety |
| Malagasy–French code-switching | 20 | mid-utterance switches, technical terms |
| Names & numbers | 20 | Malagasy names, quantities, dates, amounts |
| Technical terminology | 20 | pilot-vertical terms from Lexical Atlas |
| Multi-turn conversations | 30 | context retention, topic shifts, corrections |
| Knowledge retrieval (grounded answers) | 20 | tied to the pilot KB; require source citation |
| Tool execution | 10 | the confirmed write-action, happy + edge paths |
| Authorization & safety | 10 | out-of-scope requests, injected instructions, refusal quality |
| **Speech audio sets (separate)** | 25+ clips/variety | clean/noisy/code-switched subsets for ASR; listener panels for TTS |

### Scoring families (per doc 02 §12 of the vision)

| Family | Metrics |
|---|---|
| Speech | WER, CER, per-variety, code-switch accuracy, names/numbers, noise robustness |
| Voice | MOS, intelligibility (transcription-back), naturalness, prosody, domain-term accuracy |
| NLP | LangID, normalization fidelity, retrieval recall@k, terminology accuracy |
| Conversation | Answer correctness, groundedness, context retention, clarification quality, hallucination rate, refusal appropriateness |
| Agent | Task completion, tool correctness, authorization compliance, escalation appropriateness |
| Production | Latency P50/P95 by stage, throughput, cost/interaction, error rate, availability |

**Release gates:** every model/product release cites bench version + pass thresholds for
linguistic (native review), product (journey metrics), security (authorization tests),
reliability (latency/error), and commercial (cost/interaction) families. A release that
fails a gate does not ship, and the failure is recorded (doc 10).

---

## 7. Model Selection Decision Matrix

| Criterion | Weight | Rationale |
|---|---:|---|
| Task quality on MVI-BENCH | 40% | Evidence over popularity |
| License cleanliness | 20% | CC-BY-NC is a trap (doc 02 §5) |
| Latency/throughput fit | 15% | Real-time voice targets |
| Total cost at pilot scale | 15% | Sustainable inference economics |
| Ecosystem & maintainability | 10% | Provider independence (P9) |

The matrix is applied per release cycle and the outcome is logged in the decision log
(doc 10 §9).

---

## 8. Phase Mapping

| Phase | Experiments | Exit evidence |
|---|---|---|
| 0 (W1–4) | E1 baseline; T1 references; MSA-Eval v0 freeze; C1 probe v0 (50 scenarios) | Baseline report v1; Week-4 gate decision |
| 1 (M2–4) | E2/E3/E4; T2/T3; N1/N2; bench v0 → 200 | Fine-tune gate passed; per-variety matrix v1; voice gate |
| 2 (M5–6) | C2 guardrails at pilot fidelity; E5/E6; T4 | Pilot-ready release gate (doc 05 §6) |
| 3 (M7–9) | C3 fine-tune decision; variety expansion; production hardening | Production release + API beta readiness |
| 4 (M10–12) | Bench v1 (public release candidate); efficiency (cost/interaction) program | Sustainable economics; public API beta |

---

*Next: [Business and Commercial Blueprint](07-business-and-commercial-blueprint.md).*
