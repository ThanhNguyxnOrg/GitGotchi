import { textPath, textWidth } from './font'
import {
  buildGrid,
  gridToPaths,
  iconPath,
  isDark,
  MOODS,
  resolveColor,
  SPECIES,
  type Accessory,
  type Mood,
  type SpeciesId,
  type Stage,
  type Weather,
} from '../sprites/core'
import { LCD, RARITY, THEMES, type Rarity, type Theme, type ThemeId } from './tokens'
import type { FestivalId } from '../domain/seasonal'

export type Layout = 'card' | 'compact'
export type PetVariant = 'normal' | 'shiny' | 'awakened'

export type BadgeProps = {
  theme: ThemeId
  species: SpeciesId
  stage: Stage
  mood: Mood
  accessory?: Accessory
  weather?: Weather
  festival?: FestivalId | 'none'
  variant?: PetVariant
  title?: string
  layout?: Layout
  level?: number
  xp?: number
  xpMax?: number
  streak?: number
  best?: number
  status?: string
  minis?: string[]
  rarity?: Rarity
  animate?: boolean
  showLevel?: boolean
  clipId?: string
}

export const DEFAULT_STATUS: Record<Mood, string> = {
  happy: 'ACTIVE TODAY',
  hyper: '10+ COMMITS',
  sleeping: 'IDLE',
  nightowl: 'LATE PUSH',
  chill: 'WEEKEND',
  ghost: 'R.I.P.',
}

function escapeXml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export function effectiveTheme(id: ThemeId, mood: Mood): Theme {
  if (mood === 'ghost' && id === 'lcd-retro') return THEMES['lcd-retro-inverted']
  return THEMES[id]
}

/** Rect with 2-step pixel staircase corners. */
export function notched(x: number, y: number, w: number, h: number, s: number): string {
  const p = [
    [x + 2 * s, y], [x + w - 2 * s, y], [x + w - 2 * s, y + s], [x + w - s, y + s], [x + w - s, y + 2 * s], [x + w, y + 2 * s],
    [x + w, y + h - 2 * s], [x + w - s, y + h - 2 * s], [x + w - s, y + h - s], [x + w - 2 * s, y + h - s], [x + w - 2 * s, y + h],
    [x + 2 * s, y + h], [x + 2 * s, y + h - s], [x + s, y + h - s], [x + s, y + h - 2 * s], [x, y + h - 2 * s],
    [x, y + 2 * s], [x + s, y + 2 * s], [x + s, y + s], [x + 2 * s, y + s],
  ]
  return 'M' + p.map((q) => q.join(' ')).join('L') + 'Z'
}

function renderText(s: string, x: number, y: number, fill: string, scale = 1): string {
  return `<path d="${textPath(s, x, y, scale)}" fill="${fill}"/>`
}

const FLYERS = new Set<SpeciesId>([
  'bird',
  'hummingbird',
  'phoenix',
  'svelte',
  'dragon',
  'thunderbird',
  'blood',
  'graphql',
  'astro',
  'void_spirit',
  'celestial',
  'gleam',
  'jay',
  'scala',
  'chronos',
  'valkyrie',
  'oracle',
  'aegis',
  'void_butterfly',
  'solar_phoenix',
  'crystal_griffin',
  'adabird',
  'prologic',
  'worldroot',
  'oblivion',
  'gpu_phoenix',
  'orchestrator_owl',
  'sensor_bee',
  'wasm_wisp',
])

const SWIMMERS = new Set<SpeciesId>(['whale', 'powershell', 'leviathan', 'octopus', 'astral_leviathan', 'rag_jellyfish'])

function renderPetArt(
  species: SpeciesId,
  stage: Stage,
  mood: Mood,
  accessory: Accessory,
  theme: Theme,
  x: number,
  y: number,
  s: number,
  animate: boolean,
): string {
  const { grid } = buildGrid({ species, stage, mood, accessory })
  const paths = gridToPaths(grid, (r) => resolveColor(r, species, accessory, theme, mood), x, y, s)

  let values = `0 0;0 ${-s}`
  let dur = '1.2s'
  if (stage === 'egg') {
    // Wobble
    values = `0 0;${s} 0;0 0;${-s} 0`
    dur = '1.6s'
  } else if (mood === 'ghost') {
    // Slow spectral float
    values = `0 0;0 ${-s};0 ${-2 * s};0 ${-s}`
    dur = '2s'
  } else if (mood === 'hyper') {
    // Rapid jitter
    values = `0 0;${-s} ${-s};${s} ${-s};0 0`
    dur = '0.45s'
  } else if (mood === 'sleeping') {
    // Gentle breathing bob
    values = `0 0;0 ${-s}`
    dur = '2.4s'
  } else if (FLYERS.has(species)) {
    // Hover float (airborne locomotion)
    values = `0 0;0 ${-s};0 ${-2 * s};0 ${-s}`
    dur = '1.4s'
  } else if (SWIMMERS.has(species)) {
    // Tide drift (aquatic locomotion)
    values = `0 0;${s} ${-s};0 ${-s};${-s} 0`
    dur = '2.4s'
  }

  const anim = animate
    ? `<animateTransform attributeName="transform" type="translate" values="${values}" dur="${dur}" calcMode="discrete" repeatCount="indefinite"/>`
    : ''
  return `<g>${anim}${paths.map((p) => `<path d="${p.d}" fill="${p.fill}"/>`).join('')}</g>`
}

const PARTICLES: Record<Exclude<Weather, 'none'>, [number, number][]> = {
  rain: [[-2, -3], [4, 1], [9, -4], [27, -2], [33, 3], [-1, 9], [30, 12], [2, 17], [24, 0], [15, -4], [34, 20], [-3, 22]],
  snow: [[-2, -2], [5, 2], [12, -4], [26, -1], [32, 5], [0, 11], [31, 14], [-3, 19], [29, 22], [19, -3], [7, 24], [34, 27]],
  fireflies: [[-1, 4], [30, 2], [33, 15], [-2, 18], [27, 24], [3, -2]],
  stars: [[-1, -3], [6, 0], [13, -4], [24, -2], [31, 1], [34, 8], [-3, 7]],
}

