# Malagasy Language Intelligence (MLI)

**The AI infrastructure company dedicated to making Malagasy a first-class language of artificial intelligence.**

> **Our foundation is Malagasy. Our first market is Madagascar. Our ambition is to build
> language intelligence infrastructure that can eventually serve the world.**

This repository is the **Founding Blueprint v1.0** of MLI (working name), produced on 2026-11-30.
It converts the founding vision into ten executable deliverables: charter, market research,
language research design, technical architecture, product roadmap, research plan, business
blueprint, 30-day execution plan, repository plan, and the founder decision dashboard.

---

## Document Index

| # | Document | Purpose |
|---|----------|---------|
| 1 | [Vision and Strategic Charter](docs/01-vision-and-strategic-charter.md) | Mission, principles, boundaries, and definitions of success |
| 2 | [Market and Opportunity Research](docs/02-market-and-opportunity-research.md) | Verified inventory of Malagasy AI resources, licensing intelligence, competitive landscape, gaps |
| 3 | [Malagasy Language Research Blueprint](docs/03-malagasy-language-research-blueprint.md) | Speech Atlas architecture, sampling, consent, annotation, evaluation |
| 4 | [Technical Architecture](docs/04-technical-architecture.md) | System design, API contracts, real-time voice pipeline, security, deployment, ADRs |
| 5 | [Product Roadmap](docs/05-product-roadmap.md) | Flagship product, MVP boundaries, user journeys, pilot specification |
| 6 | [Research and Experimentation Plan](docs/06-research-and-experimentation-plan.md) | ASR/TTS/NLP/LLM experiments, MVI-BENCH, decision rules, reproducibility |
| 7 | [Business and Commercial Blueprint](docs/07-business-and-commercial-blueprint.md) | Vertical selection, buyer personas, discovery plan, pricing hypotheses, GTM |
| 8 | [First 30-Day Execution Plan](docs/08-first-30-day-execution-plan.md) | Week-by-week tasks, acceptance criteria, risks, decision gates |
| 9 | [Repository and Implementation Plan](docs/09-repository-and-implementation-plan.md) | Monorepo structure, conventions, testing, CI/CD, security, first milestones |
| 10 | [Founder Decision Dashboard](docs/10-founder-decision-dashboard.md) | Metrics, gates, milestone acceptance criteria, decision log |

**Recommended reading order:** 01 → 02 → 03 → 06 (research core), then 04 → 05 → 09
(engineering core), then 07 → 08 → 10 (execution core).

---

## Honesty Labels (used throughout)

Every substantive claim in this blueprint carries one of these labels:

| Label | Meaning |
|---|---|
| **[FACT]** | Verified against a cited primary/authoritative source (see source log in doc 02). Verification date: 2026-11-30 unless stated otherwise. |
| **[EST]** | Estimate derived from reasoning or secondary figures; must be replaced by measurement. |
| **[HYP]** | Hypothesis — a testable claim that drives an experiment or discovery activity. |
| **[ASM]** | Planning assumption adopted to proceed; must be validated before anything depends on it. |
| **[TBD]** | Flagged for Phase 0 verification; owner and deadline assigned in doc 08. |

**Nothing in this repository is a performance claim, a forecast, or an announcement of
existing partnerships, customers, or data.** All quantitative targets are labeled as targets.

---

## The Five Verified Facts That Shape This Blueprint

These findings from the initial research pass (doc 02) define MLI's strategic opening:

1. **The open-data gap is total.** Mozilla Common Voice holds **0 validated hours and 0
   recorded hours of Malagasy** (rank ~365 of 445 languages by validated hours). **[FACT]**
2. **General models are effectively blind in Malagasy.** OpenAI's Whisper paper reports
   **~0.2 hours of Malagasy** in its training data. Comparable low-data languages score
   WER above 75% on FLEURS. There is no published Malagasy ASR benchmark at all. **[FACT]**
3. **The best multilingual baselines are non-commercial.** Meta MMS (ASR + TTS for
   Malagasy) and NLLB-200 (translation) are **CC-BY-NC 4.0** — research use only.
   The commercially clean path is fine-tuning permissively licensed models (e.g., MIT-licensed
   Whisper) on **MLI's own consented corpus**, which therefore becomes the core asset. **[FACT]**
4. **No production-grade Malagasy voice exists off the shelf.** Azure lists Malagasy only for
   custom-voice fine-tuning; Google Cloud TTS lists no Malagasy voice. MMS-TTS `mlg` is
   single-speaker, religious-text-derived, and NC-licensed. **[FACT]**
5. **The local ecosystem is active but fragmented.** Local ventures (Artifisialy, eTech
   Consulting, InfoGo, Mada Automate AI) and NGO deployments (FHI 360's FIANTSO teacher
   chatbot) prove demand for Malagasy AI — but nobody is building governed corpora,
   independent benchmarks, or enterprise-grade infrastructure. **[FACT]**

---

## Website

The public vision & philosophy site lives in [`website/`](website/) — a dependency-free
single page (`index.html`, `styles.css`, `main.js`). Run it with any static server
(`python -m http.server 8123 --directory website`), or view it live at
**https://kael-tombo.github.io/MLI/** — deployed automatically by
[`.github/workflows/deploy-website.yml`](.github/workflows/deploy-website.yml) on every
push to `main` that touches `website/**`. The site also ships a branded 404 page, a print
stylesheet that turns the stack into paper, and self-hosted type so it makes no
third-party requests. Design notes and editing rules are in
[`website/README.md`](website/README.md).

## Current Status

- **Phase 0 (first 30 days)** starts with this blueprint. No production code exists yet —
  deliberately. Architecture and requirements are documented first (docs 04, 09); code
  follows the milestone plan in doc 08.
- The next actions are in [First 30-Day Execution Plan](docs/08-first-30-day-execution-plan.md).
- Progress is tracked in the [Founder Decision Dashboard](docs/10-founder-decision-dashboard.md).

**ROOTED IN MADAGASCAR. POWERED BY MALAGASY INTELLIGENCE. BUILT FOR THE FUTURE.**
