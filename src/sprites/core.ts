import { LCD, type Rarity, type Theme } from '../svg/tokens'
import { applyCustomMoodOverlay, CUSTOM_SPRITES_32 } from './custom-32'
import { FULL_COLOR_SPRITES_32 } from './wave1-exact'
import { WAVE2_SPRITES_32 } from './wave2-exact'
import { WAVE3A_SPRITES_32 } from './wave3a-exact'
import { WAVE3B_SPRITES_32 } from './wave3b-exact'
import { WAVE4_SPRITES_32 } from './wave4-exact'
import { WAVE5_SPRITES_32 } from './wave5-exact'
import { WAVE6_SPRITES_32 } from './wave6-exact'
import { WAVE7_SPRITES_32 } from './wave7-exact'
import { WAVE8_SPRITES_32 } from './wave8-exact'
import { WAVE9_SPRITES_32 } from './wave9-exact'
import { WAVE10_SPRITES_32 } from './wave10-exact'
import { WAVE11_SPRITES_32 } from './wave11-exact'
import { WAVE12_SPRITES_32 } from './wave12-exact'
import { WAVE13_SPRITES_32 } from './wave13-exact'
import { WAVE14_SPRITES_32 } from './wave14-exact'

export type Mood = 'happy' | 'hyper' | 'sleeping' | 'nightowl' | 'chill' | 'ghost'
export type Stage = 'egg' | 'baby' | 'teen' | 'adult'
export type Accessory = 'none' | 'winter' | 'spring' | 'summer' | 'autumn' | 'santa' | 'crown' | 'bunny' | 'shades'
export type Weather = 'none' | 'rain' | 'snow' | 'fireflies' | 'stars'

export type SpeciesId =
  | 'byteblob'
  | 'typepup'
  | 'pysnek'
  | 'rustling'
  | 'gophling'
  | 'cat'
  | 'fox'
  | 'owl'
  | 'bird'
  | 'robot'
  | 'whale'
  | 'gem'
  | 'tux'
  | 'elephant'
  | 'coffee'
  | 'chameleon'
  | 'hummingbird'
  | 'gear'
  | 'camel'
  | 'capybara'
  | 'alpaca'
  | 'phoenix'
  | 'salamander'
  | 'hedgehog'
  | 'octopus'
  | 'ant'
  | 'dino'
  | 'lion'
  // Wave 5 — modern languages
  | 'blood'
  | 'vue'
  | 'svelte'
  | 'mojo'
  | 'gleam'
  | 'sql'
  | 'nix'
  | 'gdscript'
  // Wave 6 — popular GitHub languages
  | 'solidity'
  | 'graphql'
  | 'terraform'
  | 'powershell'
  | 'jupyter'
  | 'astro'
  | 'ocaml'
  | 'erlang'
  | 'bookworm'
  | 'jay'
  | 'anvil'
  | 'lynx'
  | 'scala'
  | 'peacock'
  | 'prism'
  | 'crystal'
  // Special / Easter Egg / Legendary / Mythical
  | 'unicorn'
  | 'dragon'
  | 'hydra'
  | 'mecha_rex'
  | 'void_spirit'
  | 'cyber_golem'
  | 'thunderbird'
  | 'kitsune'
  | 'leviathan'
  | 'celestial'
  | 'chronos'
  | 'valkyrie'
  | 'mimic'
  | 'polyglot_king'
  | 'sentinel'
  | 'aegis'
  | 'arbiter'
  | 'oracle'
  | 'captain'
  | 'nomad'
  | 'axolotl'
  | 'chroma'
  | 'sentinel_prime'
  | 'void_butterfly'
  | 'solar_phoenix'
  | 'mimic_king'
  | 'microgecko'
  | 'objecpanda'
  | 'fortron'
  | 'groovyfrog'
  | 'adabird'
  | 'elmlet'
  | 'prologic'
  | 'vbnettle'
  | 'dotnetfox'
  | 'pgdragon'
  | 'crystal_griffin'
  | 'helios'
  | 'technidra'
  | 'astral_leviathan'
  | 'worldroot'
  | 'oblivion'
  | 'agent_fox'
  | 'mcp_mantis'
  | 'rag_jellyfish'
  | 'vector_slime'
  | 'gpu_phoenix'
  | 'orchestrator_owl'
  | 'playwright_panther'
  | 'pytest_puffin'
  | 'sensor_bee'
  | 'wasm_wisp'

export type Feature =
  | 'cat'
  | 'antenna'
  | 'round'
  | 'floppy'
  | 'claws'
  | 'stripes'
  | 'horn'
  | 'mane'
  | 'horns'
  | 'wings'
  | 'tail'
  | 'crown'
  | 'halo'

export type PaletteMap = Record<string, string>

export type Species = {
  id: SpeciesId
  name: string
  lang: string
  rarity: Rarity
  pal: PaletteMap
  features: Feature[]
}

export const MOODS: { id: Mood; label: string; rule: string }[] = [
  { id: 'happy', label: 'HAPPY', rule: 'Commits in the last 24h' },
  { id: 'hyper', label: 'HYPER', rule: '10+ commits today' },
  { id: 'sleeping', label: 'SLEEPING', rule: 'No commits 2-6 days' },
  { id: 'nightowl', label: 'NIGHT OWL', rule: 'Most commits 00:00-04:59' },
  { id: 'chill', label: 'CHILL', rule: 'Weekend, light activity' },
  { id: 'ghost', label: 'GHOST', rule: 'No commits 7+ days' },
]

const base = { e: '#1B1530', w: '#FFFFFF', c: '#FF8FA3', g: '#FFC83D' }

