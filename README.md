# 👾 GitGotchi

[![GitHub Action](https://img.shields.io/badge/GitHub-Action-blue?logo=github&style=for-the-badge)](https://github.com/features/actions)
[![Live Studio](https://img.shields.io/badge/Live_Studio-Web_App-1F5EFF?logo=githubpages&logoColor=white&style=for-the-badge)](https://thanhnguyxnorg.github.io/GitGotchi/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/github/v/release/ThanhNguyxnOrg/GitGotchi?style=for-the-badge&color=green)](https://github.com/ThanhNguyxnOrg/GitGotchi/releases/latest)

> **A zero-config GitHub Action that renders a living `32×32` pixel-art virtual pet SVG for your GitHub Profile README.**

<div align="center">
  <img src="docs/social-preview.png" alt="GitGotchi" width="640" />
  <br /><br />
  <a href="https://thanhnguyxnorg.github.io/GitGotchi/"><strong>Live Studio &amp; Docs</strong></a> ·
  <a href="GALLERY.md"><strong>104-Species Gallery</strong></a> ·
  <a href="docs/GUIDE.md"><strong>Reference Guide</strong></a>
</div>

---

## 🎮 Live Demo

<div align="center">
  <table>
    <tr>
      <td align="center">
        <a href="https://github.com/RealThanhNguyxn"><img alt="RealThanhNguyxn Live GitGotchi" src="dist/demo/real/pet.svg" width="360" /></a>
        <br /><sub><strong>@RealThanhNguyxn</strong> · live auto-updated daily</sub>
      </td>
      <td align="center">
        <a href="https://github.com/ThanhNguyxn07"><img alt="ThanhNguyxn07 Live GitGotchi" src="dist/demo/07/pet.svg" width="360" /></a>
        <br /><sub><strong>@ThanhNguyxn07</strong> · live auto-updated daily</sub>
      </td>
    </tr>
  </table>
  <br />
  <img alt="Compact Cyberpunk" src="gallery/compact_cyberpunk.svg" />
  &nbsp;
  <img alt="Compact LCD Retro" src="gallery/compact_lcd-retro.svg" />
  &nbsp;
  <img alt="Compact Sakura" src="gallery/compact_sakura.svg" />
  <br /><br />
  <sub><a href="https://thanhnguyxnorg.github.io/GitGotchi/"><strong>Try all 104 species &amp; 12 themes in Live Studio →</strong></a></sub>
</div>

---

## ✨ What's New in v2.5.0

- **104 distinct full-color `32×32` pixel pets**: language mascots across 5 rarity tiers (`common`, `rare`, `epic`, `legendary`, `mythical`) including AI/Agent (`agent_fox`, `mcp_mantis`, `rag_jellyfish`, `vector_slime`, `gpu_phoenix`, `orchestrator_owl`) and Testing/IoT/Wasm (`playwright_panther`, `pytest_puffin`, `sensor_bee`, `wasm_wisp`), plus 30 Mythical/Legendary/Epic/Easter Egg unlocks.
- **100% auto-detected (rolling 12-month window)**: no manual `pet:` override — GitGotchi reads up to 15 non-fork, non-archived repos, byte-weighted languages, commits, PRs, reviews, issues, stars, releases, and streak automatically. All 30 achievements are tracked independently without shadowing.
- **Developer DNA, Titles & Collection Book**: persists `dist/state.json` (zero backend) with real `bestStreak`, `peakLevel`, `lifetimeXp`, `unlockedTitles[]`, `detectedStack[]`, `unlockedSpecies[]`, and milestone memories. Includes **Shiny** & **Awakened** forms, **Titles & Nameplates**, and a `#/journal` Collection Book.
- **Lightweight Camo-safe SVGs**: horizontal run-length `<path>` encoding, built-in `5×7` bitmap font (zero external fonts, zero `<script>`), and stepped CSS/SMIL animations (`static: 'true'` supported). Entering `Ghost` / dormant mood **preserves** lifetime XP, level, and stage.
- **12 public themes & 10 full-card festivals**: `minimal-light`, `minimal-dark`, `cyberpunk`, `nature`, `synthwave`, `lcd-retro` (auto-inverts when Ghost), `aquarium`, `sakura`, `nebula`, `cozy-workshop`, `enchanted-forest`, and `arcade`, plus dynamic ICU lunisolar dates for Tết & Mid-Autumn (zero hardcoded year tables).
- **Two layouts**: `card` (`360×140`) for hero profile sections and `compact` (`220×40`) to sit cleanly next to `shields.io` badges.
- **Modular TypeScript**: clean `src/{domain,sprites,svg,github}/` architecture bundled via `esbuild` into `dist/index.js` — no `node_modules/` committed to git.

---

## 🚀 Quick Start

> **No fork required — takes ~60 seconds.** Just add one workflow file to your profile repo (`username/username`). GitGotchi commits `dist/pet.svg` + `dist/state.json` directly into **your** repo — then embed it with a simple relative link.
>
> *(Starring or forking `ThanhNguyxnOrg/GitGotchi` is completely optional and only unlocks the `unicorn` Easter Egg.)*

### Step 1 — Create `.github/workflows/gitgotchi.yml`

In your GitHub profile repo (`username/username`), click **Add file → Create new file**, name it `.github/workflows/gitgotchi.yml`, and paste:

```yaml
name: GitGotchi

on:
  schedule:
    - cron: '0 0 * * *' # Runs daily at 00:00 UTC
  workflow_dispatch:    # Lets you trigger it manually

jobs:
  update-pet:
    permissions:
      contents: write   # Needed to commit dist/pet.svg back to your repo
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - name: Generate GitGotchi
        uses: ThanhNguyxnOrg/GitGotchi@v2 # Always gets latest v2.x updates
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          username: ${{ github.repository_owner }} # Or replace with any GitHub username
          timezone: 'UTC'                          # e.g. 'Asia/Ho_Chi_Minh', 'America/New_York'
          background_theme: 'minimal-dark'         # See 12 themes below
          layout: 'card'                           # 'card' (360x140) or 'compact' (220x40)

      - name: Commit & Push
        run: |
          git config --global user.name 'github-actions[bot]'
          git config --global user.email 'github-actions[bot]@users.noreply.github.com'
          git add dist/pet.svg dist/state.json
          git commit -m "Update GitGotchi" || exit 0
          git push
```

### Step 2 — Run it once right away

1. Open your profile repo's **Actions** tab.
2. Click **GitGotchi** in the left sidebar → **Run workflow** → **Run workflow**.
3. Wait ~15 seconds — `dist/pet.svg` and `dist/state.json` will appear in your repo.

### Step 3 — Embed your pet in `README.md`

```markdown
![GitGotchi](dist/pet.svg)
```

<details>
<summary><strong>Auto-switch Light / Dark mode on GitHub</strong></summary>

Run the `Generate GitGotchi` step twice with different `background_theme` and `output_path` (`dist/pet-light.svg` and `dist/pet-dark.svg`), commit both, and paste:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="dist/pet-dark.svg" />
  <img alt="GitGotchi" src="dist/pet-light.svg" />
</picture>
```

</details>

<details>
<summary><strong>Quick Troubleshooting</strong></summary>

- **`dist/pet.svg` didn't appear?** Check the **Actions** tab — make sure you ran the workflow manually once (Step 2).
- **`403 Permission denied` on `git push`?** Go to **Settings → Actions → General → Workflow permissions** and select **Read and write permissions**.
- **Using inside an Organization repo?** Replace `username: ${{ github.repository_owner }}` with your personal GitHub username (e.g. `username: 'RealThanhNguyxn'`).
- **Always commit `dist/state.json` too:** it keeps your real `bestStreak`, unlocked titles, and Collection Book history without any backend.

</details>

---

## ⚙️ Inputs

| Input | Description | Required | Default |
| :--- | :--- | :---: | :---: |
| `github_token` | GitHub Token (`${{ secrets.GITHUB_TOKEN }}`). | ✅ | — |
| `username` | GitHub username to track. | ✅ | — |
| `timezone` | IANA timezone for mood & holiday detection (e.g. `Asia/Ho_Chi_Minh`). | ❌ | `UTC` |
| `background_theme` | `minimal-light`, `minimal-dark`, `cyberpunk`, `nature`, `synthwave`, `lcd-retro`, `aquarium`, `sakura`, `nebula`, `cozy-workshop`, `enchanted-forest`, `arcade` (alias: `minimal`). | ❌ | `minimal-light` |
| `layout` | `card` (`360×140`) or `compact` (`220×40`). | ❌ | `card` |
| `show_level` | Show level, XP bar, and streak stats on `card` layout. | ❌ | `true` |
| `seasonal` | Enable automatic seasonal pixel accessories & weather. | ❌ | `true` |
| `static` | Disable SVG animations. | ❌ | `false` |
| `output_path` | Output path for the generated SVG. | ❌ | `dist/pet.svg` |

> [!NOTE]
> **`${{ secrets.GITHUB_TOKEN }}`** is a temporary token automatically provided by GitHub Actions. It is safe to reference in workflow YAML and never exposes personal secrets.

---

## 🦁 Pet Roster, Themes & Moods

👉 **[View the full 104-Species Gallery](GALLERY.md)** · **[Complete Rules & Unlock Guide](docs/GUIDE.md)** · **[Interactive Web Studio](https://thanhnguyxnorg.github.io/GitGotchi/)**

---

## 🛠️ Development

```bash
npm ci
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run build       # esbuild -> dist/index.js
npm run gallery     # regenerate gallery/*.svg previews
npm run docs:sync   # auto-sync GALLERY.md, docs/GUIDE.md, site/index.html & README.md
```

---

## 📜 Credits & License

MIT License — see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).

<p align="center">
  Made with ❤️ by <a href="https://github.com/RealThanhNguyxn">RealThanhNguyxn</a>
</p>