function renderWeather(
  weather: Weather,
  theme: Theme,
  x0: number,
  y0: number,
  s: number,
  animate: boolean,
): string {
  if (weather === 'none') return ''
  const dark = isDark(theme.tokens.habitat)
  const lcd = theme.lcd ? (theme.lcd === 'inverted' ? LCD.light : LCD.dark) : null
  const col = {
    rain: lcd ?? (dark ? '#7FB2FF' : '#5B8BD9'),
    snow: lcd ?? (dark ? '#FFFFFF' : '#A9B6C6'),
    fireflies: lcd ?? '#FFD84D',
    stars: lcd ?? (dark ? '#FFFFFF' : theme.tokens.textMuted),
  }[weather]

  const cells = PARTICLES[weather]
  let d = ''
  let halo = ''
  for (const [i, j] of cells) {
    const px = x0 + i * s
    const py = y0 + j * s
    if (weather === 'rain') d += `M${px} ${py}h${s}v${2 * s}h${-s}z`
    else if (weather === 'snow' || weather === 'fireflies') d += `M${px} ${py}h${s}v${s}h${-s}z`
    if (weather === 'fireflies') {
      halo += `M${px - s} ${py}h${s}v${s}h${-s}zM${px + s} ${py}h${s}v${s}h${-s}zM${px} ${py - s}h${s}v${s}h${-s}zM${px} ${py + s}h${s}v${s}h${-s}z`
    }
    if (weather === 'stars') {
      if ((i + j) % 2) d += `M${px} ${py}h${s}v${s}h${-s}z`
      else halo += `M${px - s} ${py}h${3 * s}v${s}h${-3 * s}zM${px} ${py - s}h${s}v${3 * s}h${-s}z`
    }
  }

  const drift =
    weather === 'rain'
      ? `0 0;${-s} ${2 * s};${-2 * s} ${4 * s}`
      : weather === 'snow'
        ? `0 0;${s} ${s};0 ${2 * s};${-s} ${3 * s}`
        : null
  const anim = animate
    ? drift
      ? `<animateTransform attributeName="transform" type="translate" values="${drift}" dur="${weather === 'rain' ? '0.6s' : '2.4s'}" calcMode="discrete" repeatCount="indefinite"/>`
      : `<animate attributeName="opacity" values="0.9;0.35;0.9" dur="1.8s" calcMode="discrete" repeatCount="indefinite"/>`
    : ''

  return `<g opacity="${weather === 'fireflies' ? 0.9 : 0.55}">${anim}${halo ? `<path d="${halo}" fill="${col}" opacity="${weather === 'stars' ? 0.8 : 0.35}"/>` : ''}<path d="${d}" fill="${col}"/></g>`
}

