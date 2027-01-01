import fs from 'node:fs'
import path from 'node:path'
import { MOODS, SPECIES_LIST } from '../src/sprites/core'
import { renderBadge } from '../src/svg/renderer'
import { PUBLIC_THEMES } from '../src/svg/tokens'

const outDir = path.resolve('gallery')
fs.mkdirSync(outDir, { recursive: true })

// 1. Theme showcases (card + compact)
for (const theme of PUBLIC_THEMES) {
  const card = renderBadge({
    theme,
    layout: 'card',
    species: theme === 'lcd-retro' ? 'typepup' : theme === 'cyberpunk' ? 'unicorn' : 'byteblob',
    stage: 'adult',
    mood: 'happy',
    level: 18,
    xp: 280,
    xpMax: 400,
    streak: 14,
    best: 31,
    minis: ['100+', '7D'],
    weather: theme === 'nature' ? 'fireflies' : theme === 'synthwave' ? 'stars' : 'none',
    clipId: `gg-theme-${theme}`,
  })
  fs.writeFileSync(path.join(outDir, `theme_${theme}.svg`), card, 'utf8')

  const compact = renderBadge({
    theme,
    layout: 'compact',
    species: 'pysnek',
    stage: 'teen',
    mood: 'happy',
    level: 12,
    xp: 240,
    xpMax: 400,
    streak: 14,
    clipId: `gg-compact-${theme}`,
  })
  fs.writeFileSync(path.join(outDir, `compact_${theme}.svg`), compact, 'utf8')
}

// 2. Mood showcases
for (const m of MOODS) {
  const svg = renderBadge({
    theme: 'minimal-dark',
    layout: 'card',
    species: 'typepup',
    stage: 'adult',
    mood: m.id,
    level: m.id === 'ghost' ? 0 : 16,
    xp: m.id === 'ghost' ? 0 : 210,
    xpMax: 400,
    streak: m.id === 'ghost' ? 0 : 9,
    best: 24,
    weather: m.id === 'ghost' ? 'rain' : m.id === 'nightowl' ? 'stars' : m.id === 'hyper' ? 'fireflies' : 'none',
    clipId: `gg-mood-${m.id}`,
  })
  fs.writeFileSync(path.join(outDir, `mood_${m.id}.svg`), svg, 'utf8')
}

// 3. Accessory showcases
for (const acc of ['winter', 'spring', 'summer', 'autumn'] as const) {
  const svg = renderBadge({
    theme: 'minimal-light',
    layout: 'card',
    species: 'cat',
    stage: 'adult',
    mood: 'happy',
    accessory: acc,
    level: 25,
    xp: 320,
    xpMax: 400,
    streak: 21,
    best: 40,
    weather: acc === 'winter' ? 'snow' : acc === 'autumn' ? 'fireflies' : 'none',
    minis: [acc.toUpperCase()],
    clipId: `gg-acc-${acc}`,
  })
  fs.writeFileSync(path.join(outDir, `acc_${acc}.svg`), svg, 'utf8')
}

// 4. All species previews
for (const sp of SPECIES_LIST) {
  const svg = renderBadge({
    theme: sp.rarity === 'common' ? 'minimal-light' : 'minimal-dark',
    layout: 'card',
    species: sp.id,
    stage: 'adult',
    mood: 'happy',
    level: sp.rarity === 'legendary' ? 88 : sp.rarity === 'epic' ? 42 : 15,
    xp: 260,
    xpMax: 400,
    streak: 14,
    best: 30,
    minis: sp.rarity === 'common' ? ['100+'] : ['SPECIAL'],
    clipId: `gg-sp-${sp.id}`,
  })
  fs.writeFileSync(path.join(outDir, `species_${sp.id}.svg`), svg, 'utf8')
}

console.log(`Generated gallery previews in ${outDir} (${SPECIES_LIST.length} species, ${PUBLIC_THEMES.length} themes, ${MOODS.length} moods).`)