export const SPECIES: Record<SpeciesId, Species> = {
  byteblob: {
    id: 'byteblob',
    name: 'BYTEBLOB',
    lang: 'JavaScript',
    rarity: 'common',
    features: ['antenna'],
    pal: { ...base, o: '#5C4A00', d: '#E0B800', b: '#F7DF1E', l: '#FFF3A3', a: '#FF5C8A', A: '#5C4A00' },
  },
  typepup: {
    id: 'typepup',
    name: 'TYPEPUP',
    lang: 'TypeScript',
    rarity: 'common',
    features: ['floppy'],
    pal: { ...base, o: '#0E2A52', d: '#24599E', b: '#3178C6', l: '#8FC0F5', a: '#1C4680', A: '#0E2A52' },
  },
  pysnek: {
    id: 'pysnek',
    name: 'PYSNEK',
    lang: 'Python',
    rarity: 'common',
    features: ['stripes', 'round'],
    pal: { ...base, o: '#1A3350', d: '#2C5E8F', b: '#3776AB', l: '#9CC6EC', a: '#FFD43B', A: '#1A3350' },
  },
  rustling: {
    id: 'rustling',
    name: 'RUSTLING',
    lang: 'Rust',
    rarity: 'common',
    features: ['claws'],
    pal: { ...base, o: '#5A1A0C', d: '#B2361E', b: '#E0522F', l: '#FFB38F', a: '#FFD8C2', A: '#5A1A0C' },
  },
  gophling: {
    id: 'gophling',
    name: 'GOPHLING',
    lang: 'Go',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#0B4556', d: '#0090B5', b: '#00ADD8', l: '#9EE7F7', a: '#FFB5C8', A: '#0B4556' },
  },
  cat: {
    id: 'cat',
    name: 'CAT',
    lang: 'Default',
    rarity: 'common',
    features: ['cat', 'stripes'],
    pal: { ...base, o: '#5C3A16', d: '#D19A66', b: '#E5C07B', l: '#FFF0C2', a: '#C47D3E', A: '#5C3A16' },
  },
  fox: {
    id: 'fox',
    name: 'FOX',
    lang: 'Kotlin',
    rarity: 'common',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#5C220F', d: '#D65A31', b: '#FF7F50', l: '#FFD6C4', a: '#FFF3E8', A: '#5C220F' },
  },
  owl: {
    id: 'owl',
    name: 'OWL',
    lang: 'R',
    rarity: 'common',
    features: ['round', 'wings'],
    pal: { ...base, o: '#36124D', d: '#6E2594', b: '#9C27B0', l: '#E1BEE7', a: '#CE93D8', A: '#36124D' },
  },
  bird: {
    id: 'bird',
    name: 'SWIFTIE',
    lang: 'Swift',
    rarity: 'common',
    features: ['wings'],
    pal: { ...base, o: '#5C280F', d: '#C45E2C', b: '#F05138', l: '#FFC1B3', a: '#FF9E7D', A: '#5C280F' },
  },
  robot: {
    id: 'robot',
    name: 'BOT',
    lang: 'C++',
    rarity: 'common',
    features: ['antenna'],
    pal: { ...base, o: '#2C3440', d: '#788496', b: '#ABB2BF', l: '#E5EAF0', a: '#61AFEF', A: '#2C3440' },
  },
  whale: {
    id: 'whale',
    name: 'WHALE',
    lang: 'Dockerfile',
    rarity: 'common',
    features: ['round', 'tail'],
    pal: { ...base, o: '#0B3556', d: '#1C78C0', b: '#2496ED', l: '#B0DCFA', a: '#E8F6FF', A: '#0B3556' },
  },
  gem: {
    id: 'gem',
    name: 'RUBY',
    lang: 'Ruby',
    rarity: 'common',
    features: ['horns'],
    pal: { ...base, o: '#540B0E', d: '#9B2226', b: '#E06C75', l: '#FFCCD5', a: '#FF4D6D', A: '#540B0E' },
  },
  tux: {
    id: 'tux',
    name: 'TUX',
    lang: 'Shell',
    rarity: 'common',
    features: ['wings'],
    pal: { ...base, o: '#14171C', d: '#2D333B', b: '#444C56', l: '#FFFFFF', a: '#FFB300', A: '#14171C' },
  },
  elephant: {
    id: 'elephant',
    name: 'ELEPHANT',
    lang: 'PHP',
    rarity: 'common',
    features: ['floppy', 'round'],
    pal: { ...base, o: '#262B4E', d: '#4F5B93', b: '#777BB4', l: '#C5C8E8', a: '#9DA2D6', A: '#262B4E' },
  },
  coffee: {
    id: 'coffee',
    name: 'BEAN',
    lang: 'Java',
    rarity: 'common',
    features: ['antenna'],
    pal: { ...base, o: '#3D1E0A', d: '#6E3814', b: '#8B4513', l: '#D7A87E', a: '#5382A1', A: '#3D1E0A' },
  },
  chameleon: {
    id: 'chameleon',
    name: 'CHAMELEON',
    lang: 'HTML / CSS',
    rarity: 'common',
    features: ['tail', 'stripes'],
    pal: { ...base, o: '#24421A', d: '#5B9A47', b: '#98C379', l: '#E1F2D3', a: '#E06C75', A: '#24421A' },
  },
  hummingbird: {
    id: 'hummingbird',
    name: 'HUMMER',
    lang: 'Dart',
    rarity: 'rare',
    features: ['wings'],
    pal: { ...base, o: '#004D5A', d: '#008BA3', b: '#00BCD4', l: '#B2EBF2', a: '#4DD0E1', A: '#004D5A' },
  },
  gear: {
    id: 'gear',
    name: 'GEARBOT',
    lang: 'C',
    rarity: 'common',
    features: ['antenna', 'claws'],
    pal: { ...base, o: '#263238', d: '#546E7A', b: '#78909C', l: '#CFD8DC', a: '#90A4AE', A: '#263238' },
  },
  camel: {
    id: 'camel',
    name: 'CAMEL',
    lang: 'Perl',
    rarity: 'rare',
    features: ['round', 'tail'],
    pal: { ...base, o: '#4A250A', d: '#A0522D', b: '#D2691E', l: '#F5CBA7', a: '#E59866', A: '#4A250A' },
  },
  capybara: {
    id: 'capybara',
    name: 'CAPY',
    lang: 'Lua',
    rarity: 'rare',
    features: ['round'],
    pal: { ...base, o: '#3E3122', d: '#6E5A43', b: '#8B7355', l: '#D9C6AE', a: '#A68A64', A: '#3E3122' },
  },
  alpaca: {
    id: 'alpaca',
    name: 'ALPACA',
    lang: 'Julia',
    rarity: 'rare',
    features: ['floppy', 'mane'],
    pal: { ...base, o: '#5A4A66', d: '#D6D0B8', b: '#F5F5DC', l: '#FFFFFF', a: '#9558B2', A: '#389826' },
  },
  phoenix: {
    id: 'phoenix',
    name: 'PHOENIX',
    lang: 'Elixir',
    rarity: 'rare',
    features: ['wings', 'crown'],
    pal: { ...base, o: '#5C1600', d: '#D84315', b: '#FF5722', l: '#FFE082', a: '#FFC107', A: '#5C1600' },
  },
  salamander: {
    id: 'salamander',
    name: 'SALAMANDER',
    lang: 'Zig',
    rarity: 'rare',
    features: ['tail', 'stripes'],
    pal: { ...base, o: '#5C3A00', d: '#CC8400', b: '#F7A41D', l: '#FFE6A8', a: '#FFF3D1', A: '#5C3A00' },
  },
  hedgehog: {
    id: 'hedgehog',
    name: 'HEDGEHOG',
    lang: 'Haskell',
    rarity: 'rare',
    features: ['stripes', 'round'],
    pal: { ...base, o: '#2A2340', d: '#453A66', b: '#5E5086', l: '#D1C8E6', a: '#8F4E8B', A: '#2A2340' },
  },
  octopus: {
    id: 'octopus',
    name: 'OCTOPUS',
    lang: 'Clojure',
    rarity: 'rare',
    features: ['round', 'claws'],
    pal: { ...base, o: '#1D3566', d: '#3D62B0', b: '#5881D8', l: '#BDD0F5', a: '#91DC47', A: '#1D3566' },
  },
  ant: {
    id: 'ant',
    name: 'ANT',
    lang: 'Assembly',
    rarity: 'rare',
    features: ['antenna', 'claws'],
    pal: { ...base, o: '#1A1A1A', d: '#333333', b: '#4D4D4D', l: '#B0B0B0', a: '#757575', A: '#1A1A1A' },
  },
  dino: {
    id: 'dino',
    name: 'DINO',
    lang: 'COBOL',
    rarity: 'rare',
    features: ['horns', 'tail'],
    pal: { ...base, o: '#1E2F42', d: '#364F6B', b: '#4B6C8C', l: '#B8CCE0', a: '#7FA3C4', A: '#1E2F42' },
  },
  lion: {
    id: 'lion',
    name: 'LION',
    lang: 'Nim',
    rarity: 'rare',
    features: ['cat', 'mane'],
    pal: { ...base, o: '#5C4600', d: '#D4B400', b: '#FFE953', l: '#FFF9C4', a: '#F59E0B', A: '#5C4600' },
  },
  // --- Wave 5: Modern Languages ---
  blood: {
    id: 'blood',
    name: 'BLOODBAT',
    lang: 'Blood',
    rarity: 'rare',
    features: ['wings'],
    pal: { ...base, o: '#3D070F', d: '#8B0F1A', b: '#C81E1E', l: '#FF6B6B', a: '#FF9E9E', A: '#3D070F' },
  },
  vue: {
    id: 'vue',
    name: 'VUEFROG',
    lang: 'Vue',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#1A3B2D', d: '#2E8B63', b: '#42B883', l: '#A3F0CA', a: '#35495E', A: '#1A3B2D' },
  },
  svelte: {
    id: 'svelte',
    name: 'SVELTEFOX',
    lang: 'Svelte',
    rarity: 'common',
    features: ['wings'],
    pal: { ...base, o: '#5A1400', d: '#C42F00', b: '#FF3E00', l: '#FFB07A', a: '#FF8A3D', A: '#5A1400' },
  },
  mojo: {
    id: 'mojo',
    name: 'MOJODRAKE',
    lang: 'Mojo',
    rarity: 'rare',
    features: ['wings', 'horns'],
    pal: { ...base, o: '#5C2200', d: '#CC5500', b: '#FF7A00', l: '#FFE08A', a: '#FFD166', A: '#5C2200' },
  },
  gleam: {
    id: 'gleam',
    name: 'LUCY',
    lang: 'Gleam',
    rarity: 'rare',
    features: ['halo'],
    pal: { ...base, o: '#6B245C', d: '#D67BC4', b: '#FFAFF3', l: '#FFE6FA', a: '#FFFFFF', A: '#6B245C' },
  },
  sql: {
    id: 'sql',
    name: 'QUERYTURTLE',
    lang: 'SQL',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#0E2438', d: '#1F5682', b: '#3B82B6', l: '#9AD0F5', a: '#1E40AF', A: '#0E2438' },
  },
  nix: {
    id: 'nix',
    name: 'NIXFOX',
    lang: 'Nix',
    rarity: 'rare',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#213B56', d: '#5282B0', b: '#7EBAE4', l: '#E3F2FD', a: '#FFFFFF', A: '#213B56' },
  },
  gdscript: {
    id: 'gdscript',
    name: 'GODOBOT',
    lang: 'GDScript',
    rarity: 'rare',
    features: ['antenna'],
    pal: { ...base, o: '#1A2D42', d: '#2F5C86', b: '#478CBF', l: '#B0E0FF', a: '#6EE7FF', A: '#1A2D42' },
  },
  // --- Wave 6: Popular GitHub Languages ---
  solidity: {
    id: 'solidity',
    name: 'SOLRHINO',
    lang: 'Solidity',
    rarity: 'rare',
    features: ['horns'],
    pal: { ...base, o: '#2C2342', d: '#5B4C82', b: '#8C7BB8', l: '#E3D7FF', a: '#627EEA', A: '#2C2342' },
  },
  graphql: {
    id: 'graphql',
    name: 'GRAPHFLY',
    lang: 'GraphQL',
    rarity: 'rare',
    features: ['wings'],
    pal: { ...base, o: '#6B0047', d: '#B5007A', b: '#E10098', l: '#FFC2EA', a: '#FF6BD6', A: '#6B0047' },
  },
  terraform: {
    id: 'terraform',
    name: 'TERRABEAVER',
    lang: 'HCL',
    rarity: 'rare',
    features: ['round'],
    pal: { ...base, o: '#3D2414', d: '#6E4226', b: '#A66A43', l: '#E6B89C', a: '#7B42BC', A: '#3D2414' },
  },
  powershell: {
    id: 'powershell',
    name: 'PSHARK',
    lang: 'PowerShell',
    rarity: 'common',
    features: ['tail'],
    pal: { ...base, o: '#011638', d: '#013A7A', b: '#0E64B5', l: '#A3E4FF', a: '#38BDF8', A: '#011638' },
  },
  jupyter: {
    id: 'jupyter',
    name: 'JUPYPANDA',
    lang: 'Jupyter',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#1F242D', d: '#C8560F', b: '#F37626', l: '#FFFFFF', a: '#F37626', A: '#1F242D' },
  },
  astro: {
    id: 'astro',
    name: 'ASTROPOD',
    lang: 'Astro',
    rarity: 'common',
    features: ['wings'],
    pal: { ...base, o: '#2C144D', d: '#CC3E00', b: '#FF5D01', l: '#FFE08A', a: '#7C3AED', A: '#2C144D' },
  },
  ocaml: {
    id: 'ocaml',
    name: 'OCAMLPANDA',
    lang: 'OCaml',
    rarity: 'rare',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#3E1C0A', d: '#9E3E0B', b: '#EC6813', l: '#FFF3E0', a: '#FFFFFF', A: '#3E1C0A' },
  },
  erlang: {
    id: 'erlang',
    name: 'ERLSEAL',
    lang: 'Erlang',
    rarity: 'rare',
    features: ['round', 'tail'],
    pal: { ...base, o: '#4A0016', d: '#800426', b: '#A90533', l: '#FF99B3', a: '#D62857', A: '#4A0016' },
  },
  // --- Wave 7: docs, config, build, scientific & functional ---
  bookworm: {
    id: 'bookworm',
    name: 'BOOKWORM',
    lang: 'Markdown / MDX / TeX',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#25381A', d: '#4D7C2E', b: '#7CB342', l: '#E6F4D7', a: '#D7B98E', A: '#795548' },
  },
  jay: {
    id: 'jay',
    name: 'JAYBIRD',
    lang: 'YAML / JSON / TOML',
    rarity: 'common',
    features: ['wings', 'tail'],
    pal: { ...base, o: '#1E293B', d: '#334155', b: '#475569', l: '#F1F5F9', a: '#F59E0B', A: '#B45309' },
  },
  anvil: {
    id: 'anvil',
    name: 'ANVIL',
    lang: 'Makefile / CMake',
    rarity: 'common',
    features: ['antenna'],
    pal: { ...base, o: '#1E293B', d: '#475569', b: '#64748B', l: '#CBD5E1', a: '#38BDF8', A: '#0284C7' },
  },
  lynx: {
    id: 'lynx',
    name: 'LYNX',
    lang: 'MATLAB / Octave',
    rarity: 'common',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#3E2723', d: '#A16207', b: '#D97706', l: '#FEF3C7', a: '#F59E0B', A: '#78350F' },
  },
  scala: {
    id: 'scala',
    name: 'WYRMLET',
    lang: 'Scala / F#',
    rarity: 'rare',
    features: ['wings', 'tail'],
    pal: { ...base, o: '#1E1B4B', d: '#312E81', b: '#3B82F6', l: '#BAE6FD', a: '#60A5FA', A: '#1D4ED8' },
  },
  peacock: {
    id: 'peacock',
    name: 'PEACOCK',
    lang: 'SCSS / Sass / Less',
    rarity: 'common',
    features: ['wings', 'tail'],
    pal: { ...base, o: '#0F172A', d: '#0D9488', b: '#06B6D4', l: '#CCFBF1', a: '#FACC15', A: '#EC4899' },
  },
  prism: {
    id: 'prism',
    name: 'PRISM',
    lang: 'Prisma / Protobuf',
    rarity: 'rare',
    features: ['horn'],
    pal: { ...base, o: '#2E1065', d: '#9333EA', b: '#22D3EE', l: '#F5D0FE', a: '#F472B6', A: '#6D28D9' },
  },
  crystal: {
    id: 'crystal',
    name: 'FROSTFOX',
    lang: 'Crystal / Odin',
    rarity: 'rare',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#1E293B', d: '#38BDF8', b: '#99F6E4', l: '#F0FDFA', a: '#E0F2FE', A: '#818CF8' },
  },
  // --- Special / Easter Egg / Legendary / Mythical ---
  unicorn: {
    id: 'unicorn',
    name: 'UNICORN',
    lang: 'Easter egg',
    rarity: 'epic',
    features: ['horn', 'mane'],
    pal: { ...base, o: '#4B2C7A', d: '#D9CCF5', b: '#F6F1FF', l: '#FFFFFF', a: '#FF7AC8', A: '#6CD4FF', c: '#FFB0D6' },
  },
  dragon: {
    id: 'dragon',
    name: 'DRAGON',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'horns'],
    pal: { ...base, o: '#1E3A1A', d: '#2F8A3E', b: '#44B455', l: '#F3E27A', a: '#E8543E', A: '#9B2A1F' },
  },
  hydra: {
    id: 'hydra',
    name: 'HYDRA',
    lang: 'Legendary',
    rarity: 'epic',
    features: ['horns', 'wings', 'tail'],
    pal: { ...base, o: '#2C0A42', d: '#521578', b: '#6A1B9A', l: '#E1BEE7', a: '#AB47BC', A: '#FFD54F' },
  },
  mecha_rex: {
    id: 'mecha_rex',
    name: 'MECHA-REX',
    lang: 'Legendary',
    rarity: 'epic',
    features: ['antenna', 'claws', 'horns'],
    pal: { ...base, o: '#123315', d: '#1B5E20', b: '#2E7D32', l: '#A5D6A7', a: '#00E5FF', A: '#123315' },
  },
  void_spirit: {
    id: 'void_spirit',
    name: 'VOID SPIRIT',
    lang: 'Legendary',
    rarity: 'epic',
    features: ['halo', 'wings'],
    pal: { ...base, o: '#12083D', d: '#24136B', b: '#311B92', l: '#B39DDB', a: '#7C4DFF', A: '#00E5FF' },
  },
  cyber_golem: {
    id: 'cyber_golem',
    name: 'CYBER GOLEM',
    lang: 'Legendary',
    rarity: 'epic',
    features: ['antenna', 'claws'],
    pal: { ...base, o: '#182226', d: '#263238', b: '#37474F', l: '#B0BEC5', a: '#FF6E40', A: '#00E5FF' },
  },
  thunderbird: {
    id: 'thunderbird',
    name: 'THUNDERBIRD',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'crown'],
    pal: { ...base, o: '#08264A', d: '#0D47A1', b: '#1565C0', l: '#90CAF9', a: '#FFD700', A: '#00E5FF' },
  },
  kitsune: {
    id: 'kitsune',
    name: 'KITSUNE',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['cat', 'tail', 'crown'],
    pal: { ...base, o: '#5C2400', d: '#E65100', b: '#FF6F00', l: '#FFF3E0', a: '#FFFFFF', A: '#FF3D00' },
  },
  leviathan: {
    id: 'leviathan',
    name: 'LEVIATHAN',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['horns', 'tail', 'wings'],
    pal: { ...base, o: '#00241D', d: '#003B31', b: '#004D40', l: '#80CBC4', a: '#26A69A', A: '#64FFDA' },
  },
  celestial: {
    id: 'celestial',
    name: 'CELESTIAL',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['halo', 'horn', 'wings'],
    pal: { ...base, o: '#2C1466', d: '#5E35B1', b: '#7C4DFF', l: '#F3E5F5', a: '#FFD740', A: '#64FFDA' },
  },
  chronos: {
    id: 'chronos',
    name: 'CHRONOS',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'horn', 'tail'],
    pal: { ...base, o: '#3B2508', d: '#92600F', b: '#C9963B', l: '#FDE68A', a: '#22D3EE', A: '#0284C7' },
  },
  valkyrie: {
    id: 'valkyrie',
    name: 'VALKYRIE',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['wings', 'horn'],
    pal: { ...base, o: '#1E293B', d: '#64748B', b: '#CBD5E1', l: '#F8FAFC', a: '#FACC15', A: '#38BDF8' },
  },
  mimic: {
    id: 'mimic',
    name: 'MIMIC',
    lang: 'Easter egg',
    rarity: 'epic',
    features: ['round'],
    pal: { ...base, o: '#3B1D0A', d: '#78350F', b: '#B45309', l: '#FACC15', a: '#EF4444', A: '#FEF3C7' },
  },
  polyglot_king: {
    id: 'polyglot_king',
    name: 'POLYKING',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'horn', 'tail'],
    pal: { ...base, o: '#3B0764', d: '#991B1B', b: '#DC2626', l: '#FDE68A', a: '#FACC15', A: '#38BDF8' },
  },
  sentinel: {
    id: 'sentinel',
    name: 'SENTINEL',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['wings', 'horn'],
    pal: { ...base, o: '#0F172A', d: '#334155', b: '#64748B', l: '#CBD5E1', a: '#FACC15', A: '#22D3EE' },
  },
  aegis: {
    id: 'aegis',
    name: 'AEGIS',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'horn'],
    pal: { ...base, o: '#020617', d: '#0F172A', b: '#1E293B', l: '#6EE7B7', a: '#10B981', A: '#059669' },
  },
  arbiter: {
    id: 'arbiter',
    name: 'ARBITER',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['wings'],
    pal: { ...base, o: '#1E1B4B', d: '#1E3A8A', b: '#92400E', l: '#FEF3C7', a: '#FACC15', A: '#D97706' },
  },
  oracle: {
    id: 'oracle',
    name: 'ORACLE',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['cat', 'halo'],
    pal: { ...base, o: '#2E1065', d: '#6D28D9', b: '#A855F7', l: '#F3E8FF', a: '#22D3EE', A: '#38BDF8' },
  },
  captain: {
    id: 'captain',
    name: 'CAPTAIN',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['round', 'tail'],
    pal: { ...base, o: '#0F172A', d: '#1E3A8A', b: '#78350F', l: '#FEF3C7', a: '#FACC15', A: '#38BDF8' },
  },
  nomad: {
    id: 'nomad',
    name: 'NOMAD',
    lang: 'Easter egg',
    rarity: 'epic',
    features: ['round', 'tail'],
    pal: { ...base, o: '#27272A', d: '#52525B', b: '#A1A1AA', l: '#E4E4E7', a: '#DC2626', A: '#A16207' },
  },
  // --- Wave 11: 5-tier expansion ---
  axolotl: {
    id: 'axolotl',
    name: 'AXOLOTL',
    lang: 'Racket / Scheme',
    rarity: 'common',
    features: ['round', 'tail'],
    pal: { ...base, o: '#500724', d: '#F472B6', b: '#FBCFE8', l: '#FFF1F2', a: '#EC4899', A: '#BE185D' },
  },
  chroma: {
    id: 'chroma',
    name: 'CHROMA',
    lang: 'ReScript / PureScript',
    rarity: 'rare',
    features: ['tail', 'horn'],
    pal: { ...base, o: '#1E1B4B', d: '#06B6D4', b: '#A855F7', l: '#FDE047', a: '#F43F5E', A: '#22C55E' },
  },
  sentinel_prime: {
    id: 'sentinel_prime',
    name: 'PRIME',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['wings', 'horn'],
    pal: { ...base, o: '#1E293B', d: '#991B1B', b: '#FACC15', l: '#FEF3C7', a: '#22D3EE', A: '#38BDF8' },
  },
  void_butterfly: {
    id: 'void_butterfly',
    name: 'VOIDMOTH',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'antenna'],
    pal: { ...base, o: '#1E1B4B', d: '#4C1D95', b: '#7C3AED', l: '#C4B5FD', a: '#22D3EE', A: '#EC4899' },
  },
  solar_phoenix: {
    id: 'solar_phoenix',
    name: 'SOLARIS',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'tail', 'horn'],
    pal: { ...base, o: '#451A03', d: '#EA580C', b: '#F59E0B', l: '#FEF08A', a: '#FACC15', A: '#DC2626' },
  },
  mimic_king: {
    id: 'mimic_king',
    name: 'MIMICKING',
    lang: 'Easter egg',
    rarity: 'epic',
    features: ['round', 'crown'],
    pal: { ...base, o: '#3B1D0A', d: '#92400E', b: '#F59E0B', l: '#FEF08A', a: '#DC2626', A: '#78350F' },
  },
  // --- Wave 12: language expansion, splits & mythical/legendary creatures ---
  microgecko: {
    id: 'microgecko',
    name: 'MICROGECKO',
    lang: 'MicroPython',
    rarity: 'rare',
    features: ['tail'],
    pal: { ...base, o: '#052E16', d: '#15803D', b: '#22C55E', l: '#DCFCE7', a: '#FACC15', A: '#4ADE80' },
  },
  objecpanda: {
    id: 'objecpanda',
    name: 'OBJECPANDA',
    lang: 'Objective-C',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#18181B', d: '#3F3F46', b: '#F8FAFC', l: '#FFFFFF', a: '#DC2626', A: '#F59E0B' },
  },
  fortron: {
    id: 'fortron',
    name: 'FORTRON',
    lang: 'Fortran',
    rarity: 'rare',
    features: ['round', 'tail'],
    pal: { ...base, o: '#1E293B', d: '#475569', b: '#64748B', l: '#CBD5E1', a: '#D97706', A: '#F59E0B' },
  },
  groovyfrog: {
    id: 'groovyfrog',
    name: 'GROOVYFROG',
    lang: 'Groovy',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#064E3B', d: '#10B981', b: '#34D399', l: '#FEF08A', a: '#A855F7', A: '#F97316' },
  },
  adabird: {
    id: 'adabird',
    name: 'ADABIRD',
    lang: 'Ada',
    rarity: 'rare',
    features: ['wings', 'tail'],
    pal: { ...base, o: '#451A03', d: '#92400E', b: '#B45309', l: '#FEF3C7', a: '#DC2626', A: '#FACC15' },
  },
  elmlet: {
    id: 'elmlet',
    name: 'ELMLET',
    lang: 'Elm',
    rarity: 'rare',
    features: ['round', 'tail'],
    pal: { ...base, o: '#14532D', d: '#16A34A', b: '#D97706', l: '#FEF3C7', a: '#84CC16', A: '#78350F' },
  },
  prologic: {
    id: 'prologic',
    name: 'PROLOGIC',
    lang: 'Prolog',
    rarity: 'rare',
    features: ['wings', 'horn'],
    pal: { ...base, o: '#1E293B', d: '#B45309', b: '#475569', l: '#FEF3C7', a: '#22D3EE', A: '#FACC15' },
  },
  vbnettle: {
    id: 'vbnettle',
    name: 'VBNETTLE',
    lang: 'Visual Basic .NET',
    rarity: 'common',
    features: ['round'],
    pal: { ...base, o: '#365314', d: '#15803D', b: '#FDE68A', l: '#FEF3C7', a: '#A855F7', A: '#22C55E' },
  },
  dotnetfox: {
    id: 'dotnetfox',
    name: 'DOTNETCAT',
    lang: 'C#',
    rarity: 'common',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#1E293B', d: '#334155', b: '#475569', l: '#CBD5E1', a: '#38BDF8', A: '#EC4899' },
  },
  pgdragon: {
    id: 'pgdragon',
    name: 'PGELEPH',
    lang: 'PostgreSQL',
    rarity: 'common',
    features: ['round', 'crown'],
    pal: { ...base, o: '#0F172A', d: '#1E3A8A', b: '#2563EB', l: '#BFDBFE', a: '#FACC15', A: '#F59E0B' },
  },
  crystal_griffin: {
    id: 'crystal_griffin',
    name: 'GRIFFIN',
    lang: 'Epic',
    rarity: 'epic',
    features: ['wings', 'tail', 'horn'],
    pal: { ...base, o: '#312E81', d: '#38BDF8', b: '#A5F3FC', l: '#FFFFFF', a: '#C4B5FD', A: '#F9A8D4' },
  },
  helios: {
    id: 'helios',
    name: 'HELIOS',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#7C2D12', d: '#EA580C', b: '#FACC15', l: '#FEF08A', a: '#F59E0B', A: '#EF4444' },
  },
  technidra: {
    id: 'technidra',
    name: 'TECHNIDRA',
    lang: 'Legendary',
    rarity: 'legendary',
    features: ['wings', 'horn', 'tail'],
    pal: { ...base, o: '#0F172A', d: '#334155', b: '#64748B', l: '#CBD5E1', a: '#22D3EE', A: '#10B981' },
  },
  astral_leviathan: {
    id: 'astral_leviathan',
    name: 'ASTRAL',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['horn', 'tail'],
    pal: { ...base, o: '#1E1B4B', d: '#312E81', b: '#3B82F6', l: '#67E8F9', a: '#FDE047', A: '#C084FC' },
  },
  worldroot: {
    id: 'worldroot',
    name: 'WORLDROOT',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'horn', 'tail'],
    pal: { ...base, o: '#451A03', d: '#78350F', b: '#A16207', l: '#DCFCE7', a: '#22C55E', A: '#F9A8D4' },
  },
  oblivion: {
    id: 'oblivion',
    name: 'OBLIVION',
    lang: 'Mythical',
    rarity: 'mythical',
    features: ['wings', 'horn', 'tail'],
    pal: { ...base, o: '#09090B', d: '#1E1B4B', b: '#3B0764', l: '#E879F9', a: '#A855F7', A: '#7E22CE' },
  },
  // --- Wave 13: AI & Agent Pack (100/100 milestone!) ---
  agent_fox: {
    id: 'agent_fox',
    name: 'AGENTFOX',
    lang: 'AGENTS.md / Claude / Copilot',
    rarity: 'rare',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#27272A', d: '#1E293B', b: '#EA580C', l: '#FEF3C7', a: '#22D3EE', A: '#0284C7' },
  },
  mcp_mantis: {
    id: 'mcp_mantis',
    name: 'MCPMANTIS',
    lang: 'MCP Server / SDK',
    rarity: 'epic',
    features: ['antenna'],
    pal: { ...base, o: '#052E16', d: '#15803D', b: '#22C55E', l: '#DCFCE7', a: '#2DD4BF', A: '#14B8A6' },
  },
  rag_jellyfish: {
    id: 'rag_jellyfish',
    name: 'RAGJELLY',
    lang: 'LangChain / LlamaIndex',
    rarity: 'epic',
    features: ['round'],
    pal: { ...base, o: '#312E81', d: '#7C3AED', b: '#38BDF8', l: '#E0F2FE', a: '#E879F9', A: '#A855F7' },
  },
  vector_slime: {
    id: 'vector_slime',
    name: 'VECSLIME',
    lang: 'Qdrant / Chroma / pgvector',
    rarity: 'rare',
    features: ['round'],
    pal: { ...base, o: '#2E1065', d: '#6D28D9', b: '#A855F7', l: '#F3E8FF', a: '#22D3EE', A: '#38BDF8' },
  },
  gpu_phoenix: {
    id: 'gpu_phoenix',
    name: 'GPUPHOENIX',
    lang: 'PyTorch / CUDA / JAX',
    rarity: 'legendary',
    features: ['wings', 'tail'],
    pal: { ...base, o: '#0F172A', d: '#334155', b: '#F97316', l: '#FEF08A', a: '#10B981', A: '#EF4444' },
  },
  orchestrator_owl: {
    id: 'orchestrator_owl',
    name: 'ORCHOWL',
    lang: 'LangGraph / CrewAI / AutoGen',
    rarity: 'epic',
    features: ['wings'],
    pal: { ...base, o: '#27272A', d: '#92400E', b: '#D97706', l: '#FEF3C7', a: '#22D3EE', A: '#FACC15' },
  },
  playwright_panther: {
    id: 'playwright_panther',
    name: 'PANTHER',
    lang: 'Playwright / E2E Testing',
    rarity: 'rare',
    features: ['cat', 'tail'],
    pal: { ...base, o: '#0F172A', d: '#1E293B', b: '#334155', l: '#E2E8F0', a: '#22D3EE', A: '#2DD4BF' },
  },
  pytest_puffin: {
    id: 'pytest_puffin',
    name: 'PUFFIN',
    lang: 'pytest / Python Testing',
    rarity: 'rare',
    features: ['wings'],
    pal: { ...base, o: '#1E293B', d: '#334155', b: '#F8FAFC', l: '#FFFFFF', a: '#F97316', A: '#10B981' },
  },
  sensor_bee: {
    id: 'sensor_bee',
    name: 'SENSORBEE',
    lang: 'PlatformIO / ESP-IDF / Zephyr',
    rarity: 'rare',
    features: ['wings', 'antenna'],
    pal: { ...base, o: '#292524', d: '#44403C', b: '#FACC15', l: '#FEF08A', a: '#38BDF8', A: '#F97316' },
  },
  wasm_wisp: {
    id: 'wasm_wisp',
    name: 'WASMWISP',
    lang: 'WebAssembly / WASI',
    rarity: 'rare',
    features: ['round'],
    pal: { ...base, o: '#2E1065', d: '#6D28D9', b: '#8B5CF6', l: '#F5F3FF', a: '#22D3EE', A: '#67E8F9' },
  },
}

