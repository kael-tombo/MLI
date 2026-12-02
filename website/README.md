# MLI Website — Vision & Philosophy (design v2)

The public-facing single-page site for Malagasy Language Intelligence. Design v2 is
concept-driven: **"Drawing Sheets & a Living Margin."** The repository *is* a blueprint,
so the site presents itself as a stack of engineering drawing sheets — one exhibit per
sheet — with a strip-chart recorder running down the left margin of the page: the pulse
of a language that machines cannot yet hear.

## Structure

```
website/
├── index.html    # cover + nine sheets, no build step
├── 404.html      # missing-sheet page for GitHub Pages
├── styles.css    # chart paper, drafting grid, ledger & spec-sheet styling, print rules
├── fonts.css     # @font-face declarations for the self-hosted type
├── main.js       # hero trace, rail recorder, sheet index, variety constellation
├── fonts/        # Latin woff2 subsets + licence notes
├── img/portraits # twelve hand-authored SVG portrait plates (Sheet 03)
├── img/og-card.png # 1200×630 social card, rendered from tools/og-card.html
├── tools/        # portrait-plate generator and social-card source
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Sheets

| Sheet | Exhibit |
|---|---|
| Cover | The greeting — `Salama.` spoken once as a signal burst, paired with the proverb *"Ny teny toy ny atody: raha foy manana elatra"* |
| 01 | The measured zero — an audited ledger of four verified numbers, each source-linked |
| 02 | **Ny Hasin’ny Teny (The Sacred Weight of the Word)** — six foundational cultural concepts (*Fihavanana*, *Kabary*, *Ohabolana & Hainteny*, *Hasina & Fanahy*, *Azafady / Tsiny & Tody*, *Lamba*), the four classical movements of a *kabary* mapped to agent governance, Rado's 1994 address to the Akademia Malagasy, and Madagascar's four UNESCO intangible heritage inscriptions |
| 03 | **One language, every voice** — twelve linocut portrait plates of the speakers this infrastructure must serve, spanning the highlands, east coast, far south, west coast, north-west, and north; eight women and four men; ages sixteen to seventy; a wheelchair user at the keyboard; each paired with an everyday utterance. Plates open in an enlarged viewer. A diversity legend records the dimensions and a provenance note states plainly that these are illustrations, not photographs or customers |
| 04 | Rules we can audit — seven articles, with the FACT/EST/HYP/TBD vocabulary |
| 05 | Six systems — one stack, each capability behind a contract |
| 06 | The Speech Atlas — corpus table plus the interactive variety constellation: ping any of the sixteen varieties to see its living cultural landscape and the honest record (0 validated Common Voice hours today) |
| 07 | MVI-BENCH — a spec sheet: six families, each with its release gate |
| 08 | Schedule — phases with written gates |
| 09 | Charter & invitation — ten non-negotiables; every sheet opened by a traditional *ohabolana* |

## Portrait plates (Sheet 03)

The twelve plates are original vector illustrations, not stock art or photographs. They are
generated from a single script so the whole suite stays consistent in palette, line weight,
and plate framing:

```
node website/tools/generate-portraits.mjs
```

Each plate is a limited-palette linocut-style drawing on cream paper (ink linework, one
laterite-red garment accent, a vanilla-gold detail), set in an arched drafting frame with a
landscape glyph that locates the speaker. Output is plain SVG in `img/portraits/`; the site
uses them directly with no build step and no external image requests.

They are deliberately captioned as **illustrations**: no person shown is a contributor,
employee, or customer, and the provenance note under the grid says so. If the Atlas
publishes real contributor portraits later, they must come with written consent and a
separate naming policy.

The suite covers Sihanaka, Betsimisaraka, Antanosy, Merina, Betsileo, Tsimihety, Vezo,
Antandroy, Sakalava, and Karana communities; farming, port work, industry, finance,
schooling, making, heritage, software, fishing, sisal, fish trading, and shopkeeping. The
plate set is an argument about who a language layer is for, not a demographic sample or a
census.

## Social card and discovery

`tools/og-card.html` is the source for `img/og-card.png` (1200×630). Render it in a browser
at that viewport after the fonts load, then save the screenshot over the PNG. The page
carries Open Graph, Twitter, canonical, and JSON-LD metadata; `robots.txt` and
`sitemap.xml` point at the Pages URL. The social card deliberately reuses the cover
composition and three portrait plates rather than introducing a second visual language.

## Enlarged plate viewer

Each portrait is a link to its SVG, so it works without JavaScript. With JavaScript, a
native `<dialog>` opens the plate at a larger size with its caption; previous/next
controls and the left/right arrow keys move through the suite, and a plate counter
reports the position. Escape, the close button, or a backdrop click dismisses it.
Keyboard focus enters the dialog and returns to the invoking plate on close.

## Print

The stack is also a paper document. A print stylesheet drops the navigation, rail,
canvases, and action rows; inverts the night sheets to ink on white; starts every sheet
on a new page; prints the portrait plates two-up; repeats table headers; and appends
the URL to every external source link. Use the browser's print dialog, the
**Print / save as PDF** control in the footer, or save to PDF from either.

## Missing sheets

`404.html` is the GitHub Pages custom 404. It uses the same drawing-sheet language, and
its assets are addressed from the site root (`/MLI/…`) so it still styles correctly when
GitHub serves it from a deep, nonexistent URL.

## The living margin (desktop ≥ 1080px)

A fixed 64px rail on the left edge behaves like a seismograph strip chart: it records
scroll energy, brightens when the pointer is near, and receives a red pulse every time a
visitor pings a variety in the Atlas. The current sheet number (03 / 09) ticks at its
base. It is decorative telemetry (`aria-hidden`); navigation lives in the header.

## Design notes (for future edits)

- **Palette** is subject-derived: chart-paper cream, night-canopy green (two dark
  "listening" moments only: cover and voices), laterite red as *ink marks* (ledger
  values, stamps, event ticks — never decorative washes), vanilla gold for the live
  signal.
- **Type:** Archivo (structure; `font-stretch` up to 125% for sheet titles), Instrument
  Serif *italic* reserved strictly for the spoken voice (the greeting, the vision
  utterances, the invitation line), Space Mono for telemetry, sources, and values. The
  Latin subsets are self-hosted in `fonts/` under the SIL Open Font License, so the page
  makes no third-party requests and renders offline.
- **Provenance is structural:** the honesty tags ([FACT]/[EST]/[HYP]/[TBD]/[TARGET])
  are content, not decoration; the evidence ledger carries an audit stamp and links each
  row to its primary source.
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
every figure captioned. Variety buttons expose `aria-pressed`; the plate viewer is a
native modal `<dialog>` with a labelled close control, previous/next controls, a live
position counter, and focus return.
