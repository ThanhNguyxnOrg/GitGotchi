import { SPECIES, type SpeciesId } from '../sprites/core'

export const LANGUAGE_TO_SPECIES: Record<string, SpeciesId> = {
  JavaScript: 'byteblob',
  TypeScript: 'typepup',
  Python: 'pysnek',
  Rust: 'rustling',
  Go: 'gophling',
  PHP: 'elephant',
  Java: 'coffee',
  Swift: 'bird',
  'C++': 'robot',
  'C#': 'robot',
  C: 'gear',
  Kotlin: 'fox',
  Dart: 'hummingbird',
  R: 'owl',
  Perl: 'camel',
  Shell: 'tux',
  Dockerfile: 'whale',
  Ruby: 'gem',
  HTML: 'chameleon',
  CSS: 'chameleon',
  Lua: 'capybara',
  Julia: 'alpaca',
  Elixir: 'phoenix',
  Zig: 'salamander',
  Haskell: 'hedgehog',
  Clojure: 'octopus',
  Assembly: 'ant',
  COBOL: 'dino',
  Nim: 'lion',
}

export type SpeciesUnlockContext = {
  overridePet?: string
  topLanguage: string
  totalCommits: number
  languagesCount: number
  closedIssues: number
  isNightCoder: boolean
  isStarredOrForked: boolean
  totalStarsReceived: number
  activeReposCount: number
}

export function resolveSpecies(ctx: SpeciesUnlockContext): SpeciesId {
  // 1. Explicit user override via action input `pet`
  if (ctx.overridePet) {
    const key = ctx.overridePet.trim().toLowerCase() as SpeciesId
    if (key in SPECIES) return key
  }

  // 2. Mythical unlocks (highest priority)
  if (ctx.totalCommits >= 2000) return 'dragon'
  if (ctx.totalStarsReceived >= 50) return 'celestial'
  if (ctx.activeReposCount >= 10) return 'kitsune'

  // 3. Legendary / Easter Egg unlocks
  if (ctx.totalCommits >= 1000) return 'mecha_rex'
  if (ctx.languagesCount >= 5) return 'hydra'
  if (ctx.closedIssues >= 50) return 'cyber_golem'
  if (ctx.isStarredOrForked) return 'unicorn'
  if (ctx.isNightCoder) return 'void_spirit'

  // 4. Language-based species (default: cat)
  return LANGUAGE_TO_SPECIES[ctx.topLanguage] ?? 'cat'
}
