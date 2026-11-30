# Deliverable 1 — Vision and Strategic Charter

**Malagasy Language Intelligence (MLI) — Founding Blueprint v1.0**
Status: Active governing document. Amendments via the decision process in §10.

---

## 1. Charter Statement

MLI exists to make Malagasy a first-class language of artificial intelligence — a language
in which a person can speak to a machine, be understood, retrieve knowledge, complete
work, and be answered naturally, without abandoning their own expressions, regional
identity, or preferred way of speaking.

We are not a chatbot company, a translation app, a speech-to-text vendor, or a wrapper
around third-party foundation models. Those may be components, products, or revenue
channels. Our identity is the **intelligence layer between Malagasy speakers and the
digital world**: governed language resources, validated models, honest evaluation,
and applications that do useful work.

---

## 2. Mission, Vision, Positioning

**Mission.** Build the language, speech, knowledge, and agent technologies that enable
natural and useful interaction between Malagasy speakers and intelligent systems.

**Vision.** A Madagascar in which the language people actually speak — with its regional
varieties, registers, and everyday code-switching — is fully usable in education, work,
public services, and technology. Long-term: a platform architecture capable of carrying
other languages, *earned* through demonstrated Malagasy mastery.

**Positioning.** *The AI infrastructure company dedicated to making Malagasy a first-class
language of artificial intelligence.* Rooted in Madagascar. Built with Malagasy speakers.
Respectful of linguistic diversity. Driven by scientific validation. Engineered for
real-world usefulness. Designed for long-term technological independence.

---

## 3. Core Principles

Each principle below is operational: it names the behavior it demands and the acceptance
criterion that proves we follow it.

| # | Principle | Operational meaning | Acceptance criterion |
|---|---|---|---|
| P1 | **Malagasy first** | No second language begins until the seven expansion gates (§7) pass. | Dashboard (doc 10) shows zero active non-Malagasy workstreams. |
| P2 | **Linguistic authenticity over multilingual claims** | Variety support ships only with representative evaluation; unsupported features are labeled experimental in-product. | No public claim of a variety's support without a MVI-BENCH report naming the test set. |
| P3 | **Evidence over demonstration** | Every quality number we publish is reproducible by a third party using our published protocol. | 100% of published metrics trace to a versioned benchmark run in the repo. |
| P4 | **Native-speaker governance** | Malagasy linguists and native speakers validate corpora, transcripts, and model releases. A Linguistic Advisory Board signs off before each model release gate. | Release checklist (doc 06) shows linguist sign-off rows, none bypassed. |
| P5 | **Consent and licensing are mandatory** | Five separate permissions per contributor; dataset/model license registers maintained; no data without provenance. | Consent-completeness audit = 100% of corpus hours; registers pass CI check (doc 09). |
| P6 | **Hypotheses are labeled** | All documents use the [FACT]/[EST]/[HYP]/[ASM]/[TBD] convention; no unlabeled quantitative claims. | Doc review gate: unlabeled numbers block merge. |
| P7 | **Reusable infrastructure** | Every capability lives behind a stable contract; one-off prototypes are not deliverables. | All features map to a contract in doc 04 or an explicit ADR exception. |
| P8 | **Working software and measurable outcomes** | Weekly demonstrable output; features measured by usage and task completion, not novelty. | Friday demo ritual (doc 08) held ≥3 of 4 weeks per month. |
| P9 | **Provider independence** | No hard dependency on any single model vendor; all providers sit behind the adapter layer. | Swapping the primary ASR/LLM provider is a config change + regression run, not a rewrite. |
| P10 | **Human escalation and authorization** | Consequential actions require authorization; sensitive workflows escalate to humans; everything audited. | 100% of executed write-actions in the pilot have an audit record and an authorization check. |

---

## 4. Strategic Boundaries

### In scope now (Years 1–2)
- Malagasy speech recognition, speech synthesis, NLP, knowledge intelligence, conversational
  intelligence, and agents.
- Governed data infrastructure: Malagasy Speech Atlas (MSA), Lexical/Phonetic/Grammar
  resources, MVI-BENCH evaluation.
- Enterprise and institutional deployments in Madagascar, starting with one validated
  vertical (doc 07).
- Developer-facing APIs for Malagasy language capabilities.

### Deferred until earned
- **Any second language.** Requires the seven expansion gates (§7).
- **Voice cloning products.** Deferred until explicit consent workflows, safeguards, and
  legal review exist. MVP ships none.
- **Foundation-model pretraining from scratch.** Requires an evidence-backed reason that
  adaptation of existing models cannot meet the bar (doc 06, ADR-03).
- **Consumer-scale products.** Enterprise-first until unit economics and reliability are proven.

### Never
- Claiming ownership of the Malagasy language or its cultural heritage. The language is a
  shared cultural resource; MLI is a steward of *datasets and models built with consented
  contributions*, never of the language itself.
- Shipping products trained on data without documented provenance and rights.
- Inferring a person's preferred variety from ethnicity, location, or accent; all variety
  registration is self-declared.