export const SPECIES_LIST = Object.values(SPECIES)

export const ACCESSORIES: Record<
  Exclude<Accessory, 'none'>,
  { label: string; rows: string[]; dx: number; dy: number; pal: PaletteMap }
> = {
  winter: {
    label: 'Winter hat',
    dx: 11,
    dy: -5,
    pal: { h: '#E5383B', H: '#9D0208' },
    rows: ['......oo..', '....oowwo.', '...ohhoo..', '..ohhhho..', '.ohhhhhho.', 'owwwwwwwwo', 'oooooooooo'],
  },
  spring: {
    label: 'Flower crown',
    dx: 11,
    dy: -1,
    pal: { h: '#FF7AAE', H: '#4CAF50' },
    rows: ['.h...w...h.', 'hgh.wgw.hgh', '.hHHHwHHHh.'],
  },
  summer: {
    label: 'Straw hat',
    dx: 9,
    dy: -4,
    pal: { h: '#E9C46A', H: '#E76F51' },
    rows: ['....oooooo....', '...ohhhhhho...', '...oHHHHHHo...', 'oooohhhhhhoooo', 'ohhhhhhhhhhhho', 'oooooooooooooo'],
  },
  autumn: {
    label: 'Witch hat',
    dx: 10,
    dy: -6,
    pal: { h: '#5B3A8C', H: '#2E1B4D' },
    rows: ['......oo....', '.....ohho...', '.....ohhho..', '....ohhhho..', '....oggggo..', 'oooohhhhhhoo', 'ohhhhhhhhhho', 'oooooooooooo'],
  },
  santa: {
    label: 'Santa hat',
    dx: 10,
    dy: -5,
    pal: { h: '#DC2626', H: '#991B1B' },
    rows: [
      '......ooo...',
      '.....ohhoo..',
      '....ohhhhoo.',
      '...ohhhhhoww',
      '..ohhhhhhoww',
      '.ohHHHHHHo..',
      'owwwwwwwwwo.',
      'ooooooooooo.',
    ],
  },
  crown: {
    label: 'Gold crown',
    dx: 11,
    dy: -4,
    pal: { h: '#FACC15', H: '#D97706' },
    rows: [
      'o...o...o...o',
      'oh..oo..oo..o',
      'ohhohhhhohho.',
      'ohHhgHHhrHho.',
      'ohhhhhhhhhho.',
      'oooooooooooo.',
    ],
  },
  bunny: {
    label: 'Bunny ears',
    dx: 11,
    dy: -6,
    pal: { h: '#FFFFFF', H: '#F472B6' },
    rows: [
      '.oo....oo.',
      'ohho..ohho',
      'ohHo..oHho',
      'ohHo..oHho',
      'ohHo..oHho',
      'ohho..ohho',
      'oooo..oooo',
    ],
  },
  shades: {
    label: 'Pixel shades',
    dx: 9,
    dy: 4,
    pal: { h: '#0F172A', H: '#38BDF8' },
    rows: [
      'oooooooooooooo',
      'oHwwhoooowhHho',
      'ohhhhoooohhhho',
      '.oooo....oooo.',
    ],
  },
}

