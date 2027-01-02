import type { Mood, SpeciesId, Stage } from '../sprites/core'

export type UnlockRule = {
  rank: number
  species: SpeciesId
  tier: 'Mythical' | 'Legendary' | 'Easter Egg'
  rule: string
}

/** Ordered waterfall matching `resolveSpecies()` in `src/domain/species.ts`. */
export const UNLOCK_RULES: UnlockRule[] = [
  { rank: 1, species: 'oblivion', tier: 'Mythical', rule: 'Hidden: 7,500+ commits (12m), 30+ day streak, AND active night coder' },
  { rank: 2, species: 'dragon', tier: 'Mythical', rule: '5,000+ commits in the last 12 months' },
  { rank: 3, species: 'aegis', tier: 'Mythical', rule: '5+ security/CVE/GHSA merged PRs or issues (last 12 months)' },
  { rank: 4, species: 'chronos', tier: 'Mythical', rule: 'Account 5+ years old AND 1,000+ commits in the last 12 months' },
  { rank: 5, species: 'void_butterfly', tier: 'Mythical', rule: 'Hidden: 60+ day streak, 8+ languages, AND active night coder' },
  { rank: 6, species: 'solar_phoenix', tier: 'Mythical', rule: '3,500+ commits (12 months) AND 60+ day active streak' },
  { rank: 7, species: 'thunderbird', tier: 'Mythical', rule: '250+ merged PRs in the last 12 months' },
  { rank: 8, species: 'leviathan', tier: 'Mythical', rule: '100+ day active streak (lost if streak breaks)' },
  { rank: 9, species: 'astral_leviathan', tier: 'Mythical', rule: '1,000+ stars across repos active in the last 12 months' },
  { rank: 10, species: 'worldroot', tier: 'Mythical', rule: '150+ merged PRs in other users repos (last 12 months)' },
  { rank: 11, species: 'celestial', tier: 'Mythical', rule: '500+ stars across repos active in the last 12 months' },
  { rank: 12, species: 'polyglot_king', tier: 'Mythical', rule: '15+ languages across repos active in the last 12 months' },
  { rank: 13, species: 'kitsune', tier: 'Mythical', rule: '30+ non-fork repos pushed in the last 12 months' },
  { rank: 14, species: 'mecha_rex', tier: 'Legendary', rule: '2,500+ commits in the last 12 months' },
  { rank: 15, species: 'sentinel_prime', tier: 'Legendary', rule: '200+ community PRs merged AND 2+ security contributions (12m)' },
  { rank: 16, species: 'valkyrie', tier: 'Legendary', rule: '100+ merged PRs in other users repos (last 12 months)' },
  { rank: 17, species: 'sentinel', tier: 'Legendary', rule: '100+ community PRs merged into your repos (last 12 months)' },
  { rank: 18, species: 'arbiter', tier: 'Legendary', rule: '100+ PRs reviewed for other users (last 12 months)' },
  { rank: 19, species: 'oracle', tier: 'Legendary', rule: '50+ OSS issues/PRs commented on (last 12 months)' },
  { rank: 20, species: 'captain', tier: 'Legendary', rule: '25+ releases published in active repos (last 12 months)' },
  { rank: 21, species: 'helios', tier: 'Legendary', rule: '50+ community PRs merged AND 100+ stars (last 12 months)' },
  { rank: 22, species: 'technidra', tier: 'Legendary', rule: '12+ languages across repos active in the last 12 months' },
  { rank: 23, species: 'hydra', tier: 'Legendary', rule: '10+ languages across repos active in the last 12 months' },
  { rank: 24, species: 'cyber_golem', tier: 'Legendary', rule: '150+ closed issues in the last 12 months' },
  { rank: 25, species: 'crystal_griffin', tier: 'Easter Egg', rule: '100+ stars across 5+ active repos (last 12 months)' },
  { rank: 26, species: 'mimic_king', tier: 'Easter Egg', rule: 'Festival commit in last 30 days AND 500+ commits (12 months)' },
  { rank: 27, species: 'mimic', tier: 'Easter Egg', rule: 'Committed on a global festival day in the last 30 days' },
  { rank: 28, species: 'nomad', tier: 'Easter Egg', rule: '60%+ of recent pushes (6+ min) occurred on weekends' },
  { rank: 29, species: 'unicorn', tier: 'Easter Egg', rule: 'Star or fork ThanhNguyxnOrg/GitGotchi' },
  { rank: 30, species: 'void_spirit', tier: 'Legendary', rule: 'Latest commit 00:00–04:59 local time with 7+ day streak' },
]

