# MLI Website — Vision & Philosophy (design v2)

The public-facing single-page site for Malagasy Language Intelligence. Design v2 is
concept-driven: **"Drawing Sheets & a Living Margin."** The repository *is* a blueprint,
so the site presents itself as a stack of engineering drawing sheets — one exhibit per
sheet — with a strip-chart recorder running down the left margin of the page: the pulse
of a language that machines cannot yet hear.

## Structure

```
website/
├── index.html    # cover + eight sheets, no build step
├── styles.css    # chart paper, drafting grid, ledger & spec-sheet styling
├── main.js       # hero trace, rail recorder, sheet index, variety constellation
├── favicon.svg
└── README.md
```

## Sheets

| Sheet | Exhibit |
|---|---|
| Cover | The greeting — `Salama.` spoken once as a signal burst, paired with the proverb *"Ny teny toy ny atody: raha foy manana elatra"* |
| 01 | The measured zero — an audited ledger of four verified numbers, each source-linked |
| 02 | **Ny Hasin’ny Teny (The Sacred Weight of the Word)** — six foundational cultural concepts (*Fihavanana*, *Kabary*, *Ohabolana & Hainteny*, *Hasina & Fanahy*, *Azafady / Tsiny & Tody*, *Lamba*), the four classical movements of a *kabary* mapped to agent governance, Rado's 1994 address to the Akademia Malagasy, and Madagascar's four UNESCO intangible heritage inscriptions |
| 03 | Voices — eight future utterances across the island (Alaotra, Toamasina, Tolagnaro, Antananarivo, Fianarantsoa, Antsirabe…), set in the dark like a libretto |
| 04 | Rules we can audit — seven articles, with the FACT/EST/HYP/TBD vocabulary |
| 05 | Six systems — one stack, each capability behind a contract |
| 06 | The Speech Atlas — corpus table plus the interactive variety constellation: ping any of the sixteen varieties to see its living cultural landscape and the honest record (0 open hours today) |
| 07 | MVI-BENCH — a spec sheet: six families, each with its release gate |
| 08 | Schedule — phases with written gates |
| 09 | Charter & invitation — ten non-negotiables; every sheet opened by a traditional *ohabolana* |

## The living margin (desktop ≥ 1080px)

A fixed 64px rail on the left edge behaves like a seismograph strip chart: it records
scroll energy, brightens when the pointer is near, and receives a red pulse every time a
visitor pings a variety in the Atlas. The current sheet number (03 / 08) ticks at its
base. It is decorative telemetry (`aria-hidden`); navigation lives in the header.

## Design notes (for future edits)

- **Palette** is subject-derived: chart-paper cream, night-canopy green (two dark
  "listening" moments only: cover and voices), laterite red as *ink marks* (ledger
  values, stamps, event ticks — never decorative washes), vanilla gold for the live
  signal.
- **Type:** Archivo (structure; `font-stretch` up to 125% for sheet titles), Instrument
  Serif *italic* reserved strictly for the spoken voice (the greeting, the vision
  utterances, the invitation line), Space Mono for telemetry, sources, and values.
- **Provenance is structural:** the honesty tags ([FACT]/[EST]/[HYP]/[TBD]/[TARGET])
  are content, not decoration; the evidence ledger carries an audit stamp; every stat
  links to its primary source.
- **Motion discipline:** one orchestrated load (the greeting), one persistent ambient
  instrument (the rail), and interactions that answer input (trace follows the pointer,
  pings travel the rail). `prefers-reduced-motion` replaces both canvases with a single
  static frame.
- All statistics must stay synchronized with
  [`docs/02-market-and-opportunity-research.md`](../docs/02-market-and-opportunity-research.md)
  and the targets in [`docs/06-research-and-experimentation-plan.md`](../docs/06-research-and-experimentation-plan.md).
  If the blueprint number changes, the site number changes.

## Run locally

Any static file server works:

```
python -m http.server 8123 --bind 127.0.0.1 --directory website
# or
npx serve website
```

Then open http://localhost:8123.

## Publish on GitHub Pages

Deployment is automated by [`.github/workflows/deploy-website.yml`](../.github/workflows/deploy-website.yml):

- GitHub Pages is enabled with the **GitHub Actions** build source.
- Every push to `main` that touches `website/**` (or the workflow file) deploys
  automatically; manual dispatch is available under the repo's **Actions** tab.
- Live at: **https://kael-tombo.github.io/MLI/**

If Pages ever needs re-enabling: **Settings → Pages → Build and deployment → Source:
GitHub Actions**.

## Accessibility floor

Keyboard-focusable throughout, native `<details>` for systems, `aria-live` on the
constellation field note, reduced-motion support, headings in document order, and
every figure captioned.