export type Grid = string[][]
export const GRID_SIZE = 32
const empty = (): Grid => Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(''))

function stamp(g: Grid, rows: string[], x0: number, y0: number, mirror = false): void {
  rows.forEach((row, y) => {
    const chars = mirror ? row.split('').reverse() : row.split('')
    chars.forEach((ch, x) => {
      const gx = x0 + x
      const gy = y0 + y
      if (ch !== '.' && gx >= 0 && gx < GRID_SIZE && gy >= 0 && gy < GRID_SIZE) {
        g[gy][gx] = ch
      }
    })
  })
}

function stampPair(g: Grid, rows: string[], x0: number, y0: number): void {
  stamp(g, rows, x0, y0)
  stamp(g, rows, GRID_SIZE - x0 - rows[0].length, y0, true)
}

const DIMS: Record<Exclude<Stage, 'egg'>, { rx: number; ry: number; cy: number }> = {
  baby: { rx: 7.5, ry: 6.5, cy: 21.5 },
  teen: { rx: 9.5, ry: 8, cy: 19.5 },
  adult: { rx: 11.5, ry: 9.5, cy: 18 },
}

export type PetSpec = {
  species: SpeciesId
  stage: Stage
  mood: Mood
  accessory?: Accessory
}

type Face = { eye: string[]; eyeR?: string[]; eyeDy?: number; mouth: string[]; cheeks?: boolean }

