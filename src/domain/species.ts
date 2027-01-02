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
  'C#': 'dotnetfox',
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
  // Wave 5 — modern languages
  Blood: 'blood',
  Vue: 'vue',
  Svelte: 'svelte',
  Mojo: 'mojo',
  Gleam: 'gleam',
  SQL: 'sql',
  PLpgSQL: 'pgdragon',
  PostgreSQL: 'pgdragon',
  TSQL: 'sql',
  Nix: 'nix',
  GDScript: 'gdscript',
  // Wave 6 — popular GitHub languages
  Solidity: 'solidity',
  GraphQL: 'graphql',
  HCL: 'terraform',
  PowerShell: 'powershell',
  'Jupyter Notebook': 'jupyter',
  Astro: 'astro',
  OCaml: 'ocaml',
  Erlang: 'erlang',
  // Wave 7 — docs, config, build, scientific & functional
  Markdown: 'bookworm',
  MDX: 'bookworm',
  TeX: 'bookworm',
  YAML: 'jay',
  JSON: 'jay',
  TOML: 'jay',
  Makefile: 'anvil',
  CMake: 'anvil',
  Ninja: 'anvil',
  MATLAB: 'lynx',
  Octave: 'lynx',
  Scala: 'scala',
  'F#': 'scala',
  SCSS: 'peacock',
  Sass: 'peacock',
  Less: 'peacock',
  Prisma: 'prism',
  'Protocol Buffer': 'prism',
  Crystal: 'crystal',
  Odin: 'crystal',
  // Wave 11 — versatile & polyglot mascots
  Groovy: 'groovyfrog',
  Racket: 'axolotl',
  Scheme: 'axolotl',
  ReScript: 'chroma',
  PureScript: 'chroma',
  Elm: 'elmlet',
  // Wave 12 — embedded, scientific & heritage languages
  MicroPython: 'microgecko',
  'Objective-C': 'objecpanda',
  Fortran: 'fortron',
  Ada: 'adabird',
  Prolog: 'prologic',
  'Visual Basic .NET': 'vbnettle',
  VB: 'vbnettle',
  // Wave 13 — AI & Agent Pack (100/100 milestone)
  CUDA: 'gpu_phoenix',
  Triton: 'gpu_phoenix',
  MCP: 'mcp_mantis',
  // Wave 14 — Testing, Embedded/IoT & WebAssembly Pack
  WebAssembly: 'wasm_wisp',
  WAT: 'wasm_wisp',
  WASI: 'wasm_wisp',
}

export type SpeciesUnlockContext = {
  topLanguage: string
  totalCommits: number
  mergedPrs?: number
  externalMergedPrs?: number
  maintainedMergedPrs?: number
  securityContributions?: number
  reviewedPrs?: number
  ossComments?: number
  releasesCount?: number
  isWeekendBuilder?: boolean
  streak?: number
  accountAgeYears?: number
  committedOnFestival?: boolean
  languagesCount: number
  closedIssues: number
  isNightCoder: boolean
  isStarredOrForked: boolean
  totalStarsReceived: number
  activeReposCount: number
}

export function resolveSpecies(ctx: SpeciesUnlockContext): SpeciesId {
  // 1. Mythical unlocks (highest priority — rolling 12-month prestigious milestones)
  if (ctx.totalCommits >= 7500 && (ctx.streak ?? 0) >= 30 && ctx.isNightCoder) return 'oblivion'
  if (ctx.totalCommits >= 5000) return 'dragon'
  if ((ctx.securityContributions ?? 0) >= 5) return 'aegis'
  if ((ctx.accountAgeYears ?? 0) >= 5 && ctx.totalCommits >= 1000) return 'chronos'
  if ((ctx.streak ?? 0) >= 60 && ctx.languagesCount >= 8 && ctx.isNightCoder) return 'void_butterfly'
  if (ctx.totalCommits >= 3500 && (ctx.streak ?? 0) >= 60) return 'solar_phoenix'
  if ((ctx.mergedPrs ?? 0) >= 250) return 'thunderbird'
  // Active consecutive streak — resets to language pet if streak breaks
  if ((ctx.streak ?? 0) >= 100) return 'leviathan'
  if (ctx.totalStarsReceived >= 1000) return 'astral_leviathan'
  if ((ctx.externalMergedPrs ?? 0) >= 150) return 'worldroot'
  if (ctx.totalStarsReceived >= 500) return 'celestial'
  if (ctx.languagesCount >= 15) return 'polyglot_king'
  if (ctx.activeReposCount >= 30) return 'kitsune'

  // 2. Legendary / Epic / Easter Egg unlocks
  if (ctx.totalCommits >= 2500) return 'mecha_rex'
  if ((ctx.maintainedMergedPrs ?? 0) >= 200 && (ctx.securityContributions ?? 0) >= 2) return 'sentinel_prime'
  if ((ctx.externalMergedPrs ?? 0) >= 100) return 'valkyrie'
  if ((ctx.maintainedMergedPrs ?? 0) >= 100) return 'sentinel'
  if ((ctx.reviewedPrs ?? 0) >= 100) return 'arbiter'
  if ((ctx.ossComments ?? 0) >= 50) return 'oracle'
  if ((ctx.releasesCount ?? 0) >= 25) return 'captain'
  if ((ctx.maintainedMergedPrs ?? 0) >= 50 && ctx.totalStarsReceived >= 100) return 'helios'
  if (ctx.languagesCount >= 12) return 'technidra'
  if (ctx.languagesCount >= 10) return 'hydra'
  if (ctx.closedIssues >= 150) return 'cyber_golem'
  if (ctx.totalStarsReceived >= 100 && ctx.activeReposCount >= 5) return 'crystal_griffin'
  if (ctx.committedOnFestival && ctx.totalCommits >= 500) return 'mimic_king'
  if (ctx.committedOnFestival) return 'mimic'
  if (ctx.isWeekendBuilder) return 'nomad'
  if (ctx.isStarredOrForked) return 'unicorn'
  // Must be actively committing at night on a 7+ day streak (not a one-off late push)
  if (ctx.isNightCoder && (ctx.streak ?? 0) >= 7) return 'void_spirit'

  // 3. Language-based species (default: cat)
  return LANGUAGE_TO_SPECIES[ctx.topLanguage] ?? 'cat'
}
