# Deliverable 2 — Market and Opportunity Research

**Status of this document:** Research pass completed 2026-11-30. Facts verified against
primary sources (§9). Everything else is explicitly labeled [EST]/[HYP]/[ASM]/[TBD].
This document will be revised continuously during Phase 0 discovery (doc 08).

---

## 1. Method and Honesty Policy

- Web research against primary sources (papers, official dataset pages, official
  documentation, law texts), each logged in §9 with access date.
- No figure is reported as a "performance claim" for MLI. Where we report others' numbers
  (e.g., Whisper FLEURS WER), we name the model, dataset, and source.
- Market sizes, willingness to pay, and vertical fit are **hypotheses** until customer
  discovery (doc 07 §5) converts them into evidence.

---

## 2. Executive Summary — Ten Findings

1. **[FACT]** Mozilla Common Voice holds **0 validated hours, 0 recorded hours, 0 speakers**
   of Malagasy (one of ~163 zero-hour languages; rank ~365/445 by validated hours).
2. **[FACT]** OpenAI's Whisper was trained on **~0.2 hours of Malagasy** audio (paper
   appendix). Whisper's own analysis shows WER falls by half for every ~16× increase in
   training hours; languages at this data level score WER above 75% on FLEURS in
   published results. Expected zero-shot Malagasy quality: unusable for production
   **[HYP — measured locally in Week 1, doc 08]**.
3. **[FACT]** **No independent public Malagasy ASR benchmark exists.** FLEURS (102
   languages, built on FLORES-101) excludes Malagasy; Plateau Malagasy (`plt_Latn`) entered
   benchmark corpora only with FLORES-200 (text translation evaluation). MLI's MSA-Eval and
   MVI-BENCH would fill a genuine public gap.
4. **[FACT]** Meta **MMS** covers Malagasy for both ASR and TTS (`facebook/mms-tts-mlg`),
   and reportedly more than halves Whisper's WER on 54 FLEURS languages — but MMS data
   comes largely from readings of religious texts, often with a single speaker per
   language, and **all MMS weights and code are CC-BY-NC 4.0 (non-commercial)**.