function renderScenery(theme: Theme, x: number, y: number, w: number, h: number, floorY: number, s: number): string {
  const t = theme.tokens
  const floorH = y + h - floorY
  const id = theme.id

  if (id === 'cyberpunk') {
    const bw = [10, 14, 8, 12, 16, 10, 14, 12, 10]
    const bh = [18, 30, 22, 36, 14, 26, 20, 32, 16]
    let bx = x
    const city = bw
      .map((wd, i) => {
        const rect = `<rect x="${bx}" y="${floorY - bh[i] * (s / 3)}" width="${wd * (s / 3)}" height="${bh[i] * (s / 3)}" fill="#221050"/>`
        bx += wd * (s / 3)
        return rect
      })
      .join('')
    const grid =
      s >= 3
        ? `<rect x="${x}" y="${floorY + 5}" width="${w}" height="1" fill="${t.ground}" opacity="0.45"/>` +
          [0, 1, 2, 3, 4, 5, 6]
            .map((i) => `<rect x="${x + 6 + i * 17}" y="${floorY}" width="1" height="${floorH}" fill="${t.ground}" opacity="0.3"/>`)
            .join('')
        : ''
    return `<g>${s >= 3 ? city : ''}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="#0B0420"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="${t.ground}"/>${grid}</g>`
  }

  if (id === 'synthwave') {
    const cx = x + w / 2
    const r = s >= 3 ? 7 * s : 7
    const cy = y + (s >= 3 ? 9 * s : 9)
    const step = s >= 3 ? 3 : 1
    let rows = ''
    for (let yy = cy - r; yy < floorY; yy += step) {
      const dy = yy + step / 2 - cy
      if (Math.abs(dy) > r) continue
      const half = Math.floor(Math.sqrt(r * r - dy * dy) / step) * step
      const k = (yy - (cy - r)) / (2 * r)
      if (dy > 0 && Math.floor(dy / (step * 2)) % 2 === 1) continue
      const fill = k < 0.35 ? '#FFD23F' : k < 0.62 ? '#FF9E3D' : '#FF3C8E'
      rows += `<rect x="${cx - half}" y="${yy}" width="${half * 2}" height="${step}" fill="${fill}"/>`
    }
    return `<g>${rows}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="#1A0B2E"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="${t.ground}"/>${s >= 3 ? `<rect x="${x}" y="${floorY + 5}" width="${w}" height="1" fill="${t.ground}" opacity="0.5"/>` : ''}</g>`
  }

  if (id === 'nature') {
    const clouds =
      s >= 3
        ? `<path d="M${x + 12} ${y + 14}h12v3h6v3h-24v-3h6z M${x + 84} ${y + 24}h9v3h6v3h-18v-3h3z" fill="#FFFFFF" opacity="0.85"/>`
        : ''
    const tufts =
      s >= 3
        ? [4, 22, 46, 88, 104].map((gx) => `<rect x="${x + gx}" y="${floorY - 3}" width="3" height="3" fill="${t.ground}"/>`).join('')
        : ''
    const flowers =
      s >= 3
        ? `<path d="M${x + 9} ${floorY + 3}h3v3h-3z M${x + 100} ${floorY + 4}h3v3h-3z" fill="${t.accent}"/><path d="M${x + 30} ${floorY + 5}h3v3h-3z M${x + 80} ${floorY + 2}h3v3h-3z" fill="#FFFFFF"/>`
        : ''
    return `<g>${clouds}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}"/>${tufts}${flowers}</g>`
  }

  if (id === 'aquarium') {
    const coral =
      s >= 3
        ? `<rect x="${x + 8}" y="${floorY - 14}" width="6" height="14" fill="#FB7185"/>` +
          `<rect x="${x + 14}" y="${floorY - 10}" width="4" height="10" fill="#F43F5E"/>` +
          `<rect x="${x + 96}" y="${floorY - 16}" width="6" height="16" fill="#FB923C"/>` +
          `<rect x="${x + 102}" y="${floorY - 11}" width="5" height="11" fill="#F97316"/>` +
          `<rect x="${x + 24}" y="${y + 22}" width="4" height="4" fill="#BAE6FD" opacity="0.7"/>` +
          `<rect x="${x + 88}" y="${y + 14}" width="5" height="5" fill="#BAE6FD" opacity="0.7"/>` +
          `<rect x="${x + 76}" y="${y + 34}" width="3" height="3" fill="#7DD3FC" opacity="0.8"/>`
        : ''
    return `<g>${coral}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="#FDE68A"/></g>`
  }

  if (id === 'sakura') {
    const branch =
      s >= 3
        ? `<rect x="${x + 62}" y="${y + 6}" width="54" height="4" fill="#78350F"/>` +
          `<rect x="${x + 76}" y="${y + 10}" width="18" height="3" fill="#78350F"/>` +
          `<rect x="${x + 64}" y="${y + 2}" width="14" height="10" fill="#F9A8D4"/>` +
          `<rect x="${x + 82}" y="${y + 4}" width="18" height="12" fill="#F472B6"/>` +
          `<rect x="${x + 100}" y="${y + 1}" width="14" height="10" fill="#FBCFE8"/>` +
          `<rect x="${x + 16}" y="${y + 20}" width="4" height="4" fill="#F472B6"/>` +
          `<rect x="${x + 42}" y="${y + 34}" width="3" height="3" fill="#F9A8D4"/>` +
          `<rect x="${x + 90}" y="${y + 42}" width="4" height="3" fill="#FBCFE8"/>`
        : ''
    return `<g>${branch}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="#4ADE80"/></g>`
  }

  if (id === 'nebula') {
    const planet =
      s >= 3
        ? `<rect x="${x + 2}" y="${y + 10}" width="44" height="24" fill="#6D28D9" opacity="0.22"/>` +
          `<rect x="${x + 72}" y="${y + 30}" width="40" height="24" fill="#EC4899" opacity="0.18"/>` +
          `<rect x="${x + 82}" y="${y + 10}" width="18" height="18" fill="#A855F7"/>` +
          `<rect x="${x + 85}" y="${y + 8}" width="12" height="22" fill="#C084FC"/>` +
          `<rect x="${x + 75}" y="${y + 18}" width="32" height="3" fill="#38BDF8" opacity="0.85"/>` +
          `<rect x="${x + 14}" y="${y + 12}" width="2" height="2" fill="#FFFFFF"/>` +
          `<rect x="${x + 48}" y="${y + 8}" width="2" height="2" fill="#FDE047"/>` +
          `<rect x="${x + 28}" y="${y + 36}" width="2" height="2" fill="#BAE6FD"/>`
        : ''
    return `<g>${planet}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="#C084FC"/></g>`
  }

  if (id === 'cozy-workshop') {
    const studio =
      s >= 3
        ? `<rect x="${x + 80}" y="${y + 10}" width="28" height="30" fill="#0F172A"/>` +
          `<rect x="${x + 82}" y="${y + 12}" width="24" height="26" fill="#1E293B"/>` +
          `<rect x="${x + 88}" y="${y + 18}" width="3" height="3" fill="#FDE047"/>` +
          `<rect x="${x + 12}" y="${y + 10}" width="14" height="4" fill="#F59E0B"/>` +
          `<rect x="${x + 10}" y="${y + 14}" width="18" height="10" fill="#FDE68A" opacity="0.16"/>` +
          `<rect x="${x + 18}" y="${y + 14}" width="2" height="22" fill="#78350F"/>` +
          `<rect x="${x + 92}" y="${floorY - 12}" width="8" height="12" fill="#EA580C"/>` +
          `<rect x="${x + 90}" y="${floorY - 18}" width="12" height="6" fill="#22C55E"/>`
        : ''
    return `<g>${studio}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="#D97706"/></g>`
  }

  if (id === 'enchanted-forest') {
    const woods =
      s >= 3
        ? `<rect x="${x + 6}" y="${y + 12}" width="12" height="${floorY - y - 12}" fill="#052E16"/>` +
          `<rect x="${x + 96}" y="${y + 8}" width="14" height="${floorY - y - 8}" fill="#052E16"/>` +
          `<rect x="${x + 14}" y="${floorY - 12}" width="4" height="12" fill="#DCFCE7"/>` +
          `<rect x="${x + 10}" y="${floorY - 18}" width="12" height="6" fill="#22D3EE"/>` +
          `<rect x="${x + 13}" y="${floorY - 16}" width="2" height="2" fill="#FFFFFF"/>` +
          `<rect x="${x + 88}" y="${floorY - 10}" width="4" height="10" fill="#F3E8FF"/>` +
          `<rect x="${x + 85}" y="${floorY - 15}" width="10" height="5" fill="#A855F7"/>` +
          `<rect x="${x + 56}" y="${y + 22}" width="3" height="3" fill="#6EE7B7"/>`
        : ''
    return `<g>${woods}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="#10B981"/></g>`
  }

  if (id === 'arcade') {
    const cab =
      s >= 3
        ? `<rect x="${x + 86}" y="${floorY - 40}" width="24" height="40" fill="#1E1B4B"/>` +
          `<rect x="${x + 88}" y="${floorY - 38}" width="20" height="6" fill="#F43F5E"/>` +
          `<rect x="${x + 89}" y="${floorY - 30}" width="18" height="14" fill="#0EA5E9"/>` +
          `<rect x="${x + 91}" y="${floorY - 28}" width="14" height="10" fill="#082F49"/>` +
          `<rect x="${x + 94}" y="${floorY - 24}" width="4" height="4" fill="#FACC15"/>` +
          `<rect x="${x + 88}" y="${floorY - 14}" width="20" height="3" fill="#22D3EE"/>` +
          `<rect x="${x + 12}" y="${y + 12}" width="18" height="6" fill="#22C55E" opacity="0.25"/>` +
          `<rect x="${x + 14}" y="${y + 14}" width="14" height="2" fill="#4ADE80"/>`
        : ''
    const grid =
      s >= 3
        ? `<rect x="${x}" y="${floorY + 5}" width="${w}" height="1" fill="#F43F5E" opacity="0.5"/>` +
          [0, 1, 2, 3, 4, 5, 6]
            .map((i) => `<rect x="${x + 6 + i * 17}" y="${floorY}" width="1" height="${floorH}" fill="#F43F5E" opacity="0.45"/>`)
            .join('')
        : ''
    return `<g>${cab}<rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="#0C0A1E"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="${t.ground}"/>${grid}</g>`
  }

  if (theme.lcd) {
    let d = ''
    const step = s >= 3 ? 6 : 3
    const sz = s >= 3 ? 3 : 1
    for (let gx = x + 1; gx < x + w; gx += step) {
      d += `M${gx} ${floorY + sz}h${sz}v${sz}h${-sz}z`
    }
    return `<g><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="${t.ground}"/><path d="${d}" fill="${t.ground}"/></g>`
  }

  return `<g><rect x="${x}" y="${floorY}" width="${w}" height="${floorH}" fill="${t.ground}" opacity="0.55"/><rect x="${x}" y="${floorY}" width="${w}" height="${s >= 3 ? 2 : 1}" fill="${t.ground}"/></g>`
}

