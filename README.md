# viableplanet.eu

Independent practice site. Static, single-page, hand-coded. Deploys on Cloudflare Pages via Git push.

## Stack

- **Hosting**: Cloudflare Pages
- **Framework**: none. Plain HTML, CSS, vanilla JS. No build step.
- **Fonts**: Geist + Geist Mono (Google Fonts)
- **Domain**: viableplanet.eu

## Structure

```
.
├── index.html              # The page. All content lives here.
├── assets/
│   ├── css/main.css        # All styles. Design tokens at the top.
│   ├── js/main.js          # Reveal-on-scroll, hero parallax, year stamp.
│   └── svg/
│       ├── hero-node.svg   # Hero centerpiece (also inlined in index.html)
│       └── sprites.svg     # Case-study diagrams + glyphs (inlined in index.html)
├── _headers                # Cloudflare Pages headers config
├── _redirects              # (Empty for now — add as needed)
└── README.md
```

The SVG sprites are **inlined directly in `index.html`** rather than fetched separately. This is intentional: it lets `<use href="#..."/>` work without CORS gymnastics and keeps everything in one HTTP request after CSS/fonts.

The standalone files in `assets/svg/` are for editing convenience — when modifying a diagram, edit the standalone file, then paste the updated `<symbol>` block back into `index.html`.

## Deploy

1. Push to GitHub / GitLab.
2. In Cloudflare Pages: connect repo, framework preset = "None", build command empty, output directory `/`.
3. Add custom domain `viableplanet.eu` in Pages → Custom domains.
4. Done. Every push to `main` auto-deploys.

## Editing

### Adding a new case study

Each case is an `<article class="case placeholder">` block in `index.html` under `<section id="work">`. To add one:

1. Copy any existing case block.
2. Bump the case number.
3. Edit title, meta (company · year · role), summary.
4. Optional: add a new mini-diagram as a `<symbol id="diagram-yourname">` in the sprites block, reference it via `<use href="#diagram-yourname"/>` in the `.case-diagram` div.
5. Status pill: `live` (teal pulse), `draft` (amber dot), `archive` (grey dot). Class on `.case-status`.

### Promoting a placeholder to a full case study

When a case study is written up:

1. Remove `placeholder` from the `<article class="case placeholder">` class — becomes `<article class="case">`.
2. Update the `case-status` from `draft` to `live` or `archive`.
3. Expand the summary if you have more to say (or link to a longer write-up).

### The "Recently" heartbeat

Edit the `<p class="recently-body">` inside `<section class="recently">`. Update the date. That's it. Update whenever — even monthly. Keeps the site feeling alive.

### Design tokens

All colors, spacing, typography in `:root` at the top of `assets/css/main.css`. Change a value there, it cascades everywhere.

Current palette (Direction A — warm dark + amber + teal):
- `--bg`: `#14181F` (base)
- `--amber`: `#E8B547` (primary accent)
- `--teal`: `#5FB8A8` (secondary accent)
- `--ink`: `#F5F1E8` (text)

## Performance notes

- Total page weight: ~50KB HTML + ~15KB CSS + ~2KB JS + Geist font (~40KB woff2 subset). All cached aggressively by Cloudflare.
- All SVG inline — zero external image requests.
- Background grain is a 220×220 SVG noise texture, base64-inlined in CSS.
- Fonts loaded via Google Fonts CDN with `preconnect`. Could be self-hosted later if needed.

## Roadmap (informal)

- [ ] Write up Batteree calculator case study (case 01)
- [ ] V2G fourth-precondition essay → publish on `/notes/v2g-fourth-precondition`
- [ ] Possibly add `/cv` route with a viewable CV (PDF or HTML)
- [ ] Possibly add `/notes/` index when 2+ posts exist