const FACES: Record<Mood, Face> = {
  happy: { eye: ['ew', 'ee', 'ee'], mouth: ['o..o', '.oo.'], cheeks: true },
  hyper: {
    eye: ['e..', '.e.', 'e..'],
    eyeR: ['..e', '.e.', '..e'],
    mouth: ['.oooo.', 'oAAAAo', 'oAccAo', '.oooo.'],
    cheeks: true,
  },
  sleeping: { eye: ['e.e', '.e.'], eyeDy: 1, mouth: ['.o.', 'o.o', '.o.'], cheeks: true },
  nightowl: { eye: ['www', 'wee', 'wee', 'ddd'], mouth: ['oooo'] },
  chill: { eye: ['ee', 'ee'], mouth: ['...o', 'ooo.'] },
  ghost: { eye: ['e.e', '.e.', 'e.e'], mouth: ['.o.o', 'o.o.'] },
}

function outline(g: Grid, mask: Grid): void {
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!mask[y][x]) continue
      const edge = [mask[y - 1]?.[x], mask[y + 1]?.[x], mask[y]?.[x - 1], mask[y]?.[x + 1]].some((v) => !v)
      g[y][x] = edge ? 'o' : 'b'
    }
  }
}

function shade(g: Grid, cx: number, cy: number, rx: number, ry: number, mask?: Grid): void {
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (g[y][x] !== 'b' || (mask && !mask[y][x])) continue
      const nx = (x + 0.5 - cx) / rx
      const ny = (y + 0.5 - cy) / ry
      if (ny * 0.75 + nx * 0.35 > 0.62) g[y][x] = 'd'
      else if (((nx + 0.5) / 0.22) ** 2 + ((ny + 0.52) / 0.2) ** 2 < 1) g[y][x] = 'l'
      else if ((nx / 0.4) ** 2 + ((ny - 0.62) / 0.3) ** 2 < 1) g[y][x] = 'l'
    }
  }
}