- Executing consequential actions (payments, records changes, safety-relevant commands)
  without explicit authorization and a human escalation path.
- Presenting translation quality as native-language understanding.

---

## 5. The Malagasy-First Doctrine, Operationalized

Malagasy is treated as a **language ecosystem**, not a single uniform speech profile:

1. **One language, many varieties.** The baseline reference is Central/Plateau Malagasy
   ("Official Malagasy", the standardized institutional variety **[FACT]** — doc 02 §3),
   because institutions, documentation, and initial access concentrate there. This is a
   *sampling starting point*, not a statement of linguistic superiority or a definition of
   "correct" Malagasy.
2. **Variety registration is self-declared.** Contributors and users declare their own
   preferred variety and register; MLI never assigns one.
3. **Verbatim is preserved.** Transcripts keep what was actually said (including
   code-switching and regional forms); a separate normalized layer supports machine
   processing. Normalization never destroys the original. **[FACT]**
4. **Claims travel with evidence.** "Supports variety X" means: representative evaluation
   on variety X, reviewed by native speakers of X (docs 03, 06).
5. **Everyday Malagasy counts.** Conversational, informal, and code-switched speech
   (Malagasy–French especially) are first-class research targets, not noise to be filtered.

---

## 6. What MLI Is Not

- Not a chatbot company, translation application, or generic AI consultancy.
- Not an African multilingual aggregation platform; Malagasy (Austronesian) is the mission,
  not a beachhead for a pan-African portfolio.
- Not a wrapper around third-party foundation models; the defensible assets are
  proprietary consented data, evaluation, and engineering (doc 02 §5).
- Not a research lab that publishes without shipping, nor a vendor that ships without
  measuring.

---

## 7. Earned Expansion — The Seven Gates

MLI's architecture is extensible by design (doc 04). Strategic expansion is earned, not
scheduled. A second language may begin only when **all seven** gates pass:

| # | Gate | Evidence required |
|---|---|---|
| 1 | Quality across intended regional coverage | MVI-BENCH report: ASR/TTS/NLP metrics per served variety meet release thresholds (doc 06 §8). |
| 2 | Reproducible data process | Documented, repeatable collection/consent/annotation pipeline (doc 03) executed ≥2 cycles. |
| 3 | Credible independent evaluation | MSA-Eval + MVI-BENCH frozen, versioned, never trained on. |
| 4 | One production-grade application | Live deployment with uptime, latency, and task-completion data ≥1 quarter. |
| 5 | Paying customers or demonstrable institutional demand | Signed revenue or binding institutional commitments (doc 07). |
| 6 | Stable APIs and deployment | Versioned public contracts; ≥1 customer-operated deployment path. |
| 7 | Team capacity | Team can maintain Malagasy quality while absorbing a new language program. |

Any new language proceeds through the Language Launch Program (local linguistic expertise,
native-speaker partnerships, collection, consent, licensing, language-specific benchmarks,
evaluation, product validation, local customer discovery). Nothing validated for Malagasy is
assumed to transfer.

---

## 8. Definitions of Success

**Year 1 (targets, not forecasts — doc 10 tracks acceptance):**
90+ validated speech hours; 40–60 consented contributors; 4–6 regional research programs;
reproducible ASR benchmark; validated TTS baseline; 200+ evaluation scenarios; 1–2
production applications; 3 design partners; 1–3 paying customers; public API beta.

**Year 3:** production deployments across 2–3 verticals; independent MVI-BENCH release
usable by third parties; self-serve developer APIs; validated multi-variety coverage
(serving-variety list fully evidence-backed); profitable unit economics per interaction.

**Year 5:** MLI as the reference Malagasy language-intelligence infrastructure; a
deliberate, gate-driven expansion decision; durable research and institutional
partnerships; a business that funds its own mission.

---

## 9. Operating Commitments

The twenty operating rules of the founding vision condense into these ten commitments;
each maps to a dashboard metric or gate (doc 10):

1. Malagasy-first priority discipline (P1).
2. Evidence before claims (P3); hypotheses labeled (P6).
3. Native-speaker and linguist participation in every validation (P4).
4. Consent, licensing, personal-data and voice protection (P5; doc 03 §6).
5. No fabrication of research, performance, partnerships, customers, or progress.
6. Reusable infrastructure over disconnected prototypes (P7).
7. Provider replaceability (P9); measure latency, quality, reliability, cost.
8. No premature complexity; no foundation-model training without evidence (ADR-03).
9. Consequential actions authorized, escalated, audited (P10).
10. Scope discipline: no new product family or language for excitement alone.

---

## 10. Charter Amendments

Amendments require: (a) a written proposal referencing the section changed, (b) recorded
decision in the decision log (doc 10 §9) with rationale and evidence, (c) version bump of
this document. Principles P1–P10 may be *narrowed* only by passing the relevant gate they
protect; they may not be waived for convenience.

---

*Next: [Market and Opportunity Research](02-market-and-opportunity-research.md) — the
verified state of Malagasy AI and where MLI's opening is.*