export const EVOLUTION_STAGES: Array<{ id: Stage; label: string; lv: string; xpRange: string; sampleLevel: number }> = [
  { id: 'egg', label: 'Egg', lv: 'LV 0–2', xpRange: '0 – 1,199 XP', sampleLevel: 1 },
  { id: 'baby', label: 'Baby', lv: 'LV 3–9', xpRange: '1,200 – 3,999 XP', sampleLevel: 5 },
  { id: 'teen', label: 'Teen', lv: 'LV 10–24', xpRange: '4,000 – 9,999 XP', sampleLevel: 15 },
  { id: 'adult', label: 'Adult', lv: 'LV 25+', xpRange: '10,000+ XP', sampleLevel: 30 },
]

export const MINI_BADGE_RULES: Array<{ label: string; rule: string }> = [
  { label: 'FIRST', rule: '1+ total commits' },
  { label: '100+', rule: '100+ total commits' },
  { label: '500+', rule: '500+ total commits' },
  { label: '1K+', rule: '1,000+ total commits' },
  { label: '7D', rule: '7-day active streak' },
  { label: '30D', rule: '30-day active streak' },
  { label: 'POLY', rule: '5+ languages detected' },
]

export const MOOD_PRIORITY_RULES: Array<{ priority: number; mood: Mood; name: string; desc: string }> = [
  { priority: 1, mood: 'ghost', name: 'GHOST', desc: 'Dormant after 7+ days without public activity. Lifetime level and XP are preserved. Automatically inverts LCD Retro.' },
  { priority: 2, mood: 'sleeping', name: 'SLEEPING', desc: 'No events today in your timezone, and last event was 24+ hours ago.' },
  { priority: 3, mood: 'hyper', name: 'HYPER', desc: '10 or more push events within the last 24 hours.' },
  { priority: 4, mood: 'nightowl', name: 'NIGHT OWL', desc: 'Most recent event occurred between 00:00 and 04:59 local time.' },
  { priority: 5, mood: 'chill', name: 'CHILL', desc: 'Saturday or Sunday with fewer than 3 push events in the last 24 hours.' },
  { priority: 6, mood: 'happy', name: 'HAPPY', desc: 'Default active state whenever you pushed code today.' },
]

export const SEASONAL_CATALOG: Array<{ event: string; window: string; accessory: string; weather: string }> = [
  { event: 'New Year', window: 'Dec 31 – Jan 2', accessory: 'Gold crown', weather: 'Stars' },
  { event: 'Lunar New Year (Tet)', window: 'Dynamic lunisolar 1/1 ±2 days', accessory: 'Gold crown', weather: 'Fireflies' },
  { event: "Valentine's Day", window: 'Feb 13 – Feb 15', accessory: 'Flower crown', weather: 'Stars' },
  { event: 'Pi Day', window: 'Mar 14', accessory: 'Flower crown', weather: 'Clear' },
  { event: 'Easter', window: 'Anonymous Gregorian ±1 day', accessory: 'Bunny ears', weather: 'Clear' },
  { event: 'Star Wars Day', window: 'May 4', accessory: 'Pixel shades', weather: 'Stars' },
  { event: "Programmer's Day", window: '256th day (Sep 12 / 13)', accessory: 'Pixel shades', weather: 'Fireflies' },
  { event: 'Mid-Autumn Festival', window: 'Dynamic lunisolar 8/15 ±1 day', accessory: 'Witch hat', weather: 'Stars' },
  { event: 'Halloween', window: 'Oct 25 – Oct 31', accessory: 'Witch hat', weather: 'Fireflies' },
  { event: 'Christmas', window: 'Dec 20 – Dec 26', accessory: 'Santa hat', weather: 'Snow' },
]

export const ACTION_INPUTS: Array<{ name: string; required: boolean; def: string; desc: string }> = [
  { name: 'github_token', required: true, def: '—', desc: 'GitHub token for reading activity (use secrets.GITHUB_TOKEN).' },
  { name: 'username', required: true, def: '—', desc: 'GitHub username to track.' },
  { name: 'timezone', required: false, def: 'UTC', desc: 'IANA timezone for mood & seasonal date checks.' },
  { name: 'background_theme', required: false, def: 'minimal-light', desc: 'minimal-light, minimal-dark, cyberpunk, nature, synthwave, lcd-retro, aquarium, sakura, nebula, cozy-workshop, enchanted-forest, or arcade.' },
  { name: 'layout', required: false, def: 'card', desc: 'card (360×140) or compact (220×40).' },
  { name: 'show_level', required: false, def: 'true', desc: 'Show level, XP bar, and streak stats on card layout.' },
  { name: 'seasonal', required: false, def: 'true', desc: 'Enable automatic pixel holiday accessories and weather.' },
  { name: 'static', required: false, def: 'false', desc: 'Disable discrete SVG animations.' },
  { name: 'output_path', required: false, def: 'dist/pet.svg', desc: 'Destination path for the rendered SVG.' },
]
