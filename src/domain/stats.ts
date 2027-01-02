import type { Stage } from '../sprites/core'

export type PetStats = {
  totalCommits: number
  level: number
  xp: number
  xpMax: number
  stage: Stage
  minis: string[]
}

export function stageForLevel(level: number): Stage {
  if (level <= 2) return 'egg'
  if (level <= 9) return 'baby'
  if (level <= 24) return 'teen'
  return 'adult'
}

export function calculateStats(
  totalCommits: number,
  options: { streak?: number; isDead?: boolean; languagesCount?: number } = {},
): PetStats {
  const safeCommits = Math.max(0, Math.floor(totalCommits))
  const totalXp = safeCommits * 10
  const xpMax = 400
  const rawLevel = Math.floor(totalXp / xpMax)
  // Rest/Dormant (ghost) NEVER wipes lifetime level, XP, or evolution stage.
  const level = Math.min(999, rawLevel)
  const xp = totalXp % xpMax
  const stage = stageForLevel(level)

  const minis: string[] = []
  if (safeCommits >= 1000) minis.push('1K+')
  else if (safeCommits >= 500) minis.push('500+')
  else if (safeCommits >= 100) minis.push('100+')
  else if (safeCommits >= 1) minis.push('FIRST')

  const streak = options.streak ?? 0
  if (streak >= 30) minis.push('30D')
  else if (streak >= 7) minis.push('7D')

  if ((options.languagesCount ?? 0) >= 5) minis.push('POLY')

  return {
    totalCommits: safeCommits,
    level,
    xp,
    xpMax,
    stage,
    minis: minis.slice(0, 3),
  }
}
