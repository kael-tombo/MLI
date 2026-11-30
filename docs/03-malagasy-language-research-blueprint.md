# Deliverable 3 — Malagasy Language Research Blueprint

**Scope:** The Malagasy Speech Atlas (MSA) and its companion resources — sampling,
recording, consent, annotation, linguistic validation, and evaluation methodology.

**Foundation facts used here are cited in [doc 02](02-market-and-opportunity-research.md) §3–§4.**
In particular: Official Malagasy is the Merina-based institutional standard [FACT S27];
60 varieties are documented with Swadesh-list data and split phylogenetically into
South-West and Center-North-East branches [FACT S26]; open speech data is effectively
zero [FACT S1–S2]; Malagasy–French code-switching and informal registers are pervasive
in real communication [FACT S24].

---

## 1. Linguistic Framing

1. **Malagasy is a macrolanguage ecosystem.** ISO `mg`/`mlg` covers a cluster of varieties;
   `plt` designates Plateau Malagasy. The 16 varieties named in the founding vision
   (Merina, Betsileo, Betsimisaraka, Sihanaka, Bezanozano, Tsimihety, Antankarana,
   Sakalava, Antandroy, Mahafaly, Vezo, Bara, Antaimoro, Antaisaka, Antanosy, Zafisoro)
   are **research starting points, not a validated classification** [ASM — to be reviewed
   with Malagasy linguists; the Serva & Pasquini dataset's location-anchored, 60-variety
   approach is the model to follow S26].
2. **Variety is self-declared.** Every contributor registers their own variety(ies) and
   the register(s) they use (formal/informal/technical). MLI never infers variety from
   ethnicity, geography, or accent. [P5 of the charter]
3. **The standard variety is a sampling choice, not a hierarchy.** Central/Plateau
   Malagasy is the Phase 0 baseline because institutions, documentation, and initial
   access concentrate there — not because it is "better".
4. **Everyday speech is a first-class object.** Conversational Malagasy, informal
   expression, and Malagasy–French code-switching are captured deliberately and preserved
   verbatim.

---

## 2. Sampling Strategy

### 2.1 Phase structure

| Phase | Coverage | Target | Rationale | Label |
|---|---|---|---|---|
| Phase 0 (W1–4) | Central/Plateau reference (Antananarivo) | 8–12 h raw; 5+ h validated | Institutional docs + access; establishes pipeline on the least ambiguous case | [ASM] |
| Phase 1 (M2–4) | +3 varieties: candidates **Betsimisaraka (Toamasina), Betsileo (Fianarantsoa), Sakalava or Antankarana (north/west)** | +30 h; 4–6 variety programs by Year 1 | Urban centers with university access; spread across the documented phylogenetic branches (S26); **final selection co-decided with linguist advisors** | [HYP] |
| Phase 3+ (M7+) | Expand to southern varieties (Antandroy/Mahafaly/Bara region candidates) subject to evidence | Evidence-gated | Under-documented branch coverage | [HYP] |

### 2.2 Speaker frame (per variety program)

- Target 20–40 speakers per variety program by Phase 3; Phase 0 pilot: 15–25 speakers.
- Balance targets: ≥40% female; age brackets 18–30 / 31–45 / 46–60 / 60+; mix of
  education levels and occupations; explicit capture of bilingual French proficiency.
- Each speaker completes a **variety & register self-profile** (spoken varieties, reading
  fluency, domains of expertise, e.g., agriculture, mechanics, nursing).
- Repeat speakers allowed across datasets (Read/Conversation/Domain) but **never across
  train and MSA-Eval**: evaluation speakers are distinct people, recorded in distinct
  sessions. [Hard rule]

### 2.3 What we sample

| Dimension | Deliberate coverage |
|---|---|
| Register | Formal/read; conversational/informal; professional/technical |
| Environment | Quiet indoor; office/street ambience; field/outdoor; phone-bandwidth subset |
| Devices | Smartphone built-in mic; wired headset; laptop; (archival) recorder |
| Code-switching | Malagasy–French mixed utterances (explicit consent section, see §6) |
| Speaker states | Calm read speech; spontaneous explanation; two-party conversation |

---

## 3. MSA Architecture

### 3.1 Datasets

| Dataset | Purpose | Initial target (Year 1) | Speakers | Notes |
|---|---|---:|---|---|
| **MSA-Read** | Pronunciation, read speech, TTS/ASR training base | 40 h | ~60 | Phonetically balanced sentences + short paragraphs; scripted prompts reviewed by linguists |
| **MSA-Conversation** | Natural two-party conversations (consented, topic-framed) | 30 h | ~80 | Everyday topics + work scenarios; both parties consented |
| **MSA-Domain** | Professional/technical vocabulary in context | 20 h | ~40 | Sentence + short-utterance formats from domain glossaries (agriculture, industrial maintenance, telco, banking, education, administration) |
| **MSA-Eval** | Independent evaluation — **never trained on** | ≥2 h per served variety; grows over time | Distinct speakers | Frozen per version; held out physically and procedurally (§7.4) |

