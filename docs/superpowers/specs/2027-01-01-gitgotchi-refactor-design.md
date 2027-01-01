# GitGotchi Refactor — Design Document

**Date:** 2027-01-01
**Repository:** `https://github.com/ThanhNguyxnOrg/GitGotchi`
**Owner:** `RealThanhNguyxn`
**Status:** Draft (awaiting approval before planning & implementation)

---

## 1. Intent & Why

GitGotchi is a zero-config GitHub Action that renders a living pixel-art virtual pet SVG (`dist/pet.svg`) for GitHub Profile READMEs. Over time, the codebase grew into a single 7,678-line `index.js` with:
- Uneven, hard-to-recognize `16×16` sprites alongside vector-drawn accessories (`<ellipse>`, `<path>`, `<polygon>`) that clash visually and misalign with manual `HEAD_POSITION_OFFSETS`.
- Fragile language detection (counts top language of only 10 recently updated repos, without filtering forks or weighting by code bytes).
- Unverified seasonal holiday calculations with known inaccuracies.
- `node_modules/` committed to git (541 tracked files, causing GitHub Dependabot vulnerability alerts).
- `test-local.js` duplicating the SVG renderer and calling `eval()` six times to parse `index.js`.
- Demo/gallery SVGs mixed into `dist/`, where the Action bundle should live.

The refactor upgrades GitGotchi into a clean, modular, tested **TypeScript GitHub Action** with a unified **`32×32` pixel-art system**, cohesive pixel-art accessories, verified seasonal events, lightweight GitHub-Camo-safe SVG output, and a foundation for a future static Gallery/Docs website.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Unified `32×32` pixel-art grid** for all pets, mood overlays, scars, and accessories so every visual shares one coordinate system and crisp pixel scale.
- **Upgrade existing roster to `32×32`**: every kept existing pet (language pets + Easter Egg/Special pets) is upgraded to crisp `32×32` with refined outlines, shading, and silhouettes — plus optional additions/replacements adapted legally from MIT/CC0 sources (`Zee7X/gitgochi`, `7NullByte/pixel-pet`, `TheMysteriousGhost/pixel-profile`, CC0 packs like Ninja Adventure / Kenney / 0x72) with full attribution in `NOTICE.md`.
- **Two visual styles**: rich **multi-color pixel art** (default) plus an opt-in **`lcd-retro`** 4-shade monochrome theme inherited from `Zee7X/gitgochi`.
- **True pixel-art accessories** on the same `32×32` grid using explicit per-species `headAnchor` coordinates.
- **Accurate language detection**: exclude forks and archived repos, weight by language bytes (with optional `pet` input override to force any species).
- **Rewarding Easter Egg / Special tier** (e.g. Unicorn for starring/forking `ThanhNguyxnOrg/GitGotchi`, plus curated Legendary/Mythical unlocks) with art quality equal to or better than standard pets.
- **Verified seasonal calendar**: ~10–12 major holidays using tested lookup tables / verified algorithms, covered by Vitest unit tests across multiple years, with `seasonal: 'false'` opt-out.
- **Lightweight, Camo-safe SVG output**: horizontal run-length `<path>` encoding (`spriteRuns`), `shape-rendering="crispEdges"`, built-in `5×7` bitmap font, discrete stepped CSS `@keyframes` (`prefers-reduced-motion` + `static` option), and two layouts (`card` and `compact`).
- **Clean modern GitHub Action stack**: strict TypeScript, `esbuild` bundle to `dist/index.js`, untrack `node_modules/`, upgrade dependencies to clear vulnerabilities, prepare for `node24`, Vitest + `fast-check` tests, zero `eval()`.

### Non-Goals
- Turning GitGotchi into a hosted web app with a backend, database (Redis/Postgres), OAuth login, or GitHub App webhooks.
- Building the static Gallery/Docs website inside this refactor (that comes *after* the Action refactor finishes, reusing the same sprite/renderer modules).
- Supporting 30+ poorly drawn language species from day one; start with a sharp, cohesive core roster and add more only when sprites meet quality bar.