function scaleGridForStage(src: Grid, stage: Exclude<Stage, 'egg'>): Grid {
  if (stage === 'adult') return src
  const factor = stage === 'baby' ? 0.72 : 0.86
  let minY = GRID_SIZE
  let maxY = -1
  let minX = GRID_SIZE
  let maxX = -1
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (src[y][x]) {
        if (y < minY) minY = y
        if (y > maxY) maxY = y
        if (x < minX) minX = x
        if (x > maxX) maxX = x
      }
    }
  }
  if (maxY < 0) return src
  const anchorX = (minX + maxX) / 2
  const anchorY = maxY
  const out = empty()
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const sy = Math.round(anchorY - (anchorY - y) / factor)
      const sx = Math.round(anchorX + (x - anchorX) / factor)
      if (sx >= 0 && sx < GRID_SIZE && sy >= 0 && sy < GRID_SIZE) {
        out[y][x] = src[sy][sx]
      }
    }
  }
  return out
}

/** Manual head-crown anchors for asymmetric sprites where tails/horns sit higher than the head. */
const HEAD_ANCHORS: Partial<Record<SpeciesId, { topY: number; crownCx: number }>> = {
  unicorn: { topY: 4, crownCx: 9 },
  kitsune: { topY: 8, crownCx: 6 },
  chronos: { topY: 4, crownCx: 10 },
}

function getStageBounds(src: Grid): { minX: number; maxX: number; maxY: number } | null {
  let maxY = -1
  let minX = GRID_SIZE
  let maxX = -1
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (src[y][x]) {
        if (y > maxY) maxY = y
        if (x < minX) minX = x
        if (x > maxX) maxX = x
      }
    }
  }
  return maxY < 0 ? null : { minX, maxX, maxY }
}

function findCrownAnchor(g: Grid, rawBounds: { minX: number; maxX: number; maxY: number } | null, species: SpeciesId, stage: Exclude<Stage, 'egg'>): { topY: number; crownCx: number } {
  const override = HEAD_ANCHORS[species]
  if (override && rawBounds) {
    if (stage === 'adult') return override
    const factor = stage === 'baby' ? 0.72 : 0.86
    const anchorX = (rawBounds.minX + rawBounds.maxX) / 2
    const anchorY = rawBounds.maxY
    return {
      topY: Math.round(anchorY - (anchorY - override.topY) * factor),
      crownCx: Math.round(anchorX + (override.crownCx - anchorX) * factor),
    }
  }
  let topY = -1
  for (let y = 0; y < GRID_SIZE; y++) {
    if (g[y].some(Boolean)) {
      topY = y
      break
    }
  }
  if (topY < 0) return { topY: 4, crownCx: 16 }
  // Cluster contiguous occupied columns in the top band so detached wings/tails/horns
  // don't pull hats/crowns off the actual head.
  const endY = Math.min(GRID_SIZE - 1, topY + 6)
  const colCount = new Array<number>(GRID_SIZE).fill(0)
  for (let y = topY; y <= endY; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (g[y][x]) colCount[x]++
    }
  }
  let bestCount = 0
  let bestCx = 16
  let bestDist = Infinity
  let i = 0
  while (i < GRID_SIZE) {
    if (colCount[i] === 0) {
      i++
      continue
    }
    let sumX = 0
    let count = 0
    while (i < GRID_SIZE && colCount[i] > 0) {
      sumX += i * colCount[i]
      count += colCount[i]
      i++
    }
    const cx = Math.round(sumX / count)
    const dist = Math.abs(cx - 16)
    if (count > bestCount || (count === bestCount && dist < bestDist)) {
      bestCount = count
      bestCx = cx
      bestDist = dist
    }
  }
  return { topY, crownCx: bestCx }
}

