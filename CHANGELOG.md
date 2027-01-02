# Changelog

## [2.5.0] - 2027-01-02

### Features

- **104/104 full-color 32×32 species roster (Waves 1–14)** across 5 rarity tiers (`common`, `rare`, `epic`, `legendary`, `mythical`):
  - Wave 1–6: 54 full-color species incl. modern & popular GitHub languages (`blood`, `vue`, `svelte`, `mojo`, `gleam`, `sql`, `nix`, `gdscript`, `solidity`, `graphql`, `terraform`, `powershell`, `jupyter`, `astro`, `ocaml`, `erlang`)
  - Wave 7–10: `bookworm`, `jay`, `anvil`, `lynx`, `scala`, `peacock`, `prism`, `crystal`, `chronos`, `valkyrie`, `mimic`, `polyglot_king`, `sentinel`, `aegis`, `arbiter`, `oracle`, `captain`, `nomad` ([540a7ee](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/540a7ee), [eae8a06](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/eae8a06), [1784040](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/1784040), [9d8173d](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/9d8173d))
  - Wave 11–12: 5-tier rarity (`mythical`), C#/PostgreSQL splits (`dotnetfox`, `pgdragon`), 15 new species incl. `microgecko`, `objecpanda`, `fortron`, `groovyfrog`, `adabird`, `elmlet`, `prologic`, `vbnettle`, `crystal_griffin`, `helios`, `technidra`, `astral_leviathan`, `worldroot`, and hidden Mythical `oblivion` ([fcc7682](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/fcc7682), [f83641f](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/f83641f), [8375daa](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/8375daa))
  - Wave 13 — AI & Agent Pack (`100/100` milestone): `agent_fox`, `mcp_mantis`, `rag_jellyfish`, `vector_slime`, `gpu_phoenix`, `orchestrator_owl` ([1f13e57](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/1f13e57))
  - Wave 14 — Testing, Embedded/IoT & WebAssembly Pack (`104/104` species): `playwright_panther`, `pytest_puffin`, `sensor_bee`, `wasm_wisp` ([14b294c](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/14b294c))
- **12 themes & 10 full-card festival scenes:** added `aquarium`, `sakura`, `nebula`, `cozy-workshop`, `enchanted-forest`, and `arcade` with bespoke pixel scenery ([2ad3750](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/2ad3750)), plus full-card pixel scenes for all 10 seasonal events ([597d6bf](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/597d6bf), [b1a330d](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/b1a330d)) and dynamic ICU lunisolar calendar for Tết / Mid-Autumn ([14d6321](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/14d6321))
- **Developer Identity, Collection Book & Progression:** zero-backend `dist/state.json` persistence, DNA lineage/multi-badges, dormant-level preservation ([a5a5055](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/a5a5055)), Shiny/Awakened forms & `#/journal` Collection Book ([5e5f65c](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/5e5f65c)), Titles & Nameplates + public repo config-file detector ([31eb025](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/31eb025))
- **Moods & Accessories:** distinct full-color overlays for all 6 moods ([8230077](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/8230077)) and 4 new festival accessories (`santa`, `crown`, `bunny`, `shades` — 8 total + `none`) ([37d19e2](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/37d19e2))
- **Gallery & Docs Site:** multi-page Apple-clean routing, drafting-paper design system, OS dark-mode auto-detect, scroll-craft overview, auto-synced Markdown docs & HTML metadata ([20ac459](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/20ac459), [f9ab648](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/f9ab648), [fbc850f](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/fbc850f), [431bcf4](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/431bcf4))

### Bug Fixes and Performance

- Rolling 12-month window & rebalanced thresholds for all 30 Mythical/Legendary/Epic unlock rules ([e95724f](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/e95724f), [62870c8](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/62870c8))
- Persist `unlockedTitles`, evaluate all 30 achievements independently without shadowing, and sync 12-theme documentation ([eb575f5](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/eb575f5))
- Make Themes & Moods heading counts dynamic in the web gallery ([833a015](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/833a015))
- Separate YAML workflow settings from auto-detect preview simulator ([2cee9cc](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/2cee9cc))
- Scale 32×32 sprites by stage and anchor accessories to crown center ([56f329d](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/56f329d))
- Wire locomotion-based SVG motion and `thunderbird`/`leviathan` unlocks ([4ad6024](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/4ad6024))

### Other changes

- Upgrade `@actions/github@9.1.1` & `@actions/core@3.0.1` (`0` open Dependabot vulnerabilities) ([b1ecd7b](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/b1ecd7b))
- Auto-update floating major tag (`@v2`) on release and recommend `actions/checkout@v7` ([2c1b6c8](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/2c1b6c8), [b1424f1](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/b1424f1))
- Point all canonical URLs to `https://thanhnguyxnorg.github.io/GitGotchi/` ([33407e2](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/33407e2))
- Remove legacy `backup/v3-blob-sprites` tag and backup note ([a5a5055](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/a5a5055))
- Bump `github-actions` group (#7) ([c70016e](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/c70016e)) and `@types/node` to `26.6.12` (#8) ([3da7b6c](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/3da7b6c))

## [2.5.1] - 2027-01-02

### Features

- auto-update live GitGotchi pets for @RealThanhNguyxn & @ThanhNguyxn07 ([9bf9a0e](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/9bf9a0ebbcb9013e4ad0003cf0e7653b22014ae1))

### Bug Fixes and Performance

- remove invalid secrets expression from action.yml description ([9cbf770](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/9cbf770f85deb32266690d3db308b1ea337ab1c7))
- use cluster-aware head detection for accessories across all 104 species ([919c987](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/919c98742cd5595e3f1fda5c731f34009c6f173b))

### Other changes

- chore(action): rename Marketplace action to GitGotchi Pixel Pet ([929a3cd](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/929a3cd4855aeb3968ad039582ae5c5efd9ecbbb))
- docs(readme): add Live Studio badge and interactive SVG demo strip ([e883a8b](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/e883a8ba28f07d6c129cecff7962dff04aba82c6))
- chore(demo): set demo timezone to America/New_York (Boston) ([48d5e01](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/48d5e011d21cc47006a3ccdde2ccb6ee57b60824))
- chore(demo): update live pets for @RealThanhNguyxn & @ThanhNguyxn07 ([facd33c](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/facd33c88be9b20c2f2cfce2632225f73533b94e))
- ci: run Update Pet and floating major tag workflows as thanhnguyxnagent[bot] ([08aa25f](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/08aa25fb0b461c4bf699ac51f79f30ccd8d081ae))
- chore(demo): update live pets for @RealThanhNguyxn & @ThanhNguyxn07 ([fc3044e](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/fc3044ee005fc9cee9991d26b203993e972476ba))
- docs(readme): rewrite Quick Start into 3 clear steps with troubleshooting FAQ ([f1c68a1](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/f1c68a1938f8c6d13e6647c22ae04aa74610602a))
- chore(docs): auto-sync floating major tag (@vN) in README from package.json ([99b8f53](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/99b8f532a459a8eb5a6cff01b5dc6f0d3e186448))
- chore(demo): update live pets for @RealThanhNguyxn & @ThanhNguyxn07 ([9356490](https://github.com/ThanhNguyxnOrg/GitGotchi/commit/9356490bf11458f1d4fe3d5d0d463863cce03ffb))

