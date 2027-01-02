import fs from 'node:fs'
import path from 'node:path'
import type { SpeciesId, Stage } from '../sprites/core'
import type { SpeciesUnlockContext } from './species'

export type Lineage = 'GUARDIAN' | 'ARCHITECT' | 'SCHOLAR' | 'EXPLORER' | 'PHANTOM' | 'BUILDER'

export type PetMemory = {
  date: string
  event: string
}

export type PetState = {
  version: 1
  username: string
  bestStreak: number
  peakLevel: number
  lifetimeXp: number
  activeLineage: Lineage
  activeTitle: string
  unlockedTitles: string[]
  detectedStack: string[]
  unlockedSpecies: SpeciesId[]
  activeAchievements: string[]
  memories: PetMemory[]
  lastUpdated: string
}

export function resolveActiveAchievements(ctx: SpeciesUnlockContext): string[] {
  const earned: string[] = []
  // Every rule is evaluated independently so higher unlocks NEVER hide lower milestones.
  if (ctx.totalCommits >= 7500 && (ctx.streak ?? 0) >= 30 && ctx.isNightCoder) earned.push('OBLIVION')
  if (ctx.totalCommits >= 5000) earned.push('DRAGON')
  if (ctx.totalCommits >= 2500) earned.push('MECHA')
  if ((ctx.securityContributions ?? 0) >= 5) earned.push('AEGIS')
  if ((ctx.accountAgeYears ?? 0) >= 5 && ctx.totalCommits >= 1000) earned.push('CHRONOS')
  if ((ctx.streak ?? 0) >= 60 && ctx.languagesCount >= 8 && ctx.isNightCoder) earned.push('VOIDMOTH')
  if (ctx.totalCommits >= 3500 && (ctx.streak ?? 0) >= 60) earned.push('SOLARIS')
  if ((ctx.mergedPrs ?? 0) >= 250) earned.push('THUNDER')
  if ((ctx.streak ?? 0) >= 100) earned.push('LEVIATHAN')
  if (ctx.totalStarsReceived >= 1000) earned.push('ASTRAL')
  if ((ctx.externalMergedPrs ?? 0) >= 150) earned.push('WORLDROOT')
  if (ctx.totalStarsReceived >= 500) earned.push('CELESTIAL')
  if (ctx.languagesCount >= 15) earned.push('POLYKING')
  if (ctx.languagesCount >= 12) earned.push('TECHNIDRA')
  if (ctx.languagesCount >= 10) earned.push('HYDRA')
  if (ctx.activeReposCount >= 30) earned.push('KITSUNE')
  if ((ctx.maintainedMergedPrs ?? 0) >= 200 && (ctx.securityContributions ?? 0) >= 2) earned.push('PRIME')
  if ((ctx.maintainedMergedPrs ?? 0) >= 100) earned.push('SENTINEL')
  if ((ctx.maintainedMergedPrs ?? 0) >= 50 && ctx.totalStarsReceived >= 100) earned.push('HELIOS')
  if ((ctx.externalMergedPrs ?? 0) >= 100) earned.push('VALKYRIE')
  if ((ctx.reviewedPrs ?? 0) >= 100) earned.push('ARBITER')
  if ((ctx.ossComments ?? 0) >= 50) earned.push('ORACLE')
  if ((ctx.releasesCount ?? 0) >= 25) earned.push('CAPTAIN')
  if (ctx.closedIssues >= 150) earned.push('GOLEM')
  if (ctx.totalStarsReceived >= 100 && ctx.activeReposCount >= 5) earned.push('GRIFFIN')
  if (ctx.committedOnFestival && ctx.totalCommits >= 500) earned.push('MIMICKING')
  if (ctx.committedOnFestival) earned.push('MIMIC')
  if (ctx.isWeekendBuilder) earned.push('NOMAD')
  if (ctx.isStarredOrForked) earned.push('UNICORN')
  if (ctx.isNightCoder && (ctx.streak ?? 0) >= 7) earned.push('VOID')
  return earned
}

export function resolveLineage(ctx: SpeciesUnlockContext): Lineage {
  if ((ctx.securityContributions ?? 0) >= 5 || (ctx.reviewedPrs ?? 0) >= 100) return 'GUARDIAN'
  if ((ctx.releasesCount ?? 0) >= 25 || (ctx.maintainedMergedPrs ?? 0) >= 100) return 'ARCHITECT'
  if (ctx.languagesCount >= 10 || (ctx.ossComments ?? 0) >= 50) return 'SCHOLAR'
  if ((ctx.externalMergedPrs ?? 0) >= 100 || ctx.isWeekendBuilder) return 'EXPLORER'
  if (ctx.isNightCoder && (ctx.streak ?? 0) >= 7) return 'PHANTOM'
  return 'BUILDER'
}