type FestivalSkin = {
  sky: string
  ground: string
  groundTop: string
  border: string
  label: string
  renderScene: (x: number, y: number, w: number, h: number, floorY: number, mono: boolean, muted: string) => string
}

const p = (x: number, y: number, dx: number, dy: number, pw: number, ph: number, fill: string, mono: boolean, muted: string) =>
  `<rect x="${x + dx}" y="${y + dy}" width="${pw}" height="${ph}" fill="${mono ? muted : fill}"/>`

const FESTIVAL_SKINS: Record<FestivalId, FestivalSkin> = {
  christmas: {
    sky: '#0E243C',
    ground: '#E2E8F0',
    groundTop: '#FFFFFF',
    border: '#DC2626',
    label: 'CHRISTMAS',
    renderScene: (x, y, w, _h, floorY, m, mt) =>
      // Top fairy light garland
      `<rect x="${x}" y="${y + 3}" width="${w}" height="2" fill="${m ? mt : '#14532D'}"/>` +
      [8, 26, 44, 62, 80, 98].map((lx, i) =>
        p(x, y, lx, 5, 5, 5, ['#EF4444', '#FACC15', '#22C55E', '#38BDF8'][i % 4], m, mt) +
        p(x, y, lx + 1, 6, 2, 2, '#FFFFFF', m, mt)
      ).join('') +
      // Snow drifts on floor
      p(x, floorY, 0, -5, 28, 5, '#F8FAFC', m, mt) +
      p(x, floorY, 6, -8, 16, 3, '#FFFFFF', m, mt) +
      p(x, floorY, 82, -4, 34, 4, '#F1F5F9', m, mt) +
      // Layered pine tree with star & ornaments on right
      p(x, floorY, 96, -12, 6, 12, '#78350F', m, mt) +
      p(x, floorY, 84, -22, 30, 12, '#14532D', m, mt) +
      p(x, floorY, 87, -34, 24, 14, '#15803D', m, mt) +
      p(x, floorY, 90, -44, 18, 12, '#16A34A', m, mt) +
      p(x, floorY, 94, -52, 10, 10, '#22C55E', m, mt) +
      p(x, floorY, 96, -58, 6, 6, '#FACC15', m, mt) +
      p(x, floorY, 91, -28, 4, 4, '#EF4444', m, mt) +
      p(x, floorY, 103, -20, 4, 4, '#38BDF8', m, mt) +
      p(x, floorY, 98, -38, 4, 4, '#FDE047', m, mt) +
      p(x, floorY, 93, -18, 4, 4, '#F472B6', m, mt),
  },
  lunar_new_year: {
    sky: '#3B0A10',
    ground: '#7F1D1D',
    groundTop: '#FACC15',
    border: '#F59E0B',
    label: 'TET',
    renderScene: (x, y, _w, _h, floorY, m, mt) =>
      // Twin large hanging red & gold lanterns with tassels
      p(x, y, 11, 0, 2, 8, '#FACC15', m, mt) +
      p(x, y, 5, 8, 14, 16, '#DC2626', m, mt) +
      p(x, y, 7, 10, 10, 12, '#EF4444', m, mt) +
      p(x, y, 7, 7, 10, 3, '#FACC15', m, mt) +
      p(x, y, 7, 24, 10, 3, '#FACC15', m, mt) +
      p(x, y, 10, 27, 4, 7, '#F59E0B', m, mt) +
      p(x, y, 101, 0, 2, 8, '#FACC15', m, mt) +
      p(x, y, 95, 8, 14, 16, '#DC2626', m, mt) +
      p(x, y, 97, 10, 10, 12, '#EF4444', m, mt) +
      p(x, y, 97, 7, 10, 3, '#FACC15', m, mt) +
      p(x, y, 97, 24, 10, 3, '#FACC15', m, mt) +
      p(x, y, 100, 27, 4, 7, '#F59E0B', m, mt) +
      // Gold coin sparkles & apricot blossoms
      p(x, y, 36, 12, 4, 4, '#FDE047', m, mt) +
      p(x, y, 78, 16, 4, 4, '#FDE047', m, mt) +
      p(x, floorY, 92, -6, 6, 6, '#FACC15', m, mt) +
      p(x, floorY, 94, -4, 2, 2, '#7F1D1D', m, mt) +
      p(x, floorY, 100, -10, 6, 6, '#FDE047', m, mt) +
      p(x, floorY, 102, -8, 2, 2, '#7F1D1D', m, mt),
  },
  halloween: {
    sky: '#1E0F35',
    ground: '#110B1F',
    groundTop: '#EA580C',
    border: '#F97316',
    label: 'HALLOWEEN',
    renderScene: (x, y, _w, _h, floorY, m, mt) =>
      // Large pale moon + bat silhouettes
      p(x, y, 80, 10, 22, 22, '#FEF08A', m, mt) +
      p(x, y, 84, 6, 14, 30, '#FEF08A', m, mt) +
      p(x, y, 76, 14, 30, 14, '#FDE047', m, mt) +
      p(x, y, 12, 16, 14, 3, '#0F0A1A', m, mt) + p(x, y, 17, 13, 4, 6, '#0F0A1A', m, mt) +
      p(x, y, 36, 26, 10, 2, '#0F0A1A', m, mt) + p(x, y, 40, 24, 2, 4, '#0F0A1A', m, mt) +
      // Glowing jack-o'-lantern pumpkin on right
      p(x, floorY, 95, -24, 4, 5, '#166534', m, mt) +
      p(x, floorY, 85, -19, 24, 19, '#EA580C', m, mt) +
      p(x, floorY, 82, -16, 30, 13, '#F97316', m, mt) +
      p(x, floorY, 87, -14, 5, 5, '#FEF08A', m, mt) +
      p(x, floorY, 101, -14, 5, 5, '#FEF08A', m, mt) +
      p(x, floorY, 88, -6, 18, 3, '#FDE047', m, mt) +
      p(x, floorY, 92, -6, 3, 2, '#EA580C', m, mt) +
      p(x, floorY, 99, -6, 3, 2, '#EA580C', m, mt),
  },
  valentine: {
    sky: '#3D0E26',
    ground: '#5C1637',
    groundTop: '#F472B6',
    border: '#EC4899',
    label: 'VALENTINE',
    renderScene: (x, y, _w, _h, _floorY, m, mt) =>
      // Large & small layered pixel hearts
      p(x, y, 8, 12, 6, 6, '#FB7185', m, mt) + p(x, y, 18, 12, 6, 6, '#FB7185', m, mt) +
      p(x, y, 6, 16, 20, 6, '#F43F5E', m, mt) + p(x, y, 9, 22, 14, 5, '#E11D48', m, mt) +
      p(x, y, 13, 27, 6, 4, '#BE123C', m, mt) +
      p(x, y, 88, 20, 5, 5, '#F9A8D4', m, mt) + p(x, y, 96, 20, 5, 5, '#F9A8D4', m, mt) +
      p(x, y, 87, 23, 15, 5, '#EC4899', m, mt) + p(x, y, 90, 28, 9, 4, '#DB2777', m, mt) +
      p(x, y, 93, 32, 3, 3, '#BE185D', m, mt) +
      p(x, y, 52, 10, 4, 4, '#FBCFE8', m, mt) + p(x, y, 58, 10, 4, 4, '#FBCFE8', m, mt) +
      p(x, y, 52, 13, 10, 4, '#F472B6', m, mt) + p(x, y, 55, 17, 4, 3, '#EC4899', m, mt),
  },
  mid_autumn: {
    sky: '#0E1838',
    ground: '#1E293B',
    groundTop: '#F59E0B',
    border: '#F59E0B',
    label: 'MID AUTUMN',
    renderScene: (x, y, _w, _h, _floorY, m, mt) =>
      // Giant glowing harvest moon with craters
      p(x, y, 76, 10, 28, 28, '#FDE047', m, mt) +
      p(x, y, 82, 4, 16, 40, '#FDE047', m, mt) +
      p(x, y, 70, 16, 40, 16, '#FACC15', m, mt) +
      p(x, y, 82, 16, 6, 6, '#F59E0B', m, mt) +
      p(x, y, 94, 24, 5, 5, '#F59E0B', m, mt) +
      // Glowing paper lantern on left
      p(x, y, 13, 0, 2, 10, '#FDE047', m, mt) +
      p(x, y, 6, 10, 16, 18, '#EA580C', m, mt) +
      p(x, y, 9, 13, 10, 12, '#FEF08A', m, mt) +
      p(x, y, 11, 28, 6, 3, '#F59E0B', m, mt),
  },
  new_year: {
    sky: '#091124',
    ground: '#172554',
    groundTop: '#FACC15',
    border: '#FACC15',
    label: 'NEW YEAR',
    renderScene: (x, y, _w, _h, _floorY, m, mt) =>
      // Big golden & cyan firework bursts
      p(x, y, 18, 16, 4, 4, '#FFFFFF', m, mt) +
      p(x, y, 10, 16, 4, 4, '#FDE047', m, mt) + p(x, y, 26, 16, 4, 4, '#FDE047', m, mt) +
      p(x, y, 18, 8, 4, 4, '#FACC15', m, mt) + p(x, y, 18, 24, 4, 4, '#FACC15', m, mt) +
      p(x, y, 11, 9, 3, 3, '#F59E0B', m, mt) + p(x, y, 26, 9, 3, 3, '#F59E0B', m, mt) +
      p(x, y, 11, 24, 3, 3, '#F59E0B', m, mt) + p(x, y, 26, 24, 3, 3, '#F59E0B', m, mt) +
      p(x, y, 92, 22, 4, 4, '#FFFFFF', m, mt) +
      p(x, y, 84, 22, 4, 4, '#38BDF8', m, mt) + p(x, y, 100, 22, 4, 4, '#38BDF8', m, mt) +
      p(x, y, 92, 14, 4, 4, '#EC4899', m, mt) + p(x, y, 92, 30, 4, 4, '#EC4899', m, mt) +
      p(x, y, 85, 15, 3, 3, '#A855F7', m, mt) + p(x, y, 100, 15, 3, 3, '#A855F7', m, mt),
  },
  easter: {
    sky: '#D8F3DC',
    ground: '#52B788',
    groundTop: '#74C69D',
    border: '#40916C',
    label: 'EASTER',
    renderScene: (x, y, _w, _h, floorY, m, mt) =>
      // Two painted pastel Easter eggs on the grass
      p(x, floorY, 88, -22, 14, 6, '#F9A8D4', m, mt) +
      p(x, floorY, 85, -16, 20, 8, '#FEF08A', m, mt) +
      p(x, floorY, 85, -8, 20, 8, '#93C5FD', m, mt) +
      p(x, floorY, 89, -13, 3, 3, '#EC4899', m, mt) +
      p(x, floorY, 97, -11, 3, 3, '#A855F7', m, mt) +
      p(x, floorY, 6, -15, 12, 4, '#C4B5FD', m, mt) +
      p(x, floorY, 4, -11, 16, 6, '#FBCFE8', m, mt) +
      p(x, floorY, 4, -5, 16, 5, '#6EE7B7', m, mt) +
      p(x, y, 14, 12, 20, 6, '#FFFFFF', m, mt) + p(x, y, 18, 9, 12, 4, '#FFFFFF', m, mt),
  },
  star_wars: {
    sky: '#05070E',
    ground: '#1E293B',
    groundTop: '#38BDF8',
    border: '#22C55E',
    label: 'MAY 4TH',
    renderScene: (x, y, _w, _h, floorY, m, mt) =>
      // Death Star sphere & glowing twin sabers
      p(x, y, 80, 10, 26, 26, '#64748B', m, mt) +
      p(x, y, 84, 6, 18, 34, '#64748B', m, mt) +
      p(x, y, 76, 14, 34, 18, '#475569', m, mt) +
      p(x, y, 76, 22, 34, 2, '#1E293B', m, mt) +
      p(x, y, 84, 14, 8, 8, '#334155', m, mt) +
      p(x, y, 86, 16, 4, 4, '#1E293B', m, mt) +
      // Glowing green saber on left
      p(x, floorY, 8, -42, 4, 32, '#22C55E', m, mt) +
      p(x, floorY, 9, -40, 2, 28, '#BBF7D0', m, mt) +
      p(x, floorY, 7, -10, 6, 10, '#CBD5E1', m, mt),
  },
  programmer_day: {
    sky: '#051A0D',
    ground: '#052E16',
    groundTop: '#22C55E',
    border: '#22C55E',
    label: 'DEV DAY',
    renderScene: (x, y, _w, _h, _floorY, m, mt) =>
      // Crisp green matrix binary columns
      [8, 22, 86, 100].map((cx, ci) =>
        [0, 14, 28, 42].map((ry, ri) => {
          const isOne = (cx + ry + ci + ri) % 2 === 0
          return isOne
            ? p(x, y, cx + 2, 6 + ry, 3, 10, ri === 3 ? '#BBF7D0' : '#22C55E', m, mt)
            : p(x, y, cx, 6 + ry, 7, 10, ri === 2 ? '#4ADE80' : '#15803D', m, mt) +
              p(x, y, cx + 2, 8 + ry, 3, 6, '#051A0D', m, mt)
        }).join('')
      ).join(''),
  },
  pi_day: {
    sky: '#132238',
    ground: '#1E293B',
    groundTop: '#818CF8',
    border: '#818CF8',
    label: 'PI DAY',
    renderScene: (x, y, _w, _h, _floorY, m, mt) =>
      // Large chalk-white π glyph + subtle chalkboard lines
      p(x, y, 76, 12, 30, 5, '#E0E7FF', m, mt) +
      p(x, y, 81, 17, 6, 22, '#C7D2FE', m, mt) +
      p(x, y, 95, 17, 6, 18, '#C7D2FE', m, mt) +
      p(x, y, 100, 34, 6, 5, '#A5B4FC', m, mt) +
      p(x, y, 10, 14, 18, 2, '#334155', m, mt) +
      p(x, y, 10, 22, 12, 2, '#334155', m, mt),
  },
}

