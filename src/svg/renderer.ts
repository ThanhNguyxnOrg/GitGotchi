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

export type BadgeProps = {
  theme: ThemeId
  species: SpeciesId
  stage: Stage
  mood: Mood
  accessory?: Accessory
  weather?: Weather
  festival?: FestivalId | 'none'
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
])

const SWIMMERS = new Set<SpeciesId>(['whale', 'powershell', 'leviathan', 'octopus'])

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
  const mono = theme.lcd
  const t = theme.tokens
  const tint = (color: string, op: number) =>
    mono ? '' : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity="${op}"/>`
  const px = (dx: number, dy: number, pw: number, ph: number, fill: string) =>
    `<rect x="${x + dx}" y="${y + dy}" width="${pw}" height="${ph}" fill="${mono ? t.textMuted : fill}"/>`

  switch (festival) {
    case 'new_year':
      return (
        tint('#1E293B', 0.14) +
        // Gold & cyan firework bursts
        px(16, 12, 3, 3, '#FDE047') + px(12, 12, 2, 2, '#F59E0B') + px(21, 12, 2, 2, '#F59E0B') +
        px(16, 8, 2, 2, '#FEF08A') + px(16, 17, 2, 2, '#FEF08A') +
        px(94, 18, 3, 3, '#38BDF8') + px(90, 18, 2, 2, '#0EA5E9') + px(99, 18, 2, 2, '#0EA5E9') +
        px(94, 14, 2, 2, '#BAE6FD') + px(94, 23, 2, 2, '#BAE6FD')
      )
    case 'lunar_new_year':
      return (
        tint('#DC2626', 0.12) +
        // Twin hanging red & gold lanterns
        px(10, 0, 2, 6, '#FACC15') + px(6, 6, 10, 12, '#DC2626') + px(7, 8, 8, 8, '#EF4444') +
        px(8, 5, 6, 2, '#FACC15') + px(8, 18, 6, 2, '#FACC15') + px(10, 20, 2, 5, '#FACC15') +
        px(104, 0, 2, 6, '#FACC15') + px(100, 6, 10, 12, '#DC2626') + px(101, 8, 8, 8, '#EF4444') +
        px(102, 5, 6, 2, '#FACC15') + px(102, 18, 6, 2, '#FACC15') + px(104, 20, 2, 5, '#FACC15')
      )
    case 'valentine':
      return (
        tint('#EC4899', 0.11) +
        // Floating pixel hearts
        px(12, 12, 3, 3, '#FB7185') + px(18, 12, 3, 3, '#FB7185') + px(12, 15, 9, 3, '#F43F5E') + px(15, 18, 3, 3, '#E11D48') +
        px(92, 22, 3, 3, '#F9A8D4') + px(98, 22, 3, 3, '#F9A8D4') + px(92, 25, 9, 3, '#EC4899') + px(95, 28, 3, 3, '#DB2777')
      )
    case 'pi_day':
      return (
        tint('#4F46E5', 0.1) +
        // Clean pixel π glyph in top-right corner
        px(88, 10, 18, 3, '#818CF8') +
        px(91, 13, 3, 12, '#818CF8') +
        px(100, 13, 3, 10, '#818CF8') + px(103, 22, 3, 3, '#A5B4FC')
      )
    case 'easter':
      return (
        tint('#10B981', 0.08) +
        // Pastel spotted egg on floor
        px(94, floorY - floorH_egg, 8, 3, '#F9A8D4') +
        px(92, floorY - 12, 12, 3, '#FEF08A') +
        px(92, floorY - 9, 12, 6, '#A7F3D0') +
        px(94, floorY - 3, 8, 3, '#C4B5FD') +
        px(95, floorY - 8, 2, 2, '#F472B6') + px(100, floorY - 6, 2, 2, '#60A5FA')
      )
    case 'star_wars':
      return (
        tint('#0F172A', 0.18) +
        // Twin-star moon & tiny saber glow
        px(92, 10, 14, 14, '#64748B') + px(94, 8, 10, 18, '#64748B') +
        px(95, 13, 4, 4, '#334155') + px(90, 17, 18, 1, '#94A3B8') +
        px(10, floorY - 22, 2, 16, '#22C55E') + px(10, floorY - 6, 2, 6, '#CBD5E1')
      )
    case 'programmer_day':
      return (
        tint('#16A34A', 0.1) +
        // Subtle binary "01" sparks in upper corners
        px(8, 10, 6, 9, '#22C55E') + px(10, 12, 2, 5, '#052E16') + px(18, 10, 2, 9, '#4ADE80') +
        px(94, 14, 2, 9, '#4ADE80') + px(100, 14, 6, 9, '#22C55E') + px(102, 16, 2, 5, '#052E16')
      )
    case 'mid_autumn':
      return (
        tint('#F59E0B', 0.1) +
        // Golden harvest moon + glowing lantern
        px(84, 10, 20, 20, '#FDE047') + px(88, 6, 12, 28, '#FDE047') + px(80, 14, 28, 12, '#FACC15') +
        px(12, 0, 2, 7, '#F59E0B') + px(8, 7, 10, 10, '#F97316') + px(10, 9, 6, 6, '#FEF08A')
      )
    case 'halloween':
      return (
        tint('#7C3AED', 0.12) +
        // Glowing jack-o'-lantern pumpkin on the floor
        px(98, floorY - 17, 3, 3, '#166534') +
        px(92, floorY - 14, 14, 12, '#EA580C') + px(90, floorY - 12, 18, 8, '#F97316') +
        px(94, floorY - 10, 3, 3, '#FDE047') + px(101, floorY - 10, 3, 3, '#FDE047') +
        px(95, floorY - 5, 8, 2, '#FDE047')
      )
    case 'christmas':
      return (
        tint('#38BDF8', 0.09) +
        // String of holiday fairy lights across top edge
        `<rect x="${x}" y="${y + 4}" width="${w}" height="1" fill="${mono ? t.textMuted : '#166534'}"/>` +
        px(10, 5, 4, 4, '#EF4444') + px(28, 5, 4, 4, '#FACC15') + px(46, 5, 4, 4, '#22C55E') +
        px(64, 5, 4, 4, '#38BDF8') + px(82, 5, 4, 4, '#EF4444') + px(100, 5, 4, 4, '#FACC15')
      )
    default:
      return ''
  }
}
const floorH_egg = 15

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
  const sub = `${sp.lang} · ${p.stage}`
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

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img" aria-label="${escapeXml(label)}">` +
    `<title>${escapeXml(`${sp.name} · ${mood.label} · LV ${level}`)}</title>` +
    `<path d="${notched(0, 0, W, H, 2)}" fill="${special ? rc : t.border}"/>` +
    `<path d="${notched(2, 2, W - 4, H - 4, 2)}" fill="${t.surface}"/>` +
    (special ? `<path d="${notched(4.5, 4.5, W - 9, H - 9, 2)}" fill="none" stroke="${rg}" stroke-width="1" stroke-dasharray="2 2" opacity="0.7"/>` : '') +
    `<path d="${notched(10, 10, 120, 120, 2)}" fill="${special ? rc : t.border}"/>` +
    `<clipPath id="${uid}"><path d="${notched(12, 12, 116, 116, 1)}"/></clipPath>` +
    `<g clip-path="url(#${uid})">` +
    `<rect x="12" y="12" width="116" height="116" fill="${t.habitat}"/>` +
    renderScenery(theme, 12, 12, 116, 116, 118, 3) +
    renderFestivalOverlay(p.festival, theme, 12, 12, 116, 116, 118) +
    renderWeather(p.weather ?? 'none', theme, 22, 28, 3, animate) +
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