export function resolveTitle(lineage: Lineage, activeAchievements: string[]): string {
  if (activeAchievements.includes('OBLIVION')) return 'VOID SOVEREIGN'
  if (activeAchievements.includes('AEGIS')) return 'SECURITY WARDEN'
  if (lineage === 'GUARDIAN') return 'OSS GUARDIAN'
  if (lineage === 'ARCHITECT') return 'SYSTEM ARCHITECT'
  if (lineage === 'SCHOLAR') return 'POLYGLOT'
  if (lineage === 'EXPLORER') return 'OSS EXPLORER'
  if (lineage === 'PHANTOM') return 'NIGHT OWL'
  return 'BUILDER'
}

export function loadPetState(statePath: string): PetState | null {
  try {
    if (!fs.existsSync(statePath)) return null
    const raw = JSON.parse(fs.readFileSync(statePath, 'utf8')) as Partial<PetState>
    if (raw.version !== 1 || typeof raw.username !== 'string') return null
    return {
      version: 1,
      username: raw.username,
      bestStreak: Math.max(0, Number(raw.bestStreak ?? 0)),
      peakLevel: Math.max(0, Number(raw.peakLevel ?? 0)),
      lifetimeXp: Math.max(0, Number(raw.lifetimeXp ?? 0)),
      activeLineage: (raw.activeLineage as Lineage) ?? 'BUILDER',
      activeTitle: typeof raw.activeTitle === 'string' ? raw.activeTitle : 'BUILDER',
      unlockedTitles: Array.isArray(raw.unlockedTitles) ? raw.unlockedTitles : [],
      detectedStack: Array.isArray(raw.detectedStack) ? raw.detectedStack : [],
      unlockedSpecies: Array.isArray(raw.unlockedSpecies) ? raw.unlockedSpecies : [],
      activeAchievements: Array.isArray(raw.activeAchievements) ? raw.activeAchievements : [],
      memories: Array.isArray(raw.memories) ? raw.memories.slice(-30) : [],
      lastUpdated: typeof raw.lastUpdated === 'string' ? raw.lastUpdated : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function updatePetState(
  prev: PetState | null,
  input: {
    username: string
    species: SpeciesId
    level: number
    xp: number
    streak: number
    stage: Stage
    lineage: Lineage
    activeTitle?: string
    detectedStack?: string[]
    activeAchievements: string[]
    now: Date
  },
): PetState {
  const dateStr = input.now.toISOString().slice(0, 10)
  const bestStreak = Math.max(prev?.bestStreak ?? 0, input.streak)
  const peakLevel = Math.max(prev?.peakLevel ?? 0, input.level)
  const lifetimeXp = Math.max(prev?.lifetimeXp ?? 0, input.xp)

  const unlockedSet = new Set<SpeciesId>(prev?.unlockedSpecies ?? [])
  const memories: PetMemory[] = [...(prev?.memories ?? [])]

  if (!unlockedSet.has(input.species)) {
    unlockedSet.add(input.species)
    memories.push({ date: dateStr, event: `Unlocked ${input.species} (${input.stage}).` })
  }

  const prevAch = new Set(prev?.activeAchievements ?? [])
  for (const badge of input.activeAchievements) {
    if (!prevAch.has(badge)) {
      memories.push({ date: dateStr, event: `Earned ${badge} achievement.` })
    }
  }

  if (prev && input.streak > prev.bestStreak && input.streak >= 7 && input.streak % 7 === 0) {
    memories.push({ date: dateStr, event: `Reached a new best streak: ${input.streak} days.` })
  }

  const title = input.activeTitle ?? resolveTitle(input.lineage, input.activeAchievements)
  const titlesSet = new Set<string>(prev?.unlockedTitles ?? [])
  titlesSet.add(title)

  return {
    version: 1,
    username: input.username,
    bestStreak,
    peakLevel,
    lifetimeXp,
    activeLineage: input.lineage,
    activeTitle: title,
    unlockedTitles: Array.from(titlesSet),
    detectedStack: input.detectedStack ?? prev?.detectedStack ?? [],
    unlockedSpecies: Array.from(unlockedSet),
    activeAchievements: input.activeAchievements,
    memories: memories.slice(-30),
    lastUpdated: input.now.toISOString(),
  }
}

export function savePetState(statePath: string, state: PetState): void {
  const dir = path.dirname(statePath)
  if (dir && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n', 'utf8')
}