All targets are **planning hypotheses** [HYP], revisited against measured data-per-hour
costs at the Week-4 gate (doc 08). The 90 h figure matches the founding vision's Year-1
target and remains a target, not a claim.

### 3.2 Technical specification

| Item | Specification |
|---|---|
| Archival format | WAV, 48 kHz, 24-bit, mono (or highest device supports); checksummed on ingest (SHA-256) |
| Pipeline format | FLAC/WAV 16 kHz mono derived copies for training; originals immutable |
| Session structure | Sessions of 20–40 minutes; segments 5–30 s (read), 10–60 s (conversation) |
| Metadata (per clip) | `clip_id, session_id, speaker_pseudonym, variety_self, register, environment, device, snr_db_est, timestamp, consent_ref, transcript_verbatim, transcript_normalized, annotation_status, quality_flags` |
| Storage layout | Content-addressed object storage (S3-compatible); PostgreSQL manifest; `data/` never in git (doc 09) |
| Pseudonymization | No names in filenames; speaker identity held only in the access-controlled consent registry |

---

## 4. Recording Protocol

1. **Scripts (MSA-Read/Domain):** co-authored with linguist advisors; cover the language's
   documented phonological contrasts (including weak-stem alternations, S27), common
   word shapes, numbers/dates, proper names, and domain terms from the Lexical Atlas.
2. **Conversations:** topic cards (e.g., "describe your typical workday"; "a recent
   problem at work and how you solved it") with no script; participants aware recording
   exists, unaware of exact prompts beforehand.
3. **Environment log:** per session — location type, noise description, measured/estimated
   SNR; clean target ≥15 dB SNR; noisy subset deliberately 5–15 dB.
4. **Per-session consent flow:** re-confirm identity → re-confirm permissions → test
   clip → record → speaker listens to a sample → session receipt issued to contributor.
5. **QA at capture:** operator checks clipping, dropouts, channel issues; failing
   sessions are re-recorded or logged as rejected.

---

## 5. Companion Resources

### 5.1 Malagasy Lexical Atlas (schema-first)

```json
{
  "entry_id": "mg-lex-000001",
  "lemma": "…",
  "pos": "noun|verb|adj|…",
  "senses": [
    {"definition_mg": "…", "definition_fr": "…",
     "register": "formal|informal|technical",
     "context": "…", "example_sentences": ["…"]}
  ],
  "regional_variants": [{"variety": "…", "form": "…", "attested_by": "speaker_ref"}],
  "pronunciation": {"ipa": "…", "notes": ["weak-stem alternation …"]},
  "provenance": {"source": "speaker attestation|existing resource S22|domain glossary",
                 "validated_by": "linguist_id|null", "validation_status": "pending|validated|disputed"},
  "license": "CC-BY-4.0 (MLI lexical layer, attribution to contributors)"
}
```

- **Build order:** (1) domain glossaries for pilot verticals (mining/industrial, telco,
  banking, education, agriculture) since they power MSA-Domain and the flagship; (2) core
  vocabulary anchored to existing resources (S22 lexical database; S21 morphological
  analyzer) instead of reinventing them; (3) conversational/informal expansions from
  MSA transcripts.
- Every entry carries **human validation status**; unvalidated entries are usable
  internally but marked and excluded from public releases.

### 5.2 Malagasy Phonetic Atlas
Per-variety pronunciation notes; contrast inventories; difficult sound combinations;
recorded minimal-pair probes (10–20 min per variety program); feeds pronunciation
evaluation and TTS control.

### 5.3 Grammar & Usage Resources
Compile and operationalize existing work (S21 finite-state morphology, S23 formal
grammar guideline) into: tokenization rules, orthographic normalization guidance
(documenting legitimate variation without erasing it), reduplication/affixation notes
for the ASR error taxonomy and LLM prompting.

---

## 6. Consent, Governance, and Law

### 6.1 The five-permission consent framework

Each permission is separately explained, separately opt-in, and separately revocable:

| # | Permission | Default |
|---|---|---|
| 1 | Research use (internal, non-commercial evaluation) | Required to contribute |
| 2 | Commercial model training (speech/text models MLI commercializes) | Opt-in |
| 3 | Voice cloning (creating a synthetic voice of the contributor) | Opt-in, **deferred — not exercised in Phase 0–2** (charter §4) |
| 4 | Public redistribution (publishing clips/transcripts under an open license) | Opt-in |
| 5 | Extended retention (beyond the standard retention period) | Opt-in |

- Standard retention: raw identifiable recordings kept while the contributor's consent is
  active; **revocation triggers deletion of audio + derived training exclusions** within
  30 days, with written confirmation to the contributor. Retraining policy: revoked data
  is excluded from the next model refresh; published models note data-version ranges.
- Consent forms in **Malagasy and French**, read aloud or self-read, comprehension
  confirmed by 3 check questions [HYP: reduces misunderstanding; validate with advisors].
- **Compensation:** per-session fair rates benchmarked to local professional/linguistic
  work, not volunteer norms; paid in contributor's chosen channel (incl. mobile money,
  per S33 context). Rate sheet approved before first session [TBD W2, doc 08].
