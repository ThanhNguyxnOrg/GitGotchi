# Glossary

Canonical domain terms for GitGotchi.

## Pet
The virtual creature rendered for a GitHub user based on their public coding activity.

## Species
The `32×32` pixel creature auto-detected for a Pet from the user's top byte-weighted programming language or a higher-priority unlock rule. There is no manual species override in the Action.

## Rarity
The five-tier classification of Species: `common`, `rare`, `epic`, `legendary`, and `mythical`.

## Special Pet (Easter Egg / Legendary / Mythical)
A non-common Species unlocked by a rolling 12-month milestone or action (for example, starring/forking the repo, sustained streak, OSS PRs, security contributions, or commits). All 30 rules are evaluated independently and recorded in `dist/state.json`.

## Mood
The Pet's current emotional/activity state evaluated in priority order (`ghost`, `sleeping`, `hyper`, `nightowl`, `chill`, `happy`). Entering `ghost` after 7+ idle days never resets lifetime level, XP, or evolution stage.

## Evolution Stage
The growth tier determined by lifetime XP and level: `egg` (LV 0–2), `baby` (LV 3–9), `teen` (LV 10–24), and `adult` (LV 25+).

## Form
The visual tier rendered on top of a Species: `normal`, `shiny`, or `awakened`.

## Title & Nameplate
An unlockable subtitle earned from milestones and persisted in `unlockedTitles[]`, displayed beneath the Pet name on the card badge.

## Config Detector
A lightweight root-directory check across up to 5 recently active own repositories that records stack badges (`AI-AGENT`, `MCP`, `DEVOPS`, `FLUTTER`, `EMBEDDED`, `TESTED`, `SECURE`) without guessing private tooling.

## State Persistence (`dist/state.json`)
A zero-backend JSON file committed alongside `dist/pet.svg` that preserves `bestStreak`, `peakLevel`, `lifetimeXp`, `activeLineage`, `activeTitle`, `unlockedTitles[]`, `detectedStack[]`, `unlockedSpecies[]`, `activeAchievements[]`, and milestone memories.

## Accessory
A seasonal or decorative pixel-art overlay aligned to the Pet's head crown anchor (`winter`, `spring`, `summer`, `autumn`, `santa`, `crown`, `bunny`, `shades`, or `none`).

## Festival Scene
A calendar-based holiday window (10 events, including dynamic ICU lunisolar dates for Tết and Mid-Autumn) that activates a full-card sky/ground/border scene, matching accessory, and weather effect.

## Theme
The visual palette and background scenery applied around the Pet across 12 public themes (`minimal-light`, `minimal-dark`, `cyberpunk`, `nature`, `synthwave`, `lcd-retro`, `aquarium`, `sakura`, `nebula`, `cozy-workshop`, `enchanted-forest`, `arcade`).

## Layout
The output SVG geometry: `card` (`360×140`) for hero profile sections or `compact` (`220×40`) for sitting alongside `shields.io` badges.
