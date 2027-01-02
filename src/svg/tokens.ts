export type ThemeId =
  | 'minimal-light'
  | 'minimal-dark'
  | 'cyberpunk'
  | 'nature'
  | 'synthwave'
  | 'lcd-retro'
  | 'lcd-retro-inverted'

export type ThemeTokens = {
  surface: string
  habitat: string
  border: string
  textPrimary: string
  textMuted: string
  xpFill: string
  xpBg: string
  accent: string
  accentText: string
  ground: string
}

export type Theme = {
  id: ThemeId
  label: string
  note: string
  /** lcd themes remap every sprite color onto 4 DMG shades */
  lcd?: 'normal' | 'inverted'
  tokens: ThemeTokens
}

export const THEMES: Record<ThemeId, Theme> = {
  'minimal-light': {
    id: 'minimal-light',
    label: 'Minimal Light',
    note: 'Tuned to GitHub light canvas. Default for light READMEs.',
    tokens: {
      surface: '#FFFFFF',
      habitat: '#F6F8FA',
      border: '#D0D7DE',
      textPrimary: '#1F2328',
      textMuted: '#656D76',
      xpFill: '#1F883D',
      xpBg: '#E6EAEF',
      accent: '#0969DA',
      accentText: '#FFFFFF',
      ground: '#D8DEE4',
    },
  },
  'minimal-dark': {
    id: 'minimal-dark',
    label: 'Minimal Dark',
    note: 'Tuned to GitHub dark canvas. Pair via <picture> prefers-color-scheme.',
    tokens: {
      surface: '#0D1117',
      habitat: '#161B22',
      border: '#30363D',
      textPrimary: '#E6EDF3',
      textMuted: '#8D96A0',
      xpFill: '#3FB950',
      xpBg: '#21262D',
      accent: '#58A6FF',
      accentText: '#0D1117',
      ground: '#30363D',
    },
  },
  cyberpunk: {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    note: 'Neon purple shell, cyan XP, magenta accents on near-black.',
    tokens: {
      surface: '#0B0420',
      habitat: '#140A33',
      border: '#B026FF',
      textPrimary: '#F2E9FF',
      textMuted: '#8A7BB8',
      xpFill: '#00F0FF',
      xpBg: '#2A1656',
      accent: '#FF2BD6',
      accentText: '#0B0420',
      ground: '#00F0FF',
    },
  },
  nature: {
    id: 'nature',
    label: 'Nature',
    note: 'Soft meadow greens with a warm marigold accent.',
    tokens: {
      surface: '#F3F7EC',
      habitat: '#E1EED0',
      border: '#7FA35B',
      textPrimary: '#2E3B1F',
      textMuted: '#6B7A55',
      xpFill: '#5FA83A',
      xpBg: '#D3E3BB',
      accent: '#E0892E',
      accentText: '#FFFFFF',
      ground: '#8CBF5E',
    },
  },
  synthwave: {
    id: 'synthwave',
    label: 'Synthwave',
    note: 'Retro sunset: violet night, hot-pink frame, orange XP.',
    tokens: {
      surface: '#1A0B2E',
      habitat: '#2B1055',
      border: '#FF6EC7',
      textPrimary: '#FFF1E6',
      textMuted: '#B794C9',
      xpFill: '#FF9E3D',
      xpBg: '#3A1A5E',
      accent: '#FF3C8E',
      accentText: '#1A0B2E',
      ground: '#FF6EC7',
    },
  },
  'lcd-retro': {
    id: 'lcd-retro',
    label: 'LCD Retro',
    note: 'Strict 4-shade DMG palette. Sprites are remapped by shade role.',
    lcd: 'normal',
    tokens: {
      surface: '#8BAC0F',
      habitat: '#9BBC0F',
      border: '#0F380F',
      textPrimary: '#0F380F',
      textMuted: '#306230',
      xpFill: '#0F380F',
      xpBg: '#9BBC0F',
      accent: '#306230',
      accentText: '#9BBC0F',
      ground: '#306230',
    },
  },
  'lcd-retro-inverted': {
    id: 'lcd-retro-inverted',
    label: 'LCD Retro Inverted',
    note: 'Ghost / Dead state for lcd-retro. Same 4 shades, flipped.',
    lcd: 'inverted',
    tokens: {
      surface: '#306230',
      habitat: '#0F380F',
      border: '#9BBC0F',
      textPrimary: '#9BBC0F',
      textMuted: '#8BAC0F',
      xpFill: '#9BBC0F',
      xpBg: '#0F380F',
      accent: '#8BAC0F',
      accentText: '#0F380F',
      ground: '#8BAC0F',
    },
  },
}

export const PUBLIC_THEMES: ThemeId[] = [
  'minimal-light',
  'minimal-dark',
  'cyberpunk',
  'nature',
  'synthwave',
  'lcd-retro',
]

export function normalizeThemeId(raw: string | undefined): ThemeId {
  const key = (raw ?? 'minimal-light').trim().toLowerCase()
  if (key === 'minimal') return 'minimal-light'
  if (key === 'dark') return 'minimal-dark'
  if (key === 'lcd') return 'lcd-retro'
  if (key in THEMES && key !== 'lcd-retro-inverted') {
    return key as ThemeId
  }
  return 'minimal-light'
}

export const LCD = {
  darkest: '#0F380F',
  dark: '#306230',
  light: '#8BAC0F',
  lightest: '#9BBC0F',
} as const

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythical'

export const RARITY: Record<Rarity, { label: string; color: string; glow: string }> = {
  common: { label: 'COMMON', color: '#8D96A0', glow: '#D0D7DE' },
  rare: { label: 'RARE', color: '#3D8BFF', glow: '#A9CBFF' },
  epic: { label: 'EPIC', color: '#A855F7', glow: '#D9B8FF' },
  legendary: { label: 'LEGENDARY', color: '#F5B400', glow: '#FFE38A' },
  mythical: { label: 'MYTHICAL', color: '#FF3D8E', glow: '#FFA3C7' },
}
