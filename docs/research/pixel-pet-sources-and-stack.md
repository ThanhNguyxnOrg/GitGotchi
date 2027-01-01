# Primary-Source Research: Pixel-Art Pet Architectures & Modern GitHub Action Stack

**Purpose:** Primary-source technical analysis for refactoring [ThanhNguyxnOrg/GitGotchi](https://github.com/ThanhNguyxnOrg/GitGotchi) (`D:\Code\Git-Gotchi`), covering sprite encodings, SVG rendering, GitHub Camo compatibility, pet state modeling, CC0 asset pack compatibility with `image_to_sprite.py`, and modern TypeScript GitHub Action tooling.

---

## 1. `Zee7X/gitgochi` (MIT License)

- **Repository:** <https://github.com/Zee7X/gitgochi>
- **License:** MIT License, Copyright (c) 2026 Zee7X ([`LICENSE`](https://github.com/Zee7X/gitgochi/blob/main/LICENSE))
- **Architecture:** Next.js 16 + React 19 + TypeScript web app with Upstash Redis persistence, a GitHub App webhook sync, an LCD handheld UI, and a pure-SVG README badge endpoint (`/api/badge/[owner]/[repo]`).

### 1.1 Sprite Format & Composition (`src/components/lcd/pixel-maps.ts`)

- **Source:** [`src/components/lcd/pixel-maps.ts`](https://github.com/Zee7X/gitgochi/blob/main/src/components/lcd/pixel-maps.ts)
- **Grid resolution:** `32×32` character matrices (`SpriteMatrix = readonly string[]`) for all pet stages, plus smaller utility bitmaps: `POOP_MAP` (`10×10`), `ICON_MAPS` (`8×8` for 8 LCD menu icons), `SPARKLE_MAP` (`3×3`), `SWEAT` (`4×5`), and `ZZZ` (`4×4`).
- **Color palette (`LCD_PALETTE`):** 4-shade monochrome Game Boy green palette:
  - `'0'`: `#0f380f` (darkest)
  - `'1'`: `#306230`
  - `'2'`: `#8bac0f`
  - `'3'`: `#9bbc0f` (LCD background)
  - `'.'`: transparent
- **Sprite roster (`PIXEL_MAPS`):** 5 `PetStage` entries, each defined as a 2-frame tuple `SpriteFrames = readonly [SpriteMatrix, SpriteMatrix]`:
  1. `EGG` (`EGG_FRAMES`)
  2. `BABY_GHOST` (`GHOST_FRAMES`)
  3. `CODE_DEMON` (`DEMON_FRAMES`)
  4. `NECROMANCER` (`NECRO_FRAMES`)
  5. `ZOMBIE_CORPSE` (`ZOMBIE_FRAMES`)
- **Frames:** Frame `0` is the default stance; frame `1` shifts the body 1 pixel lower and alters details (e.g., closed eyes on `BABY_GHOST`, cracks/flickers on `EGG`, shifted sparks on `NECROMANCER`). `SLEEPING` mood pins frame `1`.
- **Overlays & Resurrection Scars (`composeSprite`):**
  - `composeSprite(stage, frame, mood = 'HAPPY', scars = 0)` clones the `32×32` grid for the chosen stage/frame and applies stamps via `stamp(grid, x, y, rows, onlyEmpty)`:
  - **Scars (`SCARS`):** `STITCH` is a `3×5` cross-stitch pattern stamped up to 3 times (`Math.min(3, Math.max(0, Math.floor(scars)))`) using shade `'0'` on light `BABY_GHOST` and shade `'3'` on dark `CODE_DEMON` / `NECROMANCER`. Scar `y` offsets shift by `+ f` on frame `1` to track the body bob.
  - **Mood overlays:**
    - `SICK`: stamps `SWEAT` at `(2, 3)`.
    - `SLEEPING`: pins frame `1` and stamps `ZZZ` at `(24, 1)`.
    - `HUNGRY`: stamps stage-specific `OPEN_MOUTH` (`BABY_GHOST` at `(14, 21 + f)`, `CODE_DEMON` at `(13, 17 + f)`).
    - `PARTY`: stamps 12 `CONFETTI` single-pixel cells with `onlyEmpty = true` (only fills `'.'` cells so the sprite itself is never overwritten), shifting `(+1, +1)` on frame `1`.
    - `ZOMBIE_CORPSE` skips `SICK`, `SLEEPING`, and `HUNGRY` overlays.
- **Run-length encoding (`spriteRuns`):**
  - Scans each row left-to-right, skips `'.'`, and merges contiguous horizontal cells of the same shade (`row[x + w] === ch`) into `{ x, y, w, shade }` runs.
  - Reduces SVG element count dramatically compared to 1 `<rect>` per pixel while keeping exact pixel edges (`shape-rendering="crispEdges"`).

### 1.2 SVG Badge Rendering & Camo Proxy Compatibility (`src/lib/badge-svg.ts`)

- **Source:** [`src/lib/badge-svg.ts`](https://github.com/Zee7X/gitgochi/blob/main/src/lib/badge-svg.ts) and [`src/app/api/badge/[owner]/[repo]/route.ts`](https://github.com/Zee7X/gitgochi/blob/main/src/app/api/badge/[owner]/[repo]/route.ts)
- **Camo-safe constraints (explicitly documented in source):** No web fonts, no `@import`, no `<script>`, no external images—because GitHub's `camo.githubusercontent.com` image proxy strips them. Uses system `font-family="monospace" letter-spacing="1"`, XML escaping (`escapeXml`), and accessibility attributes (`role="img"`, `aria-label`, `<title>`).
- **Path-batched sprite output (`spritePaths`):** Aggregates all `spriteRuns` into **at most 4 `<path>` elements** (one `<path fill="${pal[i]}" d="M${x} ${y}h${w}v1h-${w}z"/>` per shade `0..3`), keeping each badge SVG to a few kilobytes. Similarly, 10-segment stat bars (`bar()`) batch filled and empty segments into 2 `<path>` elements.
- **Badge variants & palettes:**
  - `size: 'full'` (`360×120`, sprite scale `3`, divider, repo name, `stage / mood`, `HP`/`FUL`/`SAN` bars, resurrection count or revival instruction).
  - `size: 'small'` (`220×40`, sprite scale `1`, stage label, 10-segment `HP` bar—sized to align next to `shields.io` badges).
  - `renderStatusBadge` (`invalid`, `not_found`, `signal_lost`) uses a neutral `GREY` palette (`['#2b2b2b', '#5a5a5a', '#a8a8a8', '#c4c4c4']`).
  - Dead pets (`DEAD` / `ZOMBIE_CORPSE`) switch to `INVERTED = [...LCD_PALETTE].reverse()`, render `ZOMBIE_CORPSE`, and show `R.I.P. — PUSH CODE TO REVIVE` or `R.I.P. — FIX CI TO REVIVE`.
- **Animation:** Inline `<style>` with discrete stepped keyframes (`@keyframes b{0%,49%{transform:translateY(0)}50%,100%{transform:translateY(-3px)}} .bob{animation:b 1.2s steps(1) infinite}`), `@media(prefers-reduced-motion:reduce){.bob{animation:none}}`, opt-out via `?static=1`, and automatically disabled on dead/error badges.
- **HTTP caching (`route.ts`):** Serves `Content-Type: image/svg+xml; charset=utf-8`, SHA-1 `ETag` (`304` support), and `Cache-Control: max-age=120, s-maxage=60, stale-while-revalidate=60` for public repos (`private, no-store` + `X-Robots-Tag: noindex` for private repos).

### 1.3 Pet State Machine Summary (`src/lib/state-machine.ts`)

- **Source:** [`src/lib/state-machine.ts`](https://github.com/Zee7X/gitgochi/blob/main/src/lib/state-machine.ts), [`src/lib/types.ts`](https://github.com/Zee7X/gitgochi/blob/main/src/lib/types.ts)
- **Pure functional transitions:** `tick(state, now)`, `applyEvent(state, ev, now)`, `applyAction(state, action, now)`, and `seedFromSnapshot(snap, now)` take an explicit `now` timestamp with no side effects, making them deterministic and testable with `fast-check`.
- **Core stats (`0..100` clamped integers):** `hp`, `fullness`, `sanity`, plus `poopCount` (`0..5`).
- **Lazy decay (`tick`):** Advances in whole hours (`Math.floor((now - updatedAt) / HOUR)`): `-1` fullness per hour, and `-5` HP per UTC midnight crossed while `poopCount > 0`.
- **Stages & thresholds:**
  - `EGG`: `commitsTotal < 5` and `resurrections === 0`.
  - `CODE_DEMON`: `hp >= 80`, `sanity >= 70`, `fullness >= 50`, no `'failure'` in last 3 CI runs, and not in post-revival `isRising` cooldown. Repos with no CI runs seed at `NO_CI_HP = 70` so green CI is required to reach `CODE_DEMON`.
  - `NECROMANCER`: `resurrections > 0` and continuously `CODE_DEMON`-healthy for `7 days` (`NECROMANCER_AFTER`).
  - `ZOMBIE_CORPSE`: `hp <= 0` or (`fullness === 0` and `now - lastPushAt >= 30 days`).
  - `BABY_GHOST`: all other living states.
- **Revival ritual:** Dead pets ignore non-reviving events. Passing CI, a push, a closed issue, or a user `revive` action (gated by `canRevive`, which requires the latest CI run to be `'success'`) resurrects the pet at `50 HP / 50 Fullness / 60 Sanity`, increments `resurrections`, sets stage to `BABY_GHOST`, and enforces a `24-hour` `isRising` period plus at least one post-revival push or green CI run before `CODE_DEMON` can be earned again.

---

## 2. `7NullByte/pixel-pet` (MIT License)

- **Repository:** <https://github.com/7NullByte/pixel-pet>
- **License:** MIT License, Copyright (c) 2026 7NullByte ([`LICENSE`](https://github.com/7NullByte/pixel-pet/blob/main/LICENSE))
- **Key Files:** [`README.md`](https://github.com/7NullByte/pixel-pet/blob/main/README.md), [`action.yml`](https://github.com/7NullByte/pixel-pet/blob/main/action.yml), [`pixelpet/sprites.py`](https://github.com/7NullByte/pixel-pet/blob/main/pixelpet/sprites.py), [`pixelpet/render.py`](https://github.com/7NullByte/pixel-pet/blob/main/pixelpet/render.py), [`pixelpet/config.py`](https://github.com/7NullByte/pixel-pet/blob/main/pixelpet/config.py), [`pixelpet/game.py`](https://github.com/7NullByte/pixel-pet/blob/main/pixelpet/game.py), [`pixelpet/github.py`](https://github.com/7NullByte/pixel-pet/blob/main/pixelpet/github.py), [`pixelpet/font.py`](https://github.com/7NullByte/pixel-pet/blob/main/pixelpet/font.py), [`api/pet.py`](https://github.com/7NullByte/pixel-pet/blob/main/api/pet.py)

### 2.1 Species, Resolution & Palettes

- **Species count:** **26 built-in species** (`cat`, `dog`, `fox`, `panda`, `frog`, `blob`, `ghost`, `robot`, `rabbit`, `penguin`, `owl`, `bear`, `pig`, `koala`, `mouse`, `lion`, `unicorn`, `alien`, `hamster`, `dragon`, `duck`, `cow`, `monkey`, `bee`, `turtle`, `octopus`), plus `EGG`, `species=auto` (maps 23 GitHub repository languages in `pixelpet/github.py`), and `species=custom` (140-character drawing string matching `[.xodw]{140}`).
- **Sprite format & resolution:** Compact **`14×10` grid** (10 rows × 14 columns) using 5 characters: `.` (transparent), `#` (outline `#1f2328`), `o` (primary species/custom color), `d` (`#57606a` detail), `w` (`#ffffff` white).
- **Growth scaling:** Sprite pixel size scales by stage (`egg: 8`, `baby: 7`, `adult: 9`, `legend: 10`), centered dynamically inside a `480×180` card (`190×180` when `stats=off`), exported at `2×` CSS dimensions (`960×360` or `380×360`).
- **Color palettes & themes:**
  - Each species defines a default primary hex color (overridable via `color=<hex>`).
  - **9 card themes** (`THEMES` in `pixelpet/render.py`): `dark`, `light`, `neon`, `ocean`, `forest`, `transparent`, `sunset`, `candy`, `retro`, each specifying `(bg, fg, line)`.
  - **6 moods** (`MOODS`): `excited`, `happy`, `ok`, `bored`, `sad`, `sleep`, each with a dedicated XP bar accent color, animation duration, and transform.

### 2.2 Animations, Faces, Effects & Accessories

- **Animations:** Pure CSS `@keyframes` inside SVG `<style>` (`pixelpet/render.py`):
  - `.pet`: `move` with `steps(4)` (e.g., `0.4s` `-14px` vertical bounce for `excited`, `3.0s` `translateX(9px)` for `bored`, `3.5s` `translateY(2px)` for `sleep`).
  - `.lid`: eyelid blink overlay (`opacity` flashes at `92%–96%` of a `4s` `step-end` loop) dynamically constructed from `FACES[mood]` eye coordinates (`y == 4`).
  - `.fx`: `blink` (`1.6s step-end`) for mood indicators (`spark`, `heart`, `drop`, `...`, `z Z z`).
  - `.snow`: seasonal snowfall (`5s steps(40)`).
- **Faces (`FACES` & `assets/faces/`):**
  - 6 algorithmic mood eye/mouth overlays in `pixelpet/sprites.py`.
  - **9 custom excited face SVGs** in [`assets/faces/`](https://github.com/7NullByte/pixel-pet/tree/main/assets/faces): `bigeyes`, `classic`, `cool`, `grin`, `love`, `shock`, `stars`, `tongue`, `wink`.
- **Effects (`assets/effects/`):** 7 SVG overlays (`cloud`, `drop`, `heart`, `moon`, `pumpkin`, `snow`, `spark`) triggered by mood and UTC/local date/hour.
- **Accessories (`assets/accessories/`):** **23 standalone pixel-art SVGs** (`antenna`, `bow`, `cap`, `chef`, `cowboy`, `crown`, `eyepatch`, `flower`, `glasses`, `graduate`, `halo`, `headphones`, `medal`, `monocle`, `mustache`, `partyhat`, `santa`, `scarf`, `shades`, `tie`, `tophat`, `viking`, `wizard`), plus `auto` (`adult` → `bow`, `legend` → `crown`) and `none`.
  - Because every accessory and face SVG uses the same `14×10` pet coordinate space (e.g., `crown.svg` uses `viewBox="2 -3 10 4"`), `render.py` composes them with a single `<g transform="translate(left top) scale(size)">` wrapper—cleanly separating body geometry from wearable overlays.
- **Bitmap text (`pixelpet/font.py`):** Custom `5×7` bitmap font (`GLYPHS`) packed as hex strings and emitted as a single `<path>` via `M...h...v...h...z` rectangles, avoiding web fonts completely.

### 2.3 GitHub Action vs Hosted API Architecture

- **Hosted API (primary mode):** `api/pet.py` runs as a Python `BaseHTTPRequestHandler` (Vercel serverless function) returning `image/svg+xml; charset=utf-8` with `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'` and `Cache-Control: public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400`.
  - Supports multi-pet `vs=` battle cards and `team=` org/repo pets.
  - Uses optional Upstash Redis (`pixelpet/store.py`) to persist accumulated XP and deduplicated event IDs (`seen`), plus GraphQL contribution calendar fetching (`pixelpet/github.py`) when `GITHUB_TOKEN` is set.
  - Powers an interactive multiplayer village (`/game`, `api/game.py`).
- **GitHub Action (self-hosted mode):** [`action.yml`](https://github.com/7NullByte/pixel-pet/blob/main/action.yml) is a `composite` action running `python3 -m pixelpet.cli "$QUERY" "$PWD/$OUTPUT"` (zero third-party Python dependencies for core rendering/HTTP, using stdlib `urllib.request`, `concurrent.futures`, `http.server`), letting users commit a static `pet.svg` on a cron schedule.

---

## 3. `TheMysteriousGhost/pixel-profile` (MIT License)

- **Repository:** <https://github.com/TheMysteriousGhost/pixel-profile>
- **License:** MIT License, Copyright (c) 2026 sknoyon324234234234 ([`LICENSE`](https://github.com/TheMysteriousGhost/pixel-profile/blob/main/LICENSE))
- **Key Files:** [`README.md`](https://github.com/TheMysteriousGhost/pixel-profile/blob/main/README.md), [`action.yml`](https://github.com/TheMysteriousGhost/pixel-profile/blob/main/action.yml), [`pixel_profile.py`](https://github.com/TheMysteriousGhost/pixel-profile/blob/main/pixel_profile.py)

### 3.1 Zero-Dependency Architecture & Outputs

- **Single-file stdlib design:** [`pixel_profile.py`](https://github.com/TheMysteriousGhost/pixel-profile/blob/main/pixel_profile.py) (675 lines) uses only the Python 3.8+ standard library (`argparse`, `json`, `os`, `random`, `sys`, `xml.sax.saxutils`)—no `pip install`, no `node_modules`, no build step.
- **GitHub Action (`action.yml`):** `using: composite` step running `python3 "$PP_SCRIPT"` with CLI flags from `action.yml` inputs (`config`, `out`, `title`, `handle`, `tagline`, `stack`, `theme`, `character`) to emit 4 SVGs: `banner.svg` (`1200×340`), `status.svg` (`1200×500`), `divider.svg` (`1200×20`), and `footer.svg` (`1200×220`).

### 3.2 Sprite Format, Font & Themes

- **Sprite format (`CHARACTERS`):** **4 mascots** (`ghost`, `cat`, `slime`, `robot`) encoded as **`16×16` character grids** using semantic palette keys:
  - `O` (outline), `W` (body), `S` (shade), `B` (blush/cheeks), `E` (eye), `H` (eye highlight), `.` (transparent).
  - Eyes are isolated dynamically in `mascot()` by replacing `'E'`/`'H'` with `'W'` for the body pass, then generating `eyes_open` and `eyes_closed` (a single line across eye columns on the lowest eye row) for blinking without duplicating whole sprite frames.
  - Horizontal run-length path compression (`sprite_paths()`) groups runs into one `<path>` per color key.
- **Built-in 5×7 pixel font (`FONT`):** Covers `A–Z`, `0–9`, punctuation, and `*` (rendered as a heart), emitted as run-length `<path>` strings via `text_path()`. Includes `fit_px()` auto-scaling and overflow-aware tech stack chip wrapping (drops chips that exceed card width instead of clipping).
- **Themes (`THEMES`):** **5 complete palettes** (`dusk`, `ocean`, `forest`, `sunset`, `mono`), overriding semantic colors (`INK`, `CARD`, `CARD_LINE`, `PANEL`, `CREAM`, `PINK`, `SAKURA`, `SAKURA_DARK`, `LAVENDER`, `CYAN`, `MUTED`, `WINDOW`, `BUILDING`, `CLOUD`, `MOON_LIGHT`, `MOON_DARK`, and a 10-band `SKY` array).

### 3.3 Animation Style & Camo Compatibility

- **SMIL-only discrete pixel animations:** Uses `<animate>` and `<animateTransform>` with `calcMode="discrete"` for crisp step-aligned pixel motion:
  - Mascot 4-step vertical bob (`1.6s`) and eye blink (`4s`, `keyTimes="0;0.92;0.97"`).
  - Twinkling stars (`opacity` steps), flickering city skyline windows, drifting clouds and sakura petals, blinking cursor/status LED, `<clipPath>`-animated 24-segment pixel loading bar, shooting-star divider, and a rooftop-walking mascot in `footer.svg`.
- **Zero external dependencies in SVG:** No `<script>`, no external fonts, `shape-rendering="crispEdges"`, `role="img"`, and `aria-label`—fully self-contained inside GitHub's image proxy.

---

## 4. Cross-Repo Architectural Comparison

| Aspect | `Zee7X/gitgochi` | `7NullByte/pixel-pet` | `TheMysteriousGhost/pixel-profile` | Current `GitGotchi` (`index.js`) |
|---|---|---|---|---|
| **Sprite Grid** | `32×32` (`'0'..'3'`, `'.'`) | `14×10` (`.`, `#`, `o`, `d`, `w`) | `16×16` (`O`, `W`, `S`, `B`, `E`, `H`, `.`) | `16×16` (`' '`, `X`, `W`, `K`, `O`, `R`, `Y`, `B`, `P`, `G`, `D`, `M`) |
| **SVG Sprite Encoding** | Run-length `<path>` per shade (max 4 paths) | Per-pixel `<rect>` + overlay `<g>` SVGs | Run-length `<path>` per semantic color | Per-pixel `<rect>` (`renderPixelGrid`) |
| **Text Rendering** | System `monospace` (badge) | Custom `5×7` bitmap font `<path>` | Custom `5×7` bitmap font `<path>` | System `monospace` |
| **Animations** | CSS `@keyframes` (`steps(1)`) + `prefers-reduced-motion` | CSS `@keyframes` (`steps(4)` / `step-end`) | SMIL `<animate>` / `<animateTransform>` (`calcMode="discrete"`) | SMIL `<animateTransform>` / `<animate>` |
| **Wearables / Overlays** | Stamped scars + mood stamps (`composeSprite`) | 23 modular `<svg>` accessories + 9 faces | Dynamic eye blink layer | Inline seasonal SVG overlays |
| **Distribution** | Next.js API + Redis + GitHub App | Vercel Python API + Composite Action | Single-file Python Composite Action | Node 20 Action (`index.js` + tracked `node_modules`) |

---

## 5. CC0 1.0 Pixel Art Monster & Pet Packs for `image_to_sprite.py`

### How `image_to_sprite.py` Constraints Affect Pack Selection

Inspection of [`image_to_sprite.py`](file:///D:/Code/Git-Gotchi/image_to_sprite.py) shows:
- Reads a **single-frame** image via Pillow (`Image.open`), crops to non-background bounding box (`alpha >= 128` and not near-white `r,g,b > 230`), resizes with `Image.NEAREST` to `--size` (default `16`, i.e., `16×16`), centers it on a transparent square canvas, and classifies pixels via RGB thresholds into GitGotchi's character tokens (`K`, `X`, `G`, `W`, `R`, `O`, `Y`, `B`, `P`, `' '`).
- **Implication:** Multi-frame spritesheets must first be sliced into individual `16×16` (or `8×8` / `32×32`) frame PNGs before passing them to `image_to_sprite.py`, and packs with clean `16×16` pixel bounds and distinct outlines convert with minimal manual touch-up.

### Recommended CC0 1.0 Packs

1. **Ninja Adventure Asset Pack (Pixel-Boy & AAA)**
   - **Source & License Verification:** <https://pixel-boy.itch.io/ninja-adventure-asset-pack>
   - **License:** **CC0 1.0 Universal (Public Domain)** — free for personal and commercial use, modification, and redistribution without required attribution.
   - **Contents:** 30+ animated monsters, 9 bosses, and 50+ characters on a clean **`16×16`** pixel grid with dark outlines and high-contrast palettes—an ideal fit for `image_to_sprite.py --size 16` after slicing spritesheet frames.

2. **Kenney — Tiny Dungeon & 1-Bit Pack (Kenney.nl)**
   - **Source & License Verification:**
     - Tiny Dungeon: <https://kenney.itch.io/tiny-dungeon> (also on <https://kenney.nl>)
     - 1-Bit Pack: <https://kenney.itch.io/1-bit-pack>
     - Micro Roguelike (`8×8`): <https://kenney.itch.io/micro-roguelike>
   - **License:** **CC0 1.0 Universal (Public Domain)** across all Kenney asset packs.
   - **Contents:** *Tiny Dungeon* provides 130+ `16×16` sprites (characters, monsters, dungeon items); *1-Bit Pack* provides 1,000+ monochrome/transparent sprites that map cleanly to silhouette + primary/accent tokens (`K`/`X`/`W`), making them ideal for monochrome/LCD variants or recolorable base pets.

3. **16×16 DungeonTileset II (0x72)**
   - **Source & License Verification:** <https://0x72.itch.io/dungeontileset-ii>
   - **License:** **CC0 1.0 Universal (Public Domain)** — free to modify and redistribute commercially or in open-source projects without required attribution.
   - **Contents:** `16×16` animated fantasy/monster sprites (slimes, skeletons, demons, goblins, chests, props), available with individual frame PNGs that can be fed directly into `image_to_sprite.py` without custom sheet slicing.

> **Licensing Caution on *Pixel Crawler* (Anokolisa):** While *Pixel Crawler* (<https://anokolisa.itch.io/dungeon-prison-pixel-art-asset-pack> / Anokolisa itch.io collections) is a popular `16×16` pack with a free tier allowing commercial/non-commercial project use without attribution, Anokolisa's standard Pixel Crawler license terms prohibit redistributing or reselling raw or modified assets as standalone asset packs, and only certain separate Anokolisa packs carry an explicit CC0 1.0 license. For an **MIT-licensed open-source repository** like GitGotchi that distributes converted sprite matrices in source code, **Ninja Adventure**, **Kenney**, and **0x72 DungeonTileset II** (all explicitly **CC0 1.0 Universal**) avoid redistribution ambiguity.

---

## 6. Recommended Tech Stack Upgrades for `GitGotchi`

### 6.1 Current `GitGotchi` Pain Points (Observed)

1. **Monolithic entry file:** [`index.js`](file:///D:/Code/Git-Gotchi/index.js) is **7,678 lines** (~243 KB), mixing sprite matrices, achievement rules, GitHub API calls, SVG rendering, weather/holiday effects, and Action I/O in one file.
2. **Tracked `node_modules/`:** **541 files** under `node_modules/` are committed in Git (`.gitignore` does not exclude `node_modules/`), inflating repository size, PR diffs, and supply-chain surface area.
3. **Dependabot / `npm audit` vulnerabilities:** Running `npm audit --json` reports **4 vulnerabilities (2 high, 2 moderate)** stemming from `@actions/github@^6.0.0` → `@actions/http-client` → `undici <=6.29.0` → `@fastify/busboy <=3.2.1` (all with `fixAvailable: true`).
4. **Fragile, `eval()`-based test script:** [`package.json`](file:///D:/Code/Git-Gotchi/package.json) defines `"test": "echo \"Error: no test specified\" && exit 1"`. Meanwhile, [`test-local.js`](file:///D:/Code/Git-Gotchi/test-local.js) (1,393 lines) scrapes `index.js` with regexes, executes **`eval('(' + ... + ')')`** six times to extract `SPRITES`, `PET_COLORS`, `LEGENDARY_SPRITES`, `LEGENDARY_COLORS`, `MYTHICAL_SPRITES`, and `MYTHICAL_COLORS`, and duplicates `renderPixelGrid` / `generateSVG` instead of testing the real production code.
5. **Collision in `dist/`:** `dist/` currently stores ~140 generated demo/gallery SVGs (`dist/pet.svg`, `dist/cat.svg`, etc.) and [`.github/workflows/update-pet.yml`](file:///D:/Code/Git-Gotchi/.github/workflows/update-pet.yml) commits `dist/pet.svg`. Placing a bundled Action artifact at `dist/index.js` requires separating generated gallery assets from the Action build output.

### 6.2 Recommended Upgrade Plan

1. **TypeScript + Bundled Single-File Action (`esbuild` or `@vercel/ncc`)**
   - Author source in `src/` with `typescript` (`strict: true`, `moduleResolution: "bundler"` or `"node16"`).
   - Bundle `src/index.ts` into a single self-contained **`dist/index.js`** (using `esbuild --bundle --platform=node --target=node20` or `@vercel/ncc build`) and point `action.yml` `runs.main` to `dist/index.js`.
   - **`esbuild` vs `@vercel/ncc`:** `esbuild` is faster, actively maintained, produces minimal bundles with source maps, and integrates cleanly with Vitest/Vite toolchains; `@vercel/ncc` is the classic zero-config GitHub Actions bundler. Either completely removes the need to track `node_modules/`.
   - **Untrack `node_modules/`:** Add `node_modules/` to `.gitignore` and remove tracked modules (`git rm -r --cached node_modules`).
   - **Clean up `dist/` collision:** Move static gallery/demo SVGs out of `dist/` (e.g., to `examples/` or `gallery/`, matching `pixel-pet` and `pixel-profile`) so `dist/` is strictly the compiled GitHub Action artifact (`dist/index.js`), while keeping default output path configurability (or defaulting workflow output to `dist/pet.svg` / `assets/pet.svg` via an explicit `output` input).

2. **Fix Security Vulnerabilities & Upgrade Action Runtime**
   - Upgrade `@actions/core` and `@actions/github` (or replace `@actions/github` with a minimal `@octokit/rest` / native `fetch` GraphQL+REST client if smaller and cleaner) and run `npm audit fix` to clear the 4 `undici` / `@fastify/busboy` advisories and regenerate `package-lock.json`.
   - Update CI/workflow checkout actions (`actions/checkout@v3` → `@v4`) and plan migration from `runs.using: "node20"` in `action.yml` toward Node 24 (`node24`) before GitHub Actions deprecates Node 20.

3. **Modular Source Architecture**
   Split the 7,678-line monolith into decoupled layers:
   - `src/sprites/` — Typed sprite definitions (`16×16` / `32×32`), palettes, run-length encoder (`spriteRuns` → batched `<path>` per color), mood/seasonal/accessory overlay composition (adopting `Zee7X/gitgochi`'s batched `<path>` output and `7NullByte/pixel-pet`'s modular SVG overlays).
   - `src/svg/` — Pure SVG renderer (themes, weather, pixel-safe text or bitmap `5×7` font `<path>`, discrete SMIL/CSS animations, stats/XP bar, achievements). **Zero network or `fs` calls.**
   - `src/github/` — GitHub REST/GraphQL client, commit/streak/language aggregation, timezone & holiday resolution, graceful rate-limit fallback.
   - `src/domain/` — Pure pet rules: XP, level curves, evolution stages, mood derivation, achievement predicates, and (optionally) stat/decay/revival mechanics modeled after `Zee7X/gitgochi`'s `state-machine.ts` with explicit `now` injection.
   - `src/index.ts` — Thin `@actions/core` adapter reading inputs, invoking `src/github/`, `src/domain/`, and `src/svg/`, and writing the output SVG.

4. **Testing with Vitest + `fast-check` (and Eliminating `eval()`)**
   - Replace `test-local.js` (and remove all `eval()` calls and duplicated renderers) with **Vitest** (`vitest run`).
   - **Unit & snapshot tests:** Test `src/domain/` with deterministic timestamps (`now`), `src/sprites/` grid dimensions & run-length equivalence, and `src/svg/` output structure (valid XML, Camo-safe rules: no `<script>`, no external URLs, proper XML escaping).
   - **Property-based tests (`fast-check`):** Follow `Zee7X/gitgochi`'s [`state-machine.test.ts`](https://github.com/Zee7X/gitgochi/blob/main/src/lib/__tests__/state-machine.test.ts) pattern to assert invariants across arbitrary activity histories, time gaps, usernames (XSS/XML injection safety), and sprite compositions (e.g., stats always in `[0, 100]`, level/XP monotonicity, `spriteRuns` area equals non-transparent pixel count).
   - **Gallery generation script:** Move the SVG demo generator out of `test-local.js` into a dedicated `scripts/generate-gallery.ts` CLI that imports the real `src/svg/` renderer directly.