function renderFestivalOverlay(
  festival: FestivalId | 'none' | undefined,
  theme: Theme,
  x: number,
  y: number,
  w: number,
  h: number,
  floorY: number,
): string {
  if (!festival || festival === 'none') return ''
  const skin = FESTIVAL_SKINS[festival]
  if (!skin) return ''
  return skin.renderScene(x, y, w, h, floorY, Boolean(theme.lcd), theme.tokens.textMuted)
}

function renderXpBar(
  x: number,
  y: number,
  w: number,
  h: number,
  pad: number,
  segW: number,
  gap: number,
  frac: number,
  t: Theme['tokens'],
  ghost: boolean,
): string {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(frac) ? frac : 0))
  const n = Math.floor((w - pad * 2 + gap) / (segW + gap))
  const filled = Math.round(clamped * n)
  let on = ''
  let off = ''
  for (let i = 0; i < n; i++) {
    const sx = x + pad + i * (segW + gap)
    const seg = `M${sx} ${y + pad}h${segW}v${h - pad * 2}h${-segW}z`
    if (i < filled) on += seg
    else off += seg
  }
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${t.xpBg}"/><path d="${off}" fill="${t.border}" opacity="0.35"/><path d="${on}" fill="${ghost ? t.textMuted : t.xpFill}"/></g>`
}