5. **[FACT]** **NLLB-200** supports `plt_Latn` translation but is CC-BY-NC 4.0 and its model
   card states it is "a research model and is not released for production deployment."
   Open fairseq issues (#5633, #5647) show commercial licensing paths remain unresolved.
6. **[FACT]** **No production off-the-shelf Malagasy neural voice exists**: Google Cloud
   TTS lists no Malagasy voice; Azure Speech lists Malagasy (`mg`) for custom/Professional
   Voice fine-tuning, not as a standard voice. The NC-licensed MMS voice is single-speaker
   religious-read speech.
7. **[FACT]** An active **local ecosystem** exists: Artifisialy (Antananarivo, 2025; claims
   first natural Malagasy TTS "Abidi"), eTech Consulting (claims first Malagasy STT,
   2024), InfoGo/Resakai (WhatsApp commerce chatbots FR/MG from ~270,000 MGA/month),
   Mada Automate AI (voice agents for SMBs), and **FHI 360's FIANTSO teacher chatbot**
   (Hempel Foundation-funded; Ministry-validated RAG; dialect-tolerant; pilot: 70% "very
   useful", 80% easy to use). Demand for Malagasy AI is demonstrated; **governed
   infrastructure is not being built by anyone we found.**
8. **[FACT]** Madagascar has a personal-data protection law — **Law 2014-038** (promulgated
   2015) with the **CMIL** authority; implementing decree issued Dec 2023; CMIL members
   designated 2025. It requires processing declarations (or a resident DPO), restricts
   sensitive/biometric data, and criminalizes violations (up to 5 years / 10M Ar). Voice
   data governance is therefore both an ethical and a **legal** requirement for MLI.
9. **[FACT]** Malagasy NLP research exists and is recruitable: a sentiment corpus (VMSC,
   5,041 sentences, public), a finite-state morphological analyzer (PARGRAM), a lexical
   database of adjectives (U. Antananarivo), formal grammar work, informal-language
   embeddings and LLM dialogue experiments (U. Fianarantsoa / U. Antananarivo), and a
   60-variety dialect dataset (12,420 terms, PLoS ONE 2020).
10. **[HYP]** The commercially clean technical path is: **fine-tune permissively licensed
    models (MIT-licensed Whisper) on MLI's own consented corpus**, benchmark honestly
    against NC-licensed references (MMS) for research context only. The corpus, not the
    model weights, is the defensible asset — nobody else is systematically building it.

---

## 3. Language and Market Context

| Item | Value | Label / Source |
|---|---|---|
| Language family | Austronesian → Malayo-Polynesian; verb-initial (VOS); agglutinative morphology with reduplication and compounding | [FACT] Dalrymple et al. 2006 (S20); Cambridge Phonology 2024 (S26) |
| Standard variety | "Official Malagasy (OM), the standardised, institutional dialect based on the Merina dialect spoken in Antananarivo" | [FACT] S26 |
| ISO codes | `mg` (639-1), `mlg` (639-3), `plt` (Plateau Malagasy) | [FACT] S12, S5 |
| Speakers | ~25M+ commonly cited; Plateau Malagasy alone ~11M cited by one vendor | [EST] S37, S36 — verify with INSTAT/Ethnologue in Phase 0 [TBD] |
| Variety structure | 60 varieties documented via 207-item Swadesh lists (12,420 terms, 2018–19 collection); phylogenetics split into South-West vs Center-North-East branches | [FACT] S26 (Serva & Pasquini 2020) |
| Official status | Malagasy is the national language; French remains an official/working language of administration and business | [ASM] — verify constitutional text in Phase 0 [TBD] |
| Code-switching | Malagasy–French mixing is pervasive in professional and digital communication; informal Malagasy shows abbreviations, variations, code-switching | [FACT] S24 (STCJ 2026) |
| Digital penetration | Internet penetration low; mobile-money payments (MVola, Orange Money, Airtel Money) widely accepted, including for SaaS subscriptions | [EST] S34; verify with ARCEC/INSTAT [TBD] |
| Teacher capability gap (education demand signal) | "80% of primary school teachers are not certified; 4% of teachers have essential content knowledge; ~63% of girls / 58% of boys complete primary school" | [FACT] S30 (FHI 360) |

---

## 4. Existing Malagasy Language Resources — Inventory

### 4.1 Speech corpora and benchmarks

| Resource | Malagasy coverage | Size | License | Commercial usability | Source |
|---|---|---|---|---|---|
| Mozilla Common Voice (SCS v27.0, cut-off 2026-09) | Malagasy listed as language; **0 validated h / 0 recorded h / 0 speakers** | Corpus total: 295 langs, 42,593 h (29,295 h validated) | CC0 | n/a (no data) | S1, S2, S3 |
| Common Voice UI localization (Pontoon, `mg`) | 0 of 2,090 strings translated | — | — | Community not yet organized | S4 |
| FLEURS (speech, 102 langs, ~12 h/lang) | **Not included** (built on FLORES-101; `plt_Latn` marked "new" in FLORES-200 vs FLORES-101) | ~1.4k h total | CC-BY-4.0 (per record S11) | — (excluded) | S11, S12 |
| FLORES-200 (text MT benchmark) | `plt_Latn` (Plateau Malagasy; spec: "Merina") | 842 articles / 3,001 sentences; dev + devtest + hidden test | Public for evaluation; check terms before any derived use | Eval only | S12, S13 |
| MMS-lab (Meta, religious-text readings) | Malagasy included in ASR (1,107–1,162 langs) and TTS (`mms-tts-mlg`) | Few speakers per language; often single-speaker | Model/data: **CC-BY-NC 4.0** | **None without a Meta license** | S5, S6, S7, S8 |
| Whisper training data | Malagasy ≈ **0.2 h** | 680k h total (all languages) | Model: MIT | Baseline only; fine-tunable | S9 |

### 4.2 Models

| Model | Task | Malagasy? | License | Notes |
|---|---|---|---|---|
| OpenAI Whisper (large-v3, turbo, …) | ASR | Yes (`mg` in language list) | MIT [FACT — re-verify in license register S39] | ~0.2 h training data → zero-shot quality expected poor; **fine-tune candidate of choice** (P9 provider independence, permissive license) |
| Meta MMS-1B-all | ASR (1,162 langs) | Yes (`mg`/`mlg`; exact Malagasy variety codes **[TBD]** from Meta's coverage list) | **CC-BY-NC 4.0** | "More than halves the WER of Whisper on 54 languages of the FLEURS benchmark" [FACT S8]; research reference/benchmark only |
| Meta MMS-TTS `mlg` | TTS | Yes | **CC-BY-NC 4.0** | VITS, single-speaker, religious-read training data; reference baseline only |
| NLLB-200 (600M/1.3B/3.3B/54B) | MT | Yes (`plt_Latn`) | **CC-BY-NC 4.0**; "research model... not released for production deployment" (model card) | Commercial path unresolved (fairseq issues #5633, #5647, open) |
| Google Translate | MT | Yes | Proprietary | Quality informal/anecdotal; no API-level Malagasy claims audited here [TBD] |
| Azure Speech | STT/TTS | STT: not supported for `mg`; TTS: no standard voice; `mg` listed for Professional/custom voice fine-tuning | Proprietary | Custom-voice fine-tuning is a potential *commercial* TTS route (data would be ours) [HYP] |
| Google Cloud TTS | TTS | No Malagasy voice listed (2026-11-10 docs) | Proprietary | — |
| Community wav2vec2/XLS-R fine-tunes | ASR | Search surfaced no established Malagasy fine-tune with published evaluation | Mostly MIT-adjacent (XLS-R) | Opportunity: first serious open evaluation + adaptation |
| LLaMA 3.2 / Mistral 7B (informal Malagasy dialogue, STCJ 2026) | Dialogue | Fine-tuned experiments; "notable improvement... further adjustments needed" | Base models permissive (Llama/Mistral licenses — check terms) | Academic; recruiting potential (S25) |

### 4.3 Text corpora and linguistic resources

| Resource | What it is | Availability | Source |
|---|---|---|---|
| Vaovao Malagasy Sentiment Corpus (VMSC) | 5,041 sentences from Malagasy news (2022–23); 3 native annotators; Cohen's κ = 0.96 | Public (doi 10.57967/hf/6293) | S19 |
| Finite-state morphological analyzer + tokenizer (PARGRAM/LFG) | Computational analysis of Malagasy morphology (compounding, affixation, reduplication) | ACL Anthology (2006) | S20 |
| Lexical database of Malagasy adjectives | Morphological analysis/generation resource, U. Antananarivo, Dept. of Malagasy | DHASA/RAIL 2022, CC BY-SA 4.0 | S22 |
| Formal grammar guideline | Grammar-construction methodology, OJML 2022 | Open access | S23 |
| Informal-language embedding study | DistilBERT vs XLM-R fine-tuned on custom informal-Malagasy corpora | STCJ 2026 (paper) | S24 |
| 60-variety dialect dataset | Swadesh lists, 12,420 terms, variety-by-location | PLoS ONE 2020 (dataset described in paper) | S26 |
| Religious-text corpora (Bible etc.) | Large parallel Malagasy text; widely used historically | Public domain possibilities [TBD rights per edition] | — |

**Interpretation.** Text-side resources are embryonic but real; speech-side resources are
effectively **nonexistent** in the open domain. MLI's founding asset thesis (Speech Atlas
first) is validated by this asymmetry.

---

## 5. Licensing Intelligence — The Strategic Core

| License situation | Examples | Consequence for MLI |
|---|---|---|
| **Non-commercial weights (CC-BY-NC 4.0)** | MMS ASR/TTS, NLLB-200 (and fine-tunes of them — NC propagates) | Benchmark references and research comparison only. **Never ship NC-derived weights in a commercial product** without a negotiated license. |
| **Permissive model licenses (MIT, Apache-2.0)** | Whisper (MIT), most wav2vec2/XLS-R checkpoints | The commercially safe adaptation path: fine-tune on **MLI's consented corpus**; resulting system quality is ours; obligations are manageable. |
| **CC0 / open data** | Common Voice (CC0) — but **0 h Malagasy** | No shortcut exists; collection is mandatory anyway, which is also our moat. |
| **Evaluation data** | FLORES-200 `plt_Latn` | Usable as an independent MT/text reference; verify terms before any derived training use [TBD]. |
| **Translation outputs of NC models** | NLLB-generated Malagasy text | Legally gray to train commercial models on NC-model outputs. **Policy: do not use NC-model outputs as production training data without counsel** [TBD legal review, doc 08 W2]. |

**Register obligations:** doc 09 requires `LICENSES/model-register.md` and
`LICENSES/dataset-register.md` with entry-per-model/dataset, checked in CI. Rule 13 of the
vision (maintain license registers) becomes an automated control, not a memory task.

---

## 6. Competitive and Adjacent Landscape

### 6.1 Local ventures (Madagascar)

| Actor | Offering (as publicly presented) | Read-across for MLI |
|---|---|---|
| **Artifisialy** (Antananarivo, founded 2025; 2–10 staff) | "Abidi" — claims first natural Malagasy voice generator (TTS); "serA" social-selling; community collecting/correcting Malagasy data | Closest adjacent competitor on TTS and community data. Small team; content/SaaS focus, not governed corpora or enterprise infrastructure. Potential partner/coopetition [TBD]. |
| **eTech Consulting** | "Speech to text Malagasy" (2024 blog: "first Malagasy speech recognition technology"; collaborative/invitational model) | Claims STT leadership; no published benchmark surfaced. Validates demand; evaluation transparency is MLI's differentiator. |
| **InfoGo / Resakai Studio** | Multi-channel chatbots (WhatsApp/Messenger/Instagram), FR & Malagasy ("Franglais" support), MVola/Orange Money integrations, templates (exchange rates, on-call pharmacies), from ~270,000 MGA/month | Proves SMB willingness to pay for Malagasy-capable conversational automation. MLI's enterprise/industrial focus is complementary; later, Resakai-type studios are **channel partners** for MLI APIs [HYP]. |
| **Mada Automate AI** | Voice agents answering phones (restaurants, clinics, training centers), FR/Malagasy | SMB voice-agent demand signal; quality unverified. |
| **Vambo AI** (pan-African platform) | Malagasy-Plateau page: translation "available", TTS & ASR "Coming Soon" | Regional platform interest exists but Malagasy speech not yet delivered publicly. |
| **Gladia** (STT API vendor) | Claims Malagasy among 100+ supported languages | Marketing claim; no published Malagasy WER surfaced [TBD]. If real, it is a competitor for transcription API revenue; their Malagasy quality is unaudited and likely weak at our data levels. |
| **Norynta** (data vendor) | Offers consented Malagasy speech data collection services | Potential vendor/partner for collection scaling; also proves others see the data gap. |

### 6.2 Development-sector deployments

**FHI 360 FIANTSO (Hempel Foundation, Atsimo-Atsinanana)** — AI pedagogical chatbot for
teachers: RAG over **Ministry-validated training materials**, source-attributed answers,
dialect-spelling tolerance, guardrails (pedagogy-only scope). Pilot (Jan 2026, 16 users):
70% "very useful", 80% easy/very easy, two-thirds used it 2–3×/week. **[FACT] S30**

Read-across: (a) the RAG-over-validated-sources pattern works in Madagascar and is exactly
MLI's Pillar 4/5 design; (b) development-sector demand exists and can be a *distribution
channel* — but NGO budgets are not MLI's core business model (doc 07); (c) FHI 360 built
this on generic models — meaning a *Malagasy-capable infrastructure layer* would have
been the hard part, which is MLI's thesis.

### 6.3 Global platforms

Google (Translate: Malagasy; Cloud TTS: none), Microsoft (Azure: custom-voice only),
OpenAI (Whisper: `mg` supported, ~0.2 h training data), Meta (MMS/NLLB: NC-licensed).
None treats Malagasy as a strategic market; none offers governed enterprise Malagasy
infrastructure. They are **suppliers and baselines, not committed competitors**.

### 6.4 Where MLI's opening is (gap analysis)

| # | Gap | Evidence | MLI response |
|---|---|---|---|
| G1 | No validated open speech corpus | S1, S2 (0 h Common Voice) | MSA (doc 03) — the core proprietary asset |
| G2 | No independent benchmark / no published quality numbers for Malagasy | §4.1, S11–S13 | MSA-Eval + MVI-BENCH (doc 06), publishable and auditable |
| G3 | No conversational, domain, or code-switched speech data at all | §4.1 | MSA-Conversation / MSA-Domain (doc 03) |
| G4 | No dialect-aware anything | §3 (60 varieties documented; nothing computational) | Variety-stratified sampling + self-registered variety (doc 03) |
| G5 | No production Malagasy voice | §4.2 (Azure/Google/MMS situation) | Consented-voice TTS program (doc 06 T-series) |
| G6 | Enterprise/industrial Malagasy infrastructure absent | §6.1 (local players are SMB/consumer-oriented) | Flagship enterprise agent + governed deployment (docs 04, 05, 07) |
| G7 | No consent/governance standard for Malagasy voice data | S28 (law exists; no industry practice surfaced) | Five-permission consent framework + CMIL/DPO compliance (doc 03 §6) |
| G8 | NLP tooling fragmented, mostly research prototypes | §4.3 | Lexical Atlas + normalization/terminology services (docs 03, 04) |
| G9 | No Malagasy-specialized evaluation firm / quality referee | §6 | MVI-BENCH as public good + internal release gates (doc 06) |
| G10 | Data-collection scale-up vendors exist but no local governed pipeline | Norynta (§6.1) | MLI runs its own contributor network first (control of consent + quality), may vendor overflow later [HYP] |

---

## 7. Demand-Side Hypotheses (to be tested in discovery — doc 07 §5)

| Vertical | Problem hypothesis | Why plausible | Label |
|---|---|---|---|
| Industrial & mining operations | Field incident/maintenance reporting happens in spoken Malagasy; documentation is French; shift-handover and knowledge search are slow | Large operators present in Madagascar [TBD — named organizations to be validated by founder]; workforce language/documentation mismatch is structural | [HYP] |
| Telecommunications | Customer care in Malagasy at scale; contact-center cost; self-service | 3 MNOs + mobile money ecosystems exist [TBD]; SMB chatbot adoption proves consumer channel readiness (S34) | [HYP] |
| Banking & mobile money | Information access and assisted service in Malagasy; strict authorization requirements | Mobile money ubiquity; regulatory sensitivity fits MLI's authorization-first design | [HYP] |
| Education | Teacher/pedagogical support, learning in Malagasy | FHI 360 pilot demonstrates feasibility and demand (S30) | [HYP — partially validated] |
| Public institutions | Citizen-facing information access in Malagasy; document search | Digital-governance unit exists (digital.gov.mg hosts law S28); national digital agenda [TBD] | [HYP] |
| Agriculture & logistics | Field reporting, advisory information | Majority-rural economy; farmer-facing AI is a founding vision use case | [HYP] |

**No vertical is selected by this document.** Selection happens at the Week-6 gate of the
30-day plan / discovery process (docs 07, 08) after 15+ structured interviews.

---

## 8. Opportunity Assessment

**Why infrastructure, not another app:** every actor in §6 either (a) wraps general
models whose Malagasy capability is weak-to-unverified, or (b) serves SMB/consumer niches
without building reusable language assets. None is building the governed corpus,
evaluation, and enterprise deployment layer. Apps built on weak language infrastructure
hit a quality ceiling; whoever owns the language layer defines the ceiling for everyone
else. The corpus + benchmark + contracts stack (docs 03, 04, 06) is the defensible
position; applications (doc 05) are the proof and the revenue.

**Timing:** the FHI 360 pilot (Jan 2026), local startup formation (2024–2025), and
Madagascar's data-protection enforcement structure maturing (decree 2023, CMIL 2025)
suggest 2026–2028 is the window in which the reference infrastructure gets established.
**[HYP]**

**Risks:** incumbents could pivot (low evidence of intent, §6.3); a global lab could
release a strong permissively-licensed multilingual model covering Malagasy (would compress
model moat but not corpus/governance/evaluation moat — see doc 10 risk register R1);
collection could be slower than planned (mitigated by contributor workflow, doc 03).

---

## 9. Source Log (all accessed 2026-11-30)

**Speech datasets & benchmarks**
- S1. Mozilla Common Voice datasets — https://commonvoice.mozilla.org/en/datasets
- S2. Norynta, "Malagasy speech data for AI" (Common Voice stats fetched 2026-11-11: 0 validated h, 0 recorded h, 0 speakers, rank 365/445) — https://norynta.com/data/languages/mg/
- S3. Common Voice cv-dataset repo (SCS v27.0 cut-off 2026-09-11: 295 langs, 42,593 h / 29,295 h validated, CC0) — https://github.com/common-voice/cv-dataset
- S4. Pontoon: Common Voice Malagasy localization (0/2,090 strings) — https://pontoon.mozilla.org/mg/common-voice/
- S5. `facebook/mms-tts-mlg` model card (VITS; CC-BY-NC 4.0) — https://huggingface.co/facebook/mms-tts-mlg
- S6. fairseq MMS README (ASR checkpoints incl. mms-1b-all, 1,162 languages; "code and model weights are released under the CC-BY-NC 4.0 license") — https://github.com/facebookresearch/fairseq/blob/main/examples/mms/README.md
- S7. Meta AI MMS blog (1,107 langs STT/TTS; 4,017 LID; single/few speakers per language in TTS data) — https://ai.meta.com/blog/multilingual-model-speech-recognition/
- S8. MMS paper via HF docs ("more than halves the word error rate of Whisper on 54 languages of the FLEURS benchmark") — https://huggingface.co/docs/transformers/model_doc/mms
- S9. Whisper paper (training dataset statistics: Malagasy 0.2 h; WER∼16×-data relation; Appendix D.2.4 per-language FLEURS WER) — https://cdn.openai.com/papers/whisper.pdf
- S10. Vocova compilation of Whisper paper per-language FLEURS WER (tier table; Malagasy not among listed languages; Tier-5 languages >75% WER) — https://vocova.app/blog/transcription-accuracy-by-language
- S11. FLEURS paper (102 languages on FLORES-101, ~12 h/language) — https://arxiv.org/abs/2205.12446 ; license listing (CC-BY-4.0) via https://lanfrica.com/en/record/fleurs-...
- S12. NLLB Nature supplementary Table 4 (`plt_Latn` **new** vs FLORES-101; "Low" resource; specification "Merina") — https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41586-024-07335-x/MediaObjects/41586_2024_7335_MOESM1_ESM.pdf
- S13. FLORES-200 README (842 articles, 3,001 sentences; dev/devtest/hidden test) — https://github.com/facebookresearch/flores/blob/main/flores200/README.md

**Models & licenses**
- S14. NLLB-200 fairseq modeling README ("All models are licensed under CC-BY-NC 4.0") — https://raw.githubusercontent.com/facebookresearch/fairseq/nllb/examples/nllb/modeling/README.md
- S15. `facebook/nllb-200-3.3B` model card (CC-BY-NC 4.0; "research model... not released for production deployment") — https://huggingface.co/facebook/nllb-200-3.3B
- S16. fairseq issue #5633 (commercial license path for fine-tuned NLLB — open) and #5647 (license clarification — open) — https://github.com/facebookresearch/fairseq/issues/5633 , /5647
- S17. NLLB Nature paper ("freely available for non-commercial use") — https://doi.org/10.1038/s41586-024-07335-x
- S18. Azure Speech language support (Malagasy `mg`: no standard TTS voice; listed for Professional Voice fine-tuning; not in STT) — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support (page updated 2026-11-18)
- S19. Google Cloud TTS voices (no Malagasy voice listed) — https://cloud.google.com/text-to-speech/docs/list-voices-and-types (2026-11-10)

**Malagasy NLP research**
- S20. Mamelona, Raharivelo, Miarintsoa, Bediako-Kyeremeh, Osibo (2026), "Towards robust Malagasy NLP: a novel corpus and evaluation framework for sentiment analysis", *Language Resources and Evaluation* 60:8 — VMSC 5,041 sentences, κ=0.96, public at doi.org/10.57967/hf/6293 — https://doi.org/10.1007/s10579-025-09900-w
- S21. Dalrymple, Liakata & Mackie (2006), "Tokenization and Morphological Analysis for Malagasy" (finite-state analyzer; PARGRAM) — https://aclanthology.org/O06-5001.pdf
- S22. Ranaivoarison, "A lexical database of Malagasy adjectives" (DHASA/RAIL; CC BY-SA 4.0) — https://doi.org/10.55492/dhasa.v4i01.4439
- S23. Randriambololona & Rakotondrafara (2022), formal grammar guideline, *OJML* 12(4) — doi 10.4236/ojml.2022.124036
- S24. Rakotomalala, Hajalalaina & Ravonimanantsoa (2026), "Embedding model for the Malagasy informal language" (LIMAD, U. Fianarantsoa; STII, U. Antananarivo) — STCJ
- S25. Rakotomalala et al. (2026), "Dialogue Systems for Informal Malagasy: LLaMA 3.2 vs Mistral 7B" — STCJ
- S26. Serva & Pasquini (2020), "Dialects of Madagascar", *PLoS ONE* 15(10):e0240170 (60 varieties, 12,420 terms; South-West vs Center-North-East branches) — https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0240170
- S27. Phonology (Cambridge, 2024), Malagasy weak stems — definition of Official Malagasy (Merina-based) — https://www.cambridge.org/core/journals/phonology/article/6C047976DA1C5DFB93580F6437F48662

**Law & governance**
- S28. Law n° 2014-038 on personal data protection (promulgated 9 Jan 2015; JO n° 3630 of 20 July 2015; CMIL; penalties; declarations/DPO; implementing decree 2023-1541 of 6 Dec 2023, JO 8 Apr 2024; CMIL members designated by decree 2025-814) — https://digital.gov.mg/mg/2022/07/05/loi-n-2014-038-sur-la-protection-des-donnees-a-caractere-personnel ; https://www.cybersecuritydatabase.org/en/documents/mg-loi-2014-038-donnees-personnelles/ ; https://www.dlapiperdataprotection.com/index.html?c=MG&t=law

**Local ecosystem**
- S29. StartupList Africa — Artifisialy profile (Antananarivo, founded 2025, 2–10 employees; Abidi TTS; serA) — https://www.startuplist.africa/startups/artifisialy
- S30. FHI 360 FIANTSO chatbot (Hempel Foundation; MoE-validated RAG; pilot Jan 2026; 70%/80% results; teacher statistics) — https://www.fhi360.org/articles/new-ai-chatbot-aims-to-boost-teacher-pedagogical-support and annual-report story (2026-07-28)
- S31. Artifisialy Abidi product page — https://www.artifisialy.mg/abidi
- S32. eTech Consulting, "Speech to text Malagasy" launch blog (Aug 2024) — https://etechconsulting-mg.com/blog/actualite-3/
- S33. InfoGo / Resakai Studio (WhatsApp chatbots FR/MG; MVola/Orange Money; from 270,000 MGA/month) — https://www.infogo.mg/
- S34. Mada Automate AI voice agents — https://madaautomateai.tech/agent-vocal-ia
- S35. Vambo AI Malagasy-Plateau page (translation available; TTS/ASR "Coming Soon"; ~11M Plateau speakers cited) — https://vambo.ai/languages/malagasy-plateau
- S36. Gladia Malagasy STT marketing page ("over 25 million people speak Malagasy") — https://www.gladia.io/exclusive-languages/malagasy-9fa1b

**Technical background**
- S37. Amharic Whisper fine-tuning evidence (zero-shot ~75–100% WER → fine-tuned WER 36.67 / CER 11.97 on FLEURS test) — https://www.edit.fis.uni-hamburg.de/ws/files/61597002/2503.18485v2.pdf
- S38. HF XLS-R/wav2vec2 fine-tuning documentation (53-language recipes) — https://github.com/huggingface/blog/blob/main/fine-tune-xlsr-wav2vec2.md
- S39. OpenAI Whisper repository (MIT license) — https://github.com/openai/whisper

**Oral heritage, philosophy, and cultural foundations**
- S40. UNESCO Intangible Cultural Heritage — Malagasy Kabary, the Malagasy oratorical art (inscribed 2021, file No. 01741; Decision 16.COM 8.B.21) — https://ich.unesco.org/en/RL/malagasy-kabary-the-malagasy-oratorical-art-01741
- S41. UNESCO Intangible Cultural Heritage — Madagascar state page (four inscribed elements: Woodcrafting knowledge of the Zafimaniry 2008, Malagasy Kabary 2021, Hiragasy performing art of the Central Highlands 2023, Tsapiky rhythm and musical style of the South-West 2025) — https://ich.unesco.org/en/state/madagascar-MG
- S42. Rakibolana sy Rakipahalalana malagasy (`tenymalagasy.org` / `malagasyword.org`) — Ohabolana corpus on *teny* (e.g., *"Ny teny toy ny atody, ka raha foy manana elatra"*; *"Anaran'ahitra no misy tsy hita fototra; fa ny teny tsy mba misy anoano"*; *"Atsipy ny tady eny an-tandroky ny omby; atsipy ny teny any am-pon'ny manam-panahy"*; *"Ny teny ifamaliana mahatsara fihavanana"*) and Georges Andriamanantena (Rado), address *Ny Teny Malagasy* at the Akademia Malagasy, Tsimbazaza, 25 June 1994 — https://tenymalagasy.org/bins/ohabolana/teny ; https://malagasyword.org/bins/teny2/Ny%20Teny%20Malagasy
- S43. Woodling, C. (2022), "The Malagasy Ideal of Fihavanana and Western Ethics", *Comparative Philosophy* 13(2):94–110; Kneitz, P. (2022), "Negotiating Modernity by Concepts of Relatedness: Towards the Construction of Malagasy Solidarity (*Fihavanana Gasy*)", *Journal of Southern African Studies* 48(4); Aliderson, F. (2019), traditional ritual discourse (4-part *kabary* structure, *hasina*, and *fihavanana*) — https://doi.org/10.31979/2151-6014(2022).130211 ; https://univ-reunion.hal.science/hal-02344093v1/file/ALIZES24-Aliderson.pdf

---

## 10. Open Questions for Phase 0

| # | Question | Verification action (owner: founder) |
|---|---|---|
| Q1 | Actual zero-shot WER/CER of Whisper large-v3 / turbo / MMS-1B-all on Malagasy speech | Week 1 benchmark on first self-recorded eval clips (doc 06 E1) |
| Q2 | Exact Malagasy variety codes covered by MMS ASR | Inspect Meta's MMS language coverage list [TBD] |
| Q3 | NLLB Malagasy translation quality (plt) on domain text | FLORES-200 devtest + domain sample eval (doc 06 N5) |
| Q4 | Legality of training commercial models on NC-model outputs (Madagascar + upstream licenses) | Legal counsel review, Week 2 [TBD] |
| Q5 | CMIL declaration/DPO process in practice | Contact CMIL; appoint resident DPO (doc 03 §6) |
| Q6 | Do named industrial/telco/banking organizations recognize the language-gap problem? | 15+ discovery interviews by Week 6 (doc 07 §5) |
| Q7 | Actual capabilities/quality of Artifisialy Abidi, eTech STT, Gladia Malagasy | Product trials + conversations [TBD] |
| Q8 | Official-language status details in current constitution | Constitutional text review [TBD] |
| Q9 | Connectivity/infra constraints for on-prem GPU deployment in Madagascar | Interviews + quotes (doc 04 §9) |
| Q10 | University partnership readiness (Antananarivo, Fianarantsoa, Toamasina) | Introductory meetings, Weeks 2–4 (doc 08) |

---

*Next: [Malagasy Language Research Blueprint](03-malagasy-language-research-blueprint.md) —
how MLI builds the speech, lexical, and evaluation foundation.*