### Anti-Goals (failure even if it technically works)
- Mixing smooth vector shapes onto blocky pixel sprites.
- Re-introducing `eval()`, duplicated rendering logic, or committed `node_modules/`.
- Shipping unverified holiday date math without automated tests.
- Embedding external fonts, `<script>`, or `@import` in generated SVGs (GitHub's Camo proxy strips or breaks them).
- Copying assets from sources whose licenses prohibit redistribution/modification (e.g., Pixel Crawler's restricted base pack).

---

## 3. Constraints & References

- **Runtime**: GitHub Actions (`node20` today, structured cleanly for `node24` migration).
- **Output compatibility**: Must work through GitHub's Camo image proxy with no external requests, no JS, and small SVG payload (a few KB).
- **Licensing**: Repository is MIT; all inherited sprites/code must be MIT or CC0 1.0 with proper attribution in `NOTICE.md`.
- **Research report**: [docs/research/pixel-pet-sources-and-stack.md](../../research/pixel-pet-sources-and-stack.md).
- **Upstream GitHub Action**: `https://github.com/ThanhNguyxnOrg/GitGotchi` (author `RealThanhNguyxn`).

---

## 4. Approaches Considered

| Approach | Summary | Trade-offs |
| :--- | :--- | :--- |
| **A. Modular TS Action + Unified `32×32` Grid (Chosen)** | Keep zero-config GitHub Action, refactor into `src/{domain,sprites,svg,github}/`, bundle with `esbuild` to `dist/index.js`, unify all sprites & accessories on `32×32`, add `lcd-retro` theme + `card`/`compact` layouts. | Best balance of visual upgrade, maintainability, and simplicity. Slightly more sprite curation work upfront for `32×32`. |
| **B. Keep `16×16` + `32×32` Dual Grid** | Multicolor pets stay `16×16`, only `lcd-retro` uses `32×32`. | Saves sprite work short-term, but forces two coordinate systems, two accessory layouts, and keeps `16×16` detail limits. |
| **C. Full Web App Rewrite (Next.js + Redis)** | Mirror `Zee7X/gitgochi`'s hosted architecture. | Adds hosting, DB, OAuth, and ops burden — works against user's goal of a simple fork-and-use GitHub Action. |

**Selected:** **Approach A** — confirmed by user.

---

## 5. Planned Architecture & Modules

```text
GitGotchi/
├── action.yml                 # Updated inputs (layout, theme, pet override, seasonal, static)
├── GLOSSARY.md                # Pure domain terminology
├── NOTICE.md                  # MIT/CC0 attribution for inherited sprites & ideas
├── src/
│   ├── index.ts               # Action entrypoint (inputs → GitHub fetch → domain → SVG → write)
│   ├── domain/
│   │   ├── stats.ts           # XP, level, streak, evolution stage (pure, `now`-injected)
│   │   ├── mood.ts            # Priority-based mood evaluation (ghost, sleeping, hyper, nightowl, weekend, happy)
│   │   ├── species.ts         # Language → pet mapping + Easter Egg/Special unlock waterfall
│   │   └── seasonal.ts        # Verified ~10–12 holiday calendar & tests
│   ├── sprites/
│   │   ├── types.ts           # `32×32` SpriteMatrix, palette tokens, headAnchor, frame definitions
│   │   ├── standard/          # Curated multicolor language pets (32×32)
│   │   ├── special/           # Easter Egg / Legendary / Mythical pets (32×32)
│   │   ├── lcd/               # 4-shade `lcd-retro` 32×32 sprites & stitch/mood overlays (MIT: Zee7X/gitgochi)
│   │   └── accessories/       # Pixel-art seasonal & decorative overlays (32×32)
│   ├── svg/
│   │   ├── runs.ts            # Horizontal run-length encoder → minimal `<path>` elements
│   │   ├── font.ts            # Built-in `5×7` pixel bitmap font (zero external fonts)
│   │   ├── themes.ts          # Color palettes (`minimal`, `cyberpunk`, `nature`, `synthwave`, `matrix`, `ocean`, `lcd-retro`)
│   │   ├── weather.ts         # Optional discrete pixel weather layers
│   │   └── renderer.ts        # Composes `card` and `compact` (`220×40`) Camo-safe SVGs
│   ├── github/
│   │   └── client.ts          # Byte-weighted language detection (skips forks/archived), events, star/fork check
│   └── __tests__/             # Vitest + fast-check unit & property tests
├── scripts/
│   ├── generate-gallery.ts    # Generates gallery SVGs into `gallery/` using `src/svg/` directly (no eval)
│   └── image_to_sprite.py     # Updated to target `32×32` default grid
├── gallery/                   # Generated preview SVGs for README/GALLERY.md (moved out of dist/)
├── dist/
│   └── index.js               # Bundled GitHub Action artifact (esbuild)
└── docs/
    ├── research/
    └── superpowers/specs/
```

---

## 6. Key Design Decisions (User-Confirmed)

1. **Product form**: Zero-config GitHub Action only for this refactor. Static Gallery/Docs site comes afterward.
2. **Grid standard**: Unified `32×32` pixel grid for every sprite, accessory, mood stamp, and scar.
3. **Art direction**: Multi-color pixel art default + `lcd-retro` (4-shade monochrome LCD) theme option inherited from `Zee7X/gitgochi`.
4. **Roster upgrade**: Keep the existing species roster and upgrade all existing pets (including Easter Egg/Special pets) to `32×32` with improved silhouettes, outlines, and shading (using `2×` pixel base + hand-tuned/refined detail where helpful, and inheriting MIT/CC0 art where it clearly improves quality).
5. **Accessories**: Replace all smooth vector `<ellipse>/<path>` shapes with `32×32` pixel-art overlays aligned to per-species `headAnchor`.
6. **Language detection**: Exclude forks and archived repos; weight languages by byte count across recent repositories; support optional `pet` input override.
7. **Easter Eggs / Special pets**: Keep unlockable rare pets (e.g. `unicorn` for starring/forking `ThanhNguyxnOrg/GitGotchi`, plus curated milestone creatures) with redrawn/upgraded `32×32` art.
8. **Seasonal events**: Trim to ~10–12 major holidays with verified date tables/algorithms and Vitest tests; add `seasonal: 'false'` opt-out.
9. **SVG rendering**: Run-length `<path>` (`spriteRuns`), `shape-rendering="crispEdges"`, built-in `5×7` bitmap font, discrete stepped CSS `@keyframes`, `prefers-reduced-motion`, `static` option, and `card` + `compact` (`220×40`) layouts.
10. **Tech stack**: Strict TypeScript, `esbuild` bundle to `dist/index.js`, untrack `node_modules/`, fix dependency vulnerabilities, delete `eval()` from `test-local.js`, test with Vitest + `fast-check`, prepare for `node24`.

---

## 7. Left to the Builder / Next Phase

- Exact list of final 15–20 standard species & which CC0/MIT base sprites map to each (visual preview generated into `gallery/` for review before finalizing).
- Exact `headAnchor` offsets for each curated `32×32` sprite.
- Exact `dist/pet.svg` default output path (preserve `dist/pet.svg` compatibility for existing user workflows, or add `output_path` input defaulting to `dist/pet.svg`).
- Static Gallery/Docs site (separate project after this refactor completes).