export function renderCardBadge(p: BadgeProps): string {
  const uid = p.clipId ?? 'gg-card-clip'
  const theme = effectiveTheme(p.theme, p.mood)
  const t = theme.tokens
  const sp = SPECIES[p.species]
  const ghost = p.mood === 'ghost'
  const rarity = p.rarity ?? sp.rarity
  const special = rarity !== 'common'
  const rc = theme.lcd ? t.border : RARITY[rarity].color
  const rg = theme.lcd ? t.accent : RARITY[rarity].glow
  const level = p.level ?? 1
  const xp = p.xp ?? 0
  const xpMax = Math.max(1, p.xpMax ?? 100)
  const streak = p.streak ?? 0
  const best = p.best ?? streak
  const animate = p.animate !== false
  const showLevel = p.showLevel !== false
  const mood = MOODS.find((m) => m.id === p.mood) ?? MOODS[0]
  const status = p.status ?? DEFAULT_STATUS[p.mood]

  const W = 360
  const H = 140
  const X = 142
  const RIGHT = 348
  const chipFill = ghost ? t.textMuted : t.accent
  const chipText = ghost ? t.surface : t.accentText
  const lvText = `LV ${level}`
  const chipW = 4 + 7 + 4 + textWidth(mood.label) + 5
  const minis = (p.minis ?? []).slice(0, special ? 2 : 3)
  const baseSub = `${sp.lang} · ${p.stage}`
  const candidateSub = p.title ? `${baseSub} · ${p.title}` : baseSub
  const sub = textWidth(candidateSub) <= 206 ? candidateSub : baseSub
  const label = `${sp.name} GitGotchi, ${mood.label}, level ${level}`

  let mx = X
  let pills = ''
  if (special) {
    const rLabel = RARITY[rarity].label
    const w = 4 + 7 + 3 + textWidth(rLabel) + 4
    pills += `<g><rect x="${mx}" y="116" width="${w}" height="13" fill="${rc}"/><path d="${iconPath('star', mx + 4, 119)}" fill="${theme.lcd ? t.surface : '#FFFFFF'}"/>${renderText(rLabel, mx + 14, 119, theme.lcd ? t.surface : '#FFFFFF')}</g>`
    mx += w + 4
  }
  for (const m of minis) {
    const w = textWidth(m) + 8
    pills += `<g><rect x="${mx}" y="116" width="${w}" height="13" fill="${t.xpBg}"/><rect x="${mx}" y="116" width="${w}" height="1" fill="${t.border}" opacity="0.6"/>${renderText(m, mx + 4, 119, t.textPrimary)}</g>`
    mx += w + 4
  }

  const sparkles = special
    ? `<g fill="${rg}">` +
      [[8, 8], [126, 8], [8, 126], [126, 126]]
        .map(([gx, gy]) => `<path d="M${gx + 2} ${gy}h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>`)
        .join('') +
      `</g>`
    : ''

  const moon =
    p.mood === 'nightowl' && !theme.lcd
      ? `<path d="M108 20h6v3h3v9h-3v3h-6v-3h3v-3h3v-3h-3v-3h-3z" fill="${isDark(t.habitat) ? '#FFE9A8' : '#C9B26B'}"/>`
      : ''

  const statsSection = showLevel
    ? `${renderText(lvText, RIGHT - textWidth(lvText, 2), 14, ghost ? t.textMuted : t.textPrimary, 2)}` +
      `${renderText('XP', X, 71, t.textMuted)}` +
      `${renderText(`${xp}/${xpMax}`, RIGHT - textWidth(`${xp}/${xpMax}`), 71, t.textPrimary)}` +
      renderXpBar(X, 81, 206, 10, 2, 6, 1, ghost ? 0 : xp / xpMax, t, ghost) +
      `<path d="${iconPath('flame', X, 100)}" fill="${ghost ? t.textMuted : t.accent}"/>` +
      `${renderText(ghost ? 'STREAK LOST' : `${streak} DAY STREAK`, X + 11, 100, t.textPrimary)}` +
      `${renderText(`BEST ${best}`, RIGHT - textWidth(`BEST ${best}`), 100, t.textMuted)}`
    : `${renderText(status, X, 78, t.textMuted)}`

  const festSkin = p.festival && p.festival !== 'none' ? FESTIVAL_SKINS[p.festival] : null
  const variant = p.variant ?? 'normal'
  const outerBorder =
    !theme.lcd && variant === 'shiny'
      ? '#FACC15'
      : !theme.lcd && variant === 'awakened'
        ? '#22D3EE'
        : !theme.lcd && festSkin
          ? festSkin.border
          : special
            ? rc
            : t.border
  const variantOverlay =
    variant === 'shiny'
      ? `<g opacity="${animate ? '0.95' : '0.85'}">` +
        `<rect x="16" y="18" width="4" height="4" fill="#FEF08A"/>` +
        `<rect x="14" y="20" width="8" height="2" fill="#FACC15"/>` +
        `<rect x="114" y="26" width="4" height="4" fill="#FEF08A"/>` +
        `<rect x="112" y="28" width="8" height="2" fill="#FACC15"/>` +
        `<rect x="108" y="96" width="3" height="3" fill="#FDE047"/>` +
        `<rect x="20" y="102" width="3" height="3" fill="#FDE047"/>` +
        (animate
          ? `<animate attributeName="opacity" values="0.95;0.45;0.95" dur="1.4s" calcMode="discrete" repeatCount="indefinite"/>`
          : '') +
        `</g>`
      : variant === 'awakened'
        ? `<g>` +
          `<rect x="18" y="16" width="104" height="104" fill="none" stroke="${theme.lcd ? t.border : '#22D3EE'}" stroke-width="1" stroke-dasharray="4 4" opacity="0.65"/>` +
          `<rect x="14" y="14" width="6" height="6" fill="${theme.lcd ? t.accent : '#A855F7'}" opacity="0.8"/>` +
          `<rect x="120" y="14" width="6" height="6" fill="${theme.lcd ? t.accent : '#22D3EE'}" opacity="0.8"/>` +
          `<rect x="14" y="120" width="6" height="6" fill="${theme.lcd ? t.accent : '#22D3EE'}" opacity="0.8"/>` +
          `<rect x="120" y="120" width="6" height="6" fill="${theme.lcd ? t.accent : '#A855F7'}" opacity="0.8"/>` +
          (animate
            ? `<animate attributeName="opacity" values="1;0.45;1" dur="1.6s" calcMode="discrete" repeatCount="indefinite"/>`
            : '') +
          `</g>`
        : ''
  const viewportSky = !theme.lcd && festSkin ? festSkin.sky : t.habitat
  const viewportFloor = festSkin
    ? `<rect x="12" y="118" width="116" height="10" fill="${theme.lcd ? t.ground : festSkin.ground}"/>` +
      `<rect x="12" y="118" width="116" height="2" fill="${theme.lcd ? t.ground : festSkin.groundTop}"/>`
    : renderScenery(theme, 12, 12, 116, 116, 118, 3)

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img" aria-label="${escapeXml(label)}">` +
    `<title>${escapeXml(`${sp.name} · ${mood.label} · LV ${level}`)}</title>` +
    `<path d="${notched(0, 0, W, H, 2)}" fill="${outerBorder}"/>` +
    `<path d="${notched(2, 2, W - 4, H - 4, 2)}" fill="${t.surface}"/>` +
    (special ? `<path d="${notched(4.5, 4.5, W - 9, H - 9, 2)}" fill="none" stroke="${rg}" stroke-width="1" stroke-dasharray="2 2" opacity="0.7"/>` : '') +
    `<path d="${notched(10, 10, 120, 120, 2)}" fill="${outerBorder}"/>` +
    `<clipPath id="${uid}"><path d="${notched(12, 12, 116, 116, 1)}"/></clipPath>` +
    `<g clip-path="url(#${uid})">` +
    `<rect x="12" y="12" width="116" height="116" fill="${viewportSky}"/>` +
    viewportFloor +
    renderFestivalOverlay(p.festival, theme, 12, 12, 116, 116, 118) +
    renderWeather(p.weather ?? 'none', theme, 22, 28, 3, animate) +
    variantOverlay +
    moon +
    renderPetArt(p.species, p.stage, p.mood, p.accessory ?? 'none', theme, 22, 28, 3, animate) +
    `</g>` +
    sparkles +
    renderText(sp.name, X, 14, t.textPrimary, 2) +
    renderText(sub, X, 34, t.textMuted) +
    `<rect x="${X}" y="46" width="${chipW}" height="15" fill="${chipFill}"/>` +
    `<path d="${iconPath(p.mood, X + 4, 50)}" fill="${chipText}"/>` +
    renderText(mood.label, X + 15, 50, chipText) +
    (showLevel ? renderText(status, X + chipW + 6, 50, t.textMuted) : '') +
    statsSection +
    `<rect x="${X}" y="111" width="206" height="1" fill="${t.border}" opacity="0.8"/>` +
    pills +
    `</svg>`
  )
}