- **Attribution:** contributors may choose named credit on public releases (default:
  pseudonymous).

### 6.2 Legal compliance (Madagascar Law 2014-038 [FACT S28])

- Appoint a **resident Data Protection Officer (DPO)** early; DPO appointment exempts
  from per-processing declarations but not from required authorizations [FACT S28].
- Maintain the **processing registry**; map voice data as personal data; treat
  **voiceprint/biometric-adjacent processing as sensitive** (law restricts sensitive-data
  processing; criminal penalties apply) — therefore: no speaker-identification products
  in Phase 0–2; voice stored pseudonymized.
- Cross-border transfer policy: default to in-country/in-region storage for raw voice;
  any external transfer requires CMIL authorization path or adequate-protection country
  per the law [FACT S28; process TBD Q5].
- Contributor rights (access, rectification, objection) implemented as contributor
  dashboard functions, not email promises.
- **Community Advisory Board:** ≥3 Malagasy linguists/native reviewers with sign-off role
  on: consent materials, transcription guidelines, sample representativeness, and release
  notes. Compensated for their time.

### 6.3 Dataset governance records (per dataset, per version)

Provenance, contributor consent references, recording conditions, usage permissions,
licensing, annotation history, quality status, deletion log, version history — stored in
`data/manifests/` (doc 09), machine-checked in CI.

**License policy:** MLI releases no corpus publicly in Year 1 (Public redistribution is
permission #4 and will exist only where contributors opted in). Internal research use of
external resources follows the license register (doc 02 §5).

---

## 7. Annotation Workflow

### 7.1 Pipeline

```
record → ingest (checksum, SNR estimate, metadata) → segment →
transcribe A (verbatim) → transcribe B (independent, verbatim) →
adjudicate A/B → normalize (normalized layer) →
linguistic QA (sample-based, variety reviewer) →
manifest publish (train split)  — eval clips routed to MSA-Eval instead
```

### 7.2 Transcript layers

- **Verbatim layer:** exactly what was said, including Malagasy–French switches tagged
  inline (e.g., `…<fr>facture</fr>…`), fillers, and regional forms. Orthographic errors
  are not "corrected" here.
- **Normalized layer:** standard orthography mapping (guidelines co-authored with
  linguists), punctuation, numbers expanded to words (matching ASR conventions), French
  segments kept but tagged; **the verbatim layer is never overwritten**.

### 7.3 Quality control

| Control | Target |
|---|---|
| Dual independent transcription (A/B) disagreement rate | ≤10% word-level on read speech; ≤18% conversational [HYP — calibrate W2] |
| Adjudication by third senior transcriber | 100% of A/B disagreements above threshold |
| Linguistic QA sample per batch | ≥10% of clips, reviewed by variety-aware reviewer |
| Error taxonomy | Substitution/insertion/deletion + named-entity + number + code-switch + morphology (reduplication/affixation) categories, to make ASR errors analyzable |
| Manifest audit | 100% clips have consent_ref + transcript status before entering any training set |

### 7.4 MSA-Eval discipline

- Physically separate bucket; access-controlled; **never used in training, prompting
  examples, demos, or marketing** [P3].
- Versioned (eval-v0, v1, …); each model release cites the eval version used.
- Variety-tagged, environment-tagged, including noisy and code-switched subsets.
- Native listener review sessions (≥5 listeners) before freezing each version.

---

## 8. Evaluation Methodology (corpus side)

- **Primary metrics:** WER and CER (character-level is essential for morphologically
  rich, agglutinative text [FACT S21/S27]), reported **per variety, per environment, per
  register**, with 95% confidence intervals and segment counts.
- **Subset reporting:** proper nouns; numbers/dates; code-switched segments; noisy
  (5–15 dB) vs clean.
- **Human references:** every eval clip is double-transcribed and adjudicated; a 5%
  tertiary pass validates the adjudicators.
- **Voice quality (for TTS):** native-listener MOS (≥10 listeners), intelligibility
  (native transcription-back task), AB preference tests vs. baselines (doc 06 §T).
- **Reproducibility:** eval scripts + prompts + metric implementations live in
  `mli-eval` (doc 09); results published as versioned reports.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Collection slower than targets | High (typical for field corpora [ASM]) | Weekly hour-tracking (doc 10); vendor overflow option (doc 02 §6.1 Norynta) after our pipeline proves quality |
| Variety selection contested | Medium | Co-decision with linguists; publish sampling rationale; self-registration |
| Consent misunderstandings | Medium | Bilingual forms, comprehension checks, advisory board review, revocation tested end-to-end in W2 |
| Legal process friction (CMIL) | Medium | DPO appointment early; direct engagement (Q5); conservative defaults |
| Transcription inconsistency across varieties | Medium | Guidelines + adjudication + variety reviewers; disagreement metrics tracked per batch |
| Evaluation contamination (leakage into training) | Low | Physical separation + CI manifest checks (doc 09) |
| Contributor privacy incident | Low impact-major | Pseudonymization, access control, incident runbook (doc 04 §8) |

---

*Next: [Technical Architecture](04-technical-architecture.md) — the platform these
resources power.*
