export type ThemeId =
  | 'minimal-light'
  | 'minimal-dark'
  | 'cyberpunk'
  | 'nature'
  | 'synthwave'
  | 'lcd-retro'
  | 'lcd-retro-inverted'
  | 'aquarium'
  | 'sakura'
  | 'nebula'
  | 'cozy-workshop'
  | 'enchanted-forest'
  | 'arcade'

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
  aquarium: {
    id: 'aquarium',
    label: 'Aquarium',
    note: 'Deep ocean blue with coral reef, rising bubbles, and sandy seafloor.',
    tokens: {
      surface: '#0B253A',
      habitat: '#082F49',
      border: '#0EA5E9',
      textPrimary: '#E0F2FE',
      textMuted: '#7DD3FC',
      xpFill: '#22D3EE',
      xpBg: '#164E63',
      accent: '#06B6D4',
      accentText: '#042F2E',
      ground: '#E7C99B',
    },
  },
  sakura: {
    id: 'sakura',
    label: 'Sakura',
    note: 'Pastel blossom garden with hanging sakura branches and drifting petals.',
    tokens: {
      surface: '#FFF5F7',
      habitat: '#FCE7F3',
      border: '#F472B6',
      textPrimary: '#500724',
      textMuted: '#9D174D',
      xpFill: '#EC4899',
      xpBg: '#FBCFE8',
      accent: '#DB2777',
      accentText: '#FFFFFF',
      ground: '#86EFAC',
    },
  },
  nebula: {
    id: 'nebula',
    label: 'Nebula',
    note: 'Deep space cosmic clouds with a glowing ringed planet and starfield.',
    tokens: {
      surface: '#120926',
      habitat: '#1B0D3B',
      border: '#A855F7',
      textPrimary: '#F3E8FF',
      textMuted: '#C084FC',
      xpFill: '#38BDF8',
      xpBg: '#2E1065',
      accent: '#E879F9',
      accentText: '#1E1B4B',
      ground: '#3B0764',
    },
  },
  'cozy-workshop': {
    id: 'cozy-workshop',
    label: 'Cozy Workshop',
    note: 'Warm evening desk with amber lamp glow, monitor screen, and wood grain.',
    tokens: {
      surface: '#1E1B18',
      habitat: '#27231E',
      border: '#D97706',
      textPrimary: '#FEF3C7',
      textMuted: '#FCD34D',
      xpFill: '#F59E0B',
      xpBg: '#3F342A',
      accent: '#EA580C',
      accentText: '#FFFBEB',
      ground: '#78350F',
    },
  },
  'enchanted-forest': {
    id: 'enchanted-forest',
    label: 'Enchanted Forest',
    note: 'Emerald twilight woods with glowing mushrooms and dark pine silhouettes.',
    tokens: {
      surface: '#081C15',
      habitat: '#06261A',
      border: '#10B981',
      textPrimary: '#ECFDF5',
      textMuted: '#6EE7B7',
      xpFill: '#34D399',
      xpBg: '#064E3B',
      accent: '#22D3EE',
      accentText: '#022C22',
      ground: '#14532D',
    },
  },
  arcade: {
    id: 'arcade',
    label: 'Arcade',
    note: 'Retro neon game room with arcade cabinet silhouette and glowing grid.',
    tokens: {
      surface: '#0C0A1E',
      habitat: '#140F33',
      border: '#F43F5E',
      textPrimary: '#FEF08A',
      textMuted: '#67E8F9',
      xpFill: '#22C55E',
      xpBg: '#1E1B4B',
      accent: '#F43F5E',
      accentText: '#FFFFFF',
      ground: '#22D3EE',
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
  'aquarium',
  'sakura',
  'nebula',
  'cozy-workshop',
  'enchanted-forest',
  'arcade',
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