export function renderCompactBadge(p: BadgeProps): string {
  const uid = p.clipId ?? 'gg-compact-clip'
  const theme = effectiveTheme(p.theme, p.mood)
  const t = theme.tokens
  const sp = SPECIES[p.species]
  const ghost = p.mood === 'ghost'
  const rarity = p.rarity ?? sp.rarity
  const special = rarity !== 'common'
  const rc = theme.lcd ? t.border : RARITY[rarity].color
  const mood = MOODS.find((m) => m.id === p.mood) ?? MOODS[0]
  const level = p.level ?? 1
  const xp = p.xp ?? 0
  const xpMax = Math.max(1, p.xpMax ?? 100)
  const animate = p.animate !== false

  const W = 220
  const H = 40
  const X = 44
  const lv = `LV${level}`
  const nameW = textWidth(sp.name)
  const chipW = 3 + 7 + 3 + textWidth(mood.label) + 3
  const streak = ghost ? '0D' : `${p.streak ?? 0}D`
  const sw = 7 + 3 + textWidth(streak)
  const label = `${sp.name} GitGotchi, ${mood.label}, level ${level}`

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img" aria-label="${escapeXml(label)}">` +
    `<title>${escapeXml(`${sp.name} · ${mood.label} · LV ${level}`)}</title>` +
    `<path d="${notched(0, 0, W, H, 2)}" fill="${special ? rc : t.border}"/>` +
    `<path d="${notched(2, 2, W - 4, H - 4, 1)}" fill="${t.surface}"/>` +
    `<clipPath id="${uid}"><rect x="4" y="4" width="32" height="32"/></clipPath>` +
    `<g clip-path="url(#${uid})">` +
    `<rect x="4" y="4" width="32" height="32" fill="${t.habitat}"/>` +
    renderScenery(theme, 4, 4, 32, 32, 34, 1) +
    renderPetArt(p.species, p.stage, p.mood, p.accessory ?? 'none', theme, 4, 4, 1, animate) +
    `</g>` +
    `<rect x="38" y="4" width="1" height="32" fill="${t.border}" opacity="0.8"/>` +
    renderText(sp.name, X, 8, t.textPrimary) +
    `<rect x="${X + nameW + 5}" y="6" width="${chipW}" height="11" fill="${ghost ? t.textMuted : t.accent}"/>` +
    `<path d="${iconPath(p.mood, X + nameW + 8, 8)}" fill="${ghost ? t.surface : t.accentText}"/>` +
    renderText(mood.label, X + nameW + 18, 8, ghost ? t.surface : t.accentText) +
    (special ? `<path d="${iconPath('star', 214 - textWidth(lv) - 10, 8)}" fill="${rc}"/>` : '') +
    renderText(lv, 214 - textWidth(lv), 8, t.textPrimary) +
    renderXpBar(X, 23, 137, 9, 1, 3, 1, ghost ? 0 : xp / xpMax, t, ghost) +
    `<path d="${iconPath('flame', 214 - sw, 24)}" fill="${ghost ? t.textMuted : t.accent}"/>` +
    renderText(streak, 214 - textWidth(streak), 24, t.textPrimary) +
    `</svg>`
  )
}

export function renderBadge(props: BadgeProps): string {
  return props.layout === 'compact' ? renderCompactBadge(props) : renderCardBadge(props)
}
