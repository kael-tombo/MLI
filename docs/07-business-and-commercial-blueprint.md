# Deliverable 7 — Business and Commercial Blueprint

**Honesty policy:** there are no invented customers, contracts, or revenue figures in this
document. Every number is a labeled hypothesis/estimate. Customer discovery (§5) exists
to convert hypotheses into evidence; the Week-6 gate (doc 08) converts evidence into a
vertical commitment.

---

## 1. Target Segments and Scoring (all scores are [HYP] pending discovery)

Scoring criteria and weights: sponsor access (20%), pain intensity (20%), data
availability (15%), integration feasibility (15%), measurable ROI (15%), willingness to
pay (10%), governance fit (5%). Score /5.

| Segment | Problem hypothesis | Score [HYP] | Key open question |
|---|---|---:|---|
| **Industrial & mining operations** | Field workforce reports incidents, handovers, and questions in spoken Malagasy; documentation and systems are French; reporting latency and knowledge search friction are real costs | **3.9** | Do named operators (e.g., large mining/industrial sites in Madagascar [TBD orgs]) have a sponsor + measurable workflow? |
| Telecommunications / contact centers | Customer care in Malagasy at scale; cost per contact; self-service containment | 3.7 | Data access + integration complexity under telco security requirements |
| Banking & mobile money | Information/service assistance in Malagasy; assisted flows with strict authorization | 3.4 | Regulatory appetite for AI-assisted service |
| Education (institutional) | Teacher/learner support in Malagasy; FHI 360 proved feasibility [FACT S30] | 3.2 | Budget path: donor-funded vs. ministry procurement |
| Public institutions | Citizen-facing information access; document search in Malagasy | 3.0 | Procurement cycles; national digital agenda alignment [TBD] |
| Agriculture & logistics | Field reporting and advisory information | 2.9 | Fragmented buyers; monetization path |

**Recommended primary hypothesis: industrial & mining operations** — because the founder's
enterprise/industrial background maps directly (charter §15), workflows are measurable
(incidents, handovers, maintenance Q&A), documentation exists (approved KB is feasible),
and safety/compliance pressure supports human-in-the-loop design. **Secondary:** telco
customer care (larger market, harder entry). **This is a hypothesis, not a decision** —
the decision lands at the Week-6 gate after ≥15 discovery interviews.

---

## 2. Buyer Personas (to be validated in interviews)

| Persona | Role | Pain | Buys when |
|---|---|---|---|
| Operations Director (industrial) | Accountable for incident rates, reporting latency, shift knowledge continuity | Latency + language friction between field reality and French systems | Sees a working pilot on their own workflow with their own KB |
| Head of Contact Center (telco) | Cost per contact, containment rate, quality compliance | Malagasy IVR/chatbot quality is poor; agents expensive | Containment + CSAT evidence on their call types |
| Digital/Innovation Lead (any) | Mandated to show AI value safely | Generic AI tools fail in Malagasy; governance fears | Auditable evaluation + governance story (our differentiator) |

---

## 3. Value Proposition Per Segment (draft language, validated later)

- **Industrial:** "Report, query, and retrieve in the language your field teams actually
  speak — with confirmation, audit, and your approved procedures behind every answer."
- **Telco:** "Contain more calls in Malagasy with measured quality, not marketing claims."
- **Institutional:** "Make approved public information reachable by voice in Malagasy,
  with sources and safeguards."

---

## 4. Competitive Positioning (from doc 02 §6)

| Axis | Local chatbot studios (InfoGo, Mada Automate) | Global platforms (Google/Azure/…) | Regional AI platforms (Vambo, …) | **MLI** |
|---|---|---|---|---|
| Malagasy speech quality | Unverified/weak | ~0.2 h training reality; no TTS | Announced, not shipped | Measured, published, versioned |
| Evaluation transparency | None surfaced | Generic | None surfaced | MVI-BENCH public method |
| Data governance & consent | Basic | N/A for Malagasy | Unknown | Five-permission framework, CMIL-aligned |
| Enterprise deployment & audit | SMB-oriented | Cloud-only | Cloud-only | Private/hybrid, audited, escalation-first |
| Breadth | Madagascar SMB | World | Africa | Malagasy depth first |

**MLI does not compete for the $60/month SMB chatbot market in Year 1** (that is a future
channel: studios building on MLI APIs, Phase 4+ [HYP]).

---

## 5. Customer Discovery Plan (starts Week 1, doc 08)

- **Target: 20+ structured interviews by Week 6; 15+ before the vertical decision.**
- Outreach through founder's enterprise network first; warm introductions prioritized.
- **Interview script skeleton (45 min):** role & workflow → where language switching
  costs time/errors today → walk through one real recent task → what they do today
  (current alternative) → what evidence would convince them → who decides/budgets →
  what a pilot would need to look like.
- **Documentation:** every interview logged (date, segment, verbatim quotes for pain,
  scorecard) — one page per interview in `docs/discovery/` (doc 09).
