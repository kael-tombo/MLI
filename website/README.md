# MLI Website — Vision & Philosophy

The public-facing single-page site for Malagasy Language Intelligence: the mission, the
verified evidence, the vision scenarios, the six pillars, the Speech Atlas, MVI-BENCH,
the roadmap, and the charter.

## Structure

```
website/
├── index.html    # one page, nine sections, no build step
├── styles.css    # design system: night canopy / laterite / rice paper / vanilla
├── main.js       # hero waveform, mobile menu, pillar accordion (no dependencies)
├── favicon.svg
└── README.md
```

## Run locally

Any static file server works:

```
python -m http.server 8080 --directory website
# or
npx serve website
```

Then open http://localhost:8080.

## Publish on GitHub Pages

1. Push this repository to GitHub.
2. In the repository: **Settings → Pages → Build and deployment**.
3. Source: *Deploy from a branch* → branch `main`, folder `/website`.
4. Save. The site publishes at `https://kael-tombo.github.io/MLI/`.

## Design notes (for future edits)

- **Palette** is derived from the subject: night-canopy green, laterite red (used as solid
  structural bands, evoking the island's red earth), rice-paper cream, and a vanilla-gold
  signal accent. Do not swap in generic accent colors.
- **Laterite bands** are the section headers — the woven strip on their top edge is the
  one place the textile motif appears (plus the footer bookend).
- **Newsreader italic** is reserved for "spoken" Malagasy moments (the greeting, vision
  quotes, the CTA line). Everything else is Bricolage Grotesque; IBM Plex Mono only where
  the content is literally telemetry (tags, captions, source links).
- **Honesty tags** ([FACT], [EST], [HYP], [TBD], [TARGET]) are part of the content, not
  decoration. If you add a claim, label it — that is the site's whole philosophy.
- All statistics on the page must stay synchronized with
  [`docs/02-market-and-opportunity-research.md`](../docs/02-market-and-opportunity-research.md)
  (the source log). If the blueprint number changes, the site number changes.

## Accessibility floor

Keyboard-focusable throughout, `prefers-reduced-motion` disables the waveform animation
and smooth scrolling, headings follow document order, and all figures carry captions.