function stampAccessoryOnCrown(g: Grid, accessory: Exclude<Accessory, 'none'>, topY: number, crownCx: number): void {
  const a = ACCESSORIES[accessory]
  const w = a.rows[0]?.length ?? 0
  const x0 = Math.max(0, Math.min(GRID_SIZE - w, Math.round(crownCx - w / 2)))
  // Nudge down 1px so brim rests snugly on the top pixels instead of hovering
  const y0 = Math.max(0, topY + a.dy + 1)
  stamp(g, a.rows, x0, y0)
}

export function buildGrid({ species, stage, mood, accessory = 'none' }: PetSpec): { grid: Grid; topY: number } {
  const sp = SPECIES[species]
  const g = empty()
  const cx = 16
  const ghost = mood === 'ghost'

  if (stage === 'egg') {
    const cy = 20
    const m = empty()
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const ny = (y + 0.5 - cy) / 8.5
        const rx = 7 * (0.8 + 0.2 * Math.max(-1, Math.min(1, ny + 0.4)))
        const nx = (x + 0.5 - cx) / rx
        if (nx * nx + ny * ny <= 0.97) m[y][x] = 'b'
      }
    }
    outline(g, m)
    shade(g, cx, cy, 7, 8.5, m)
    stamp(g, ['aa', 'aa'], 13, 16)
    stamp(g, ['aaa', '.a.'], 18, 22)
    stamp(g, ['a'], 13, 25)
    if (ghost) stamp(g, ['o.', '.o', 'o.', '.o', 'o.'], 16, 13)
    else stamp(g, ['e..e', 'e..e'], 14, 18)
    return { grid: g, topY: 11 }
  }

  // Prefer high-craft full-color 32x32 reference sprites when available
  const exact =
    FULL_COLOR_SPRITES_32[species] ??
    WAVE2_SPRITES_32[species] ??
    WAVE3A_SPRITES_32[species] ??
    WAVE3B_SPRITES_32[species] ??
    WAVE4_SPRITES_32[species] ??
    WAVE5_SPRITES_32[species] ??
    WAVE6_SPRITES_32[species] ??
    WAVE7_SPRITES_32[species] ??
    WAVE8_SPRITES_32[species] ??
    WAVE9_SPRITES_32[species] ??
    WAVE10_SPRITES_32[species] ??
    WAVE11_SPRITES_32[species] ??
    WAVE12_SPRITES_32[species] ??
    WAVE13_SPRITES_32[species] ??
    WAVE14_SPRITES_32[species]
  if (exact && exact.rows.length === GRID_SIZE) {
    for (let y = 0; y < GRID_SIZE; y++) {
      const row = exact.rows[y]
      for (let x = 0; x < GRID_SIZE; x++) {
        const ch = row[x]
        if (ch && ch !== '.') {
          const hex = exact.palette[ch]
          if (hex) g[y][x] = hex
        }
      }
    }
    const rawBounds = getStageBounds(g)
    const scaled = scaleGridForStage(g, stage)
    const { topY, crownCx } = findCrownAnchor(scaled, rawBounds, species, stage)
    if (accessory !== 'none') {
      stampAccessoryOnCrown(scaled, accessory, topY, crownCx)
    }
    applyCustomMoodOverlay(scaled, mood)
    return { grid: scaled, topY }
  }

  // Prefer distinct Wave 1+ custom 32x32 silhouette when available
  const custom = CUSTOM_SPRITES_32[species]
  if (custom && custom.length === GRID_SIZE) {
    for (let y = 0; y < GRID_SIZE; y++) {
      const row = custom[y]
      for (let x = 0; x < GRID_SIZE; x++) {
        const ch = row[x]
        if (ch && ch !== '.') g[y][x] = ch
      }
    }
    const rawBounds = getStageBounds(g)
    const scaled = scaleGridForStage(g, stage)
    const { topY, crownCx } = findCrownAnchor(scaled, rawBounds, species, stage)
    if (accessory !== 'none') {
      stampAccessoryOnCrown(scaled, accessory, topY, crownCx)
    }
    applyCustomMoodOverlay(scaled, mood)
    return { grid: scaled, topY }
  }

  const { rx, ry, cy: cy0 } = DIMS[stage]
  const cy = ghost ? cy0 - 1 : cy0
  const topY = Math.round(cy - ry)
  const f = new Set(sp.features)
  const k = stage === 'baby' ? 0.7 : stage === 'teen' ? 0.85 : 1

  // --- behind-body features ---
  if (f.has('wings')) {
    stampPair(
      g,
      ['o.....', 'oo....', 'oaoo..', 'oaaaoo', 'oaaaao', '.oaaao', '..oooo'],
      Math.round(cx - rx - 4),
      Math.round(cy - 7 * k),
    )
  }
  if (f.has('tail')) {
    stamp(g, ['..oo', '.oao', 'oaoo', 'ooo.'], Math.min(GRID_SIZE - 4, Math.round(cx + rx) - 1), Math.round(cy + 1))
  }
  if (f.has('cat')) {
    stampPair(g, ['o....', 'oo...', 'oao..', 'oaao.', 'obbbo'], Math.round(cx - rx * 0.7 - 1), topY - 3)
  }
  if (f.has('round')) {
    stampPair(g, ['.oo.', 'oaao', 'oaao', 'obbo'], Math.round(cx - rx * 0.75 - 1), topY - 2)
  }
  if (f.has('antenna')) {
    stamp(g, ['.oo.', 'oaao', 'oaao', '.oo.', '.oo.', '.oo.'], 14, topY - 5)
  }
  if (f.has('horns')) {
    stampPair(g, ['o...', 'oo..', 'oAo.', '.oAo', '.oAo'], Math.round(cx - rx * 0.55 - 2), topY - 4)
  }

  // --- body mask ---
  const mask = empty()
  const p = 2.4
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const nx = Math.abs((x + 0.5 - cx) / rx)
      const ny = Math.abs((y + 0.5 - cy) / ry)
      if (nx ** p + ny ** p <= 0.97) mask[y][x] = 'b'
    }
  }
  const bottom = Math.round(cy + ry)
  if (ghost) {
    const halfW = Math.round(rx)
    for (let y = Math.round(cy); y <= bottom + 1; y++) {
      for (let x = Math.round(cx - halfW); x <= Math.round(cx + halfW) - 1; x++) {
        if (y >= 0 && y < GRID_SIZE && x >= 0 && x < GRID_SIZE) mask[y][x] = 'b'
      }
    }
    for (let x = 0; x < GRID_SIZE; x++) {
      if (bottom + 1 < GRID_SIZE && mask[bottom + 1][x] && (x - Math.round(cx - halfW)) % 4 >= 2) {
        mask[bottom + 1][x] = ''
      }
    }
  } else {
    const fx = Math.round(rx * 0.5)
    for (const sx of [Math.round(cx) - fx - 2, Math.round(cx) + fx - 1]) {
      for (let y = bottom - 2; y <= bottom + 1; y++) {
        for (let x = sx; x < sx + 3; x++) {
          if (y >= 0 && y < GRID_SIZE && x >= 0 && x < GRID_SIZE) mask[y][x] = 'b'
        }
      }
    }
  }

  outline(g, mask)
  shade(g, cx, cy, rx, ry, mask)

  if (f.has('stripes')) {
    for (let y = topY + 1; y < cy - ry * 0.25; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        if (y >= 0 && y < GRID_SIZE && g[y][x] === 'b' && (x + y) % 5 === 0) g[y][x] = 'a'
      }
    }
  }

  // --- front features ---
  if (f.has('floppy')) {
    stampPair(g, ['ooo.', 'oaao', 'oaao', 'oaao', '.oo.'], Math.round(cx - rx - 1), topY + 1)
  }
  if (f.has('claws')) {
    stampPair(g, ['oo.oo', 'oaoao', 'oaaao', '.ooo.'], Math.round(cx - rx - 4), Math.round(cy - 1))
  }
  if (f.has('mane')) {
    stamp(g, ['AA..', 'AAA.', '.AAA', '..AA'], Math.round(cx - rx * 0.55) - 1, topY + 1)
  }

  // --- face ---
  const eyeY = Math.round(cy - ry * 0.2)
  const off = rx * 0.42
  const face = FACES[mood]
  const W = face.eye[0].length
  const lx = Math.round(cx - off - W / 2)
  const rxx = GRID_SIZE - lx - W
  stamp(g, face.eye, lx, eyeY + (face.eyeDy ?? 0))
  stamp(g, face.eyeR ?? face.eye, rxx, eyeY + (face.eyeDy ?? 0))
  if (face.cheeks) {
    stamp(g, ['cc'], lx - 2, eyeY + 3)
    stamp(g, ['cc'], rxx + W, eyeY + 3)
  }
  const mw = face.mouth[0].length
  stamp(g, face.mouth, 16 - Math.ceil(mw / 2), eyeY + 4)

  if (mood === 'chill') {
    const row0 = Array(GRID_SIZE).fill('.')
    const row1 = Array(GRID_SIZE).fill('.')
    for (let x = lx - 1; x <= rxx + W; x++) row0[x] = 'A'
    for (const sx of [lx - 1, rxx - 1]) {
      for (let x = sx; x < sx + W + 2; x++) row1[x] = x === sx + 1 ? 'w' : 'A'
    }
    const row2 = row1.map((c, i) => (c !== '.' && row1[i - 1] !== '.' && row1[i + 1] !== '.' ? 'A' : '.'))
    stamp(g, [row0.join(''), row1.join(''), row2.join('')], 0, eyeY)
  }
  if (mood === 'ghost' || f.has('halo')) {
    stamp(g, ['.gggggg.', 'g......g', '.gggggg.'], 12, topY - 4)
  }
  if (mood === 'sleeping') {
    stamp(g, ['FFF', '.F.', 'FFF'], Math.round(cx + rx) - 4, topY - 3)
    stamp(g, ['FFFF', '..F.', '.F..', 'FFFF'], Math.min(GRID_SIZE - 4, Math.round(cx + rx)), topY - 8)
  }
  if (mood === 'hyper') {
    stamp(g, ['.f.', 'fff', '.f.'], Math.round(cx - rx) - 2, topY - 3)
    stamp(g, ['f'], Math.round(cx + rx) + 1, topY - 1)
    stamp(g, ['.f.', 'fff', '.f.'], Math.round(cx + rx) + 1, topY + 3)
    stamp(g, ['F', '.', 'F'], Math.round(cx - rx) - 2, Math.round(cy))
  }
  if (mood === 'nightowl' && stage !== 'baby') {
    stamp(
      g,
      ['.F.F', 'F.F.', '....', 'oooo.', 'owwoo', 'owwo.o', 'owwoo', 'oooo.'],
      Math.round(cx + rx) - 2,
      Math.round(cy) - 2,
    )
  }

  if (f.has('crown') && accessory === 'none') {
    stamp(g, ['g..g..g', 'ggggggg', 'googoog'], 13, topY - 3)
  }
  if (accessory !== 'none') {
    const a = ACCESSORIES[accessory]
    stamp(g, a.rows, a.dx, topY + a.dy + 1)
  }
  if (f.has('horn')) {
    stamp(
      g,
      ['.oo.', 'oggo', 'oago', 'ogao', 'oago', 'oaao'],
      14,
      topY - 5 - (accessory === 'none' || accessory === 'spring' ? 0 : 4),
    )
  }

  return { grid: g, topY }
}