- **Qualification scorecard:** sponsor identified (0–5), problem quantified (0–5),
  approved-data access plausible (0–5), integration feasible (0–5), ROI measurable
  (0–5), budget plausible (0–5). ≥24/30 = design-partner candidate.
- **Anti-patterns banned:** leading questions about "AI"; pitching before listening;
  counting interest as validation.

---

## 6. Pricing Hypotheses (all [HYP]; validated during pilot negotiation)

| Offering | Hypothesis | Anchor / note |
|---|---|---|
| Discovery pilot (8 weeks) | Fixed fee, $7.5k–15k, or cost-covering contra with design-partner terms (data rights, reference rights) | Covers corpus work attributable to the engagement |
| Production subscription (per department/workflow) | $1.5k–4k/month + usage tiers | Local SMB chatbots anchor at ~$60/mo [FACT S33]; enterprise workflows command multiples [EST] |
| Voice/language APIs (Phase 4 beta) | Usage-based: per audio-hour (ASR), per character/audio-min (TTS), per conversation | Comparable STT APIs price per audio-hour; our unit cost bounded by fine-tuned small-model serving [EST] |
| Private/on-prem deployment | Annual license + support + update retainer | Driven by governance-sensitive customers (doc 04 §9) |
| Managed infrastructure | Monthly per-deployment fee | Phase 4+ |

Pricing is set **after** cost/interaction is measured (doc 06 §8) — never before.

---

## 7. Business Models & Revenue Streams by Phase

| Phase | Revenue streams active |
|---|---|
| 0–1 | None (foundation; pilots pre-sold only if discovery justifies) |
| 2 | Pilot fees (1–2 design partners) |
| 3 | Production subscriptions; pilot→production conversion program |
| 4 | API beta revenue; additional workflows; managed infrastructure |

Gross-margin logic: the same corpus+models amortize across products (speech APIs,
knowledge agents, translate) — infrastructure economics, not project economics [HYP].

---

## 8. Go-To-Market

1. **Design-partner playbook (Months 1–4):** 3 design partners, chosen by scorecard,
   each with: signed pilot agreement incl. data/consent terms, one measurable workflow,
   an executive sponsor, and a Week-0 baseline measurement plan.
2. **Reference-first expansion (Months 5–9):** pilot outcomes become case studies with
   named metrics; target adjacent sites/companies in the same vertical.
3. **Ecosystem (ongoing):** local chatbot studios as future API channel; universities as
   research/recruitment partners; tech hubs (e.g., Antananarivo innovation ecosystem
   [TBD — verify current organizations]) for talent and visibility.
4. **Government/institutional path (Phase 3+):** align with national digital-governance
   structures (the digital.gov.mg unit exists [FACT S28 context]); aim at public-
   information access pilots with auditable safeguards.

---

## 9. Partnership Strategy (value-for-value, no logo collection)

| Partner type | What we need | What we give | Phase |
|---|---|---|---|
| Universities (Antananarivo, Fianarantsoa, Toamasina) | Linguistic validation, annotator pipeline, evaluation panels, research collaboration | Compensation for reviewers/annotators, shared publications, corpus access per consent terms, tooling | 0–1 |
| Design partners | Workflow access, approved KB, integration, feedback |Below-market pilot, measurable ROI reporting | 1–2 |
| Telco/bank (later) | Distribution, integration surface | Language capability they cannot build cheaply | 3–4 |
| NGO/development programs (e.g., education) | Deployment reach, validated content | Voice access layer over their approved materials (FHI 360 pattern) | 2+ [only if margin-positive or strategically funded] |

---

## 10. Cost Model Skeleton (all [EST]; replaced by quotes/receipts)

| Cost line | Planning estimate | Note |
|---|---|---|
| Corpus collection (90 h Year 1) | Contributor + session + QA labor; local hourly rates [TBD W2 rate sheet] | Biggest Year-1 cost; also the moat |
| Annotation labor | ~3–4× collection hours [EST, recalibrated W2] | Dual transcription + adjudication |
| Inference (prototype) | Hosted LLM + rented GPU for Whisper fine-tune/serving [EST: hundreds of USD/month at pilot scale] | No GPU purchase before Week-4 gate (ADR-05) |
| Compliance | DPO (resident), legal review, CMIL process [TBD] | Non-negotiable spend |
| Team | Founder + contractors/PT specialists (annotation lead, linguist advisors) [TBD] | Hiring plan follows Week-4 gate |

---

## 11. Kill / Scale Criteria

- **Kill a vertical pursuit** if by Week 6: <2 sponsors identified across 10+ interviews,
  or no measurable workflow + data access path.
- **Kill the pilot** if doc 05 §6 exit conditions fail twice (re-scoped once).
- **Scale to production** when pilot metrics pass + unit economics ≤ target cost per
  interaction + renewal intent is documented.
- **Any expansion beyond Malagasy** passes the seven charter gates (doc 01 §7) — no
  exceptions for excitement or inbound interest.

---

*Next: [First 30-Day Execution Plan](08-first-30-day-execution-plan.md).*