// --- Color resolution ---
const LCD_ROLE: Record<string, keyof typeof LCD> = {
  o: 'darkest',
  e: 'darkest',
  A: 'darkest',
  F: 'darkest',
  H: 'darkest',
  d: 'dark',
  c: 'dark',
  a: 'dark',
  g: 'dark',
  b: 'light',
  h: 'light',
  f: 'light',
  l: 'lightest',
  w: 'lightest',
}

const INVERT: Record<keyof typeof LCD, keyof typeof LCD> = {
  darkest: 'lightest',
  dark: 'light',
  light: 'dark',
  lightest: 'darkest',
}

function toGhost(hex: string, dark: boolean): string {
  const n = parseInt(hex.slice(1), 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  const v = dark ? 0.42 + lum * 0.5 : 0.35 + lum * 0.55
  const r = Math.round(v * 232)
  const gg = Math.round(v * 236)
  const b = Math.round(v * 246)
  return `#${((1 << 24) | (r << 16) | (gg << 8) | b).toString(16).slice(1)}`
}

export function isDark(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16)
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) < 128
}

export function resolveColor(
  role: string,
  species: SpeciesId,
  accessory: Accessory,
  theme: Theme,
  mood: Mood,
): string {
  // Direct hex color from full-color 32x32 sprites (zero collision with role tokens)
  if (role.startsWith('#')) {
    if (theme.lcd) {
      const n = parseInt(role.slice(1), 16)
      const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
      let shade: keyof typeof LCD = lum < 0.25 ? 'darkest' : lum < 0.52 ? 'dark' : lum < 0.78 ? 'light' : 'lightest'
      if (theme.lcd === 'inverted') shade = INVERT[shade]
      return LCD[shade]
    }
    if (mood === 'ghost') {
      return toGhost(role, isDark(theme.tokens.surface))
    }
    return role
  }

  if (theme.lcd) {
    let shade = LCD_ROLE[role] ?? 'darkest'
    if (theme.lcd === 'inverted') shade = INVERT[shade]
    return LCD[shade]
  }
  const acc = accessory !== 'none' ? ACCESSORIES[accessory].pal : {}
  const pal: PaletteMap = {
    ...SPECIES[species].pal,
    ...acc,
    F: theme.tokens.textMuted,
    f: theme.tokens.accent,
  }
  const c = pal[role] ?? '#000000'
  if (mood === 'ghost' && role !== 'F' && role !== 'f') {
    const dark = isDark(theme.tokens.surface)
    if (role === 'g') return dark ? '#F2F2F7' : '#B8BCC8'
    return toGhost(c, dark)
  }
  return c
}

/** Grid -> list of { fill, d } with horizontal runs merged per color. */
export function gridToPaths(
  grid: Grid,
  colorOf: (role: string) => string,
  x0: number,
  y0: number,
  s: number,
): { fill: string; d: string }[] {
  const byColor = new Map<string, string>()
  for (let y = 0; y < GRID_SIZE; y++) {
    let x = 0
    while (x < GRID_SIZE) {
      const r = grid[y][x]
      if (!r) {
        x++
        continue
      }
      let len = 1
      while (x + len < GRID_SIZE && grid[y][x + len] === r) len++
      const fill = colorOf(r)
      byColor.set(fill, (byColor.get(fill) ?? '') + `M${x0 + x * s} ${y0 + y * s}h${len * s}v${s}h${-len * s}z`)
      x += len
    }
  }
  return [...byColor.entries()].map(([fill, d]) => ({ fill, d }))
}

// --- 7x7 pixel icons ---
export const ICONS: Record<string, string[]> = {
  happy: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...', '.......'],
  hyper: ['....##.', '...##..', '..##...', '.#####.', '...##..', '..##...', '.##....'],
  sleeping: ['#####..', '...#...', '..#....', '#####..', '....###', '.....#.', '....###'],
  nightowl: ['..###..', '.##....', '##.....', '##.....', '##.....', '.##....', '..###..'],
  chill: ['.......', '#######', '###.###', '###.###', '.#...#.', '.......', '.......'],
  ghost: ['..###..', '.#####.', '##.#.##', '#######', '#######', '#######', '#.#.#.#'],
  flame: ['...#...', '...##..', '..####.', '.##.##.', '.#..###', '##...##', '.#####.'],
  star: ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '#.....#'],
}

export function iconPath(name: string, x: number, y: number, s = 1): string {
  const rows = ICONS[name]
  if (!rows) return ''
  let d = ''
  rows.forEach((row, ry) => {
    let rx = 0
    while (rx < 7) {
      if (row[rx] === '#') {
        let len = 1
        while (rx + len < 7 && row[rx + len] === '#') len++
        d += `M${x + rx * s} ${y + ry * s}h${len * s}v${s}h${-len * s}z`
        rx += len
      } else {
        rx++
      }
    }
  })
  return d
}
