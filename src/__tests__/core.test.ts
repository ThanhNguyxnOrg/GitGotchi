import { describe, expect, it } from 'vitest'
import { calculateStreak, evaluateMood } from '../domain/mood'
import { calculateEaster, calculateProgrammersDay, getSeasonalEvent } from '../domain/seasonal'
import { resolveSpecies } from '../domain/species'
import { resolveActiveAchievements, resolveLineage, updatePetState } from '../domain/state'
import { calculateStats, stageForLevel } from '../domain/stats'
import { pickTopLanguage } from '../github/client'
import { buildGrid, GRID_SIZE, SPECIES_LIST } from '../sprites/core'
import { renderBadge } from '../svg/renderer'
import { normalizeThemeId, PUBLIC_THEMES } from '../svg/tokens'

describe('seasonal calendar', () => {
  it('calculates Easter accurately across multiple years', () => {
    expect(calculateEaster(2025)).toEqual({ month: 4, day: 20 })
    expect(calculateEaster(2026)).toEqual({ month: 4, day: 5 })
    expect(calculateEaster(2027)).toEqual({ month: 3, day: 28 })
    expect(calculateEaster(2028)).toEqual({ month: 4, day: 16 })
  })

  it('calculates Programmer Day (256th day) respecting leap years', () => {
    expect(calculateProgrammersDay(2024)).toEqual({ month: 9, day: 12 })
    expect(calculateProgrammersDay(2025)).toEqual({ month: 9, day: 13 })
    expect(calculateProgrammersDay(2026)).toEqual({ month: 9, day: 13 })
    expect(calculateProgrammersDay(2028)).toEqual({ month: 9, day: 12 })
  })

  it('detects verified Lunar New Year, Mid-Autumn, Christmas, Halloween, and New Year', () => {
    expect(getSeasonalEvent(new Date('2026-02-17T12:00:00Z'))?.id).toBe('lunar_new_year')
    expect(getSeasonalEvent(new Date('2027-02-06T12:00:00Z'))?.id).toBe('lunar_new_year')
    expect(getSeasonalEvent(new Date('2026-09-25T12:00:00Z'))?.id).toBe('mid_autumn')
    expect(getSeasonalEvent(new Date('2026-12-25T12:00:00Z'))?.id).toBe('christmas')
    expect(getSeasonalEvent(new Date('2026-10-31T12:00:00Z'))?.id).toBe('halloween')
    expect(getSeasonalEvent(new Date('2027-01-01T12:00:00Z'))?.id).toBe('new_year')
  })
})

describe('mood & streak', () => {
  it('evaluates ghost when inactive 7+ days or empty events', () => {
    expect(evaluateMood([], 'UTC', new Date('2027-01-01T12:00:00Z')).mood).toBe('ghost')
    expect(
      evaluateMood([{ type: 'PushEvent', created_at: '2026-12-20T12:00:00Z' }], 'UTC', new Date('2027-01-01T12:00:00Z')).mood,
    ).toBe('ghost')
  })

  it('evaluates hyper for 10+ pushes in 24h', () => {
    const now = new Date('2027-01-01T15:00:00Z')
    const events = Array.from({ length: 12 }, (_, i) => ({
      type: 'PushEvent',
      created_at: new Date(now.getTime() - i * 30 * 60 * 1000).toISOString(),
    }))
    expect(evaluateMood(events, 'UTC', now).mood).toBe('hyper')
  })

  it('calculates consecutive daily streak', () => {
    const now = new Date('2027-01-05T12:00:00Z')
    const events = [
      { created_at: '2027-01-05T10:00:00Z' },
      { created_at: '2027-01-04T09:00:00Z' },
      { created_at: '2027-01-03T08:00:00Z' },
      { created_at: '2027-01-01T08:00:00Z' },
    ]
    expect(calculateStreak(events, 'UTC', now)).toBe(3)
  })
})

describe('stats & species', () => {
  it('maps level to evolution stage and preserves lifetime progress when dormant', () => {
    expect(stageForLevel(0)).toBe('egg')
    expect(stageForLevel(5)).toBe('baby')
    expect(stageForLevel(15)).toBe('teen')
    expect(stageForLevel(30)).toBe('adult')
    // Resting/ghost state never wipes lifetime level or XP
    expect(calculateStats(500, { isDead: true }).level).toBe(12)
  })

  it('tracks real best streak, lineage, multi-badges, and memories in state.json', () => {
    const ctx = {
      topLanguage: 'Rust',
      totalCommits: 5200,
      securityContributions: 6,
      reviewedPrs: 120,
      languagesCount: 11,
      closedIssues: 10,
      isNightCoder: false,
      isStarredOrForked: false,
      totalStarsReceived: 0,
      activeReposCount: 5,
      streak: 14,
    }
    const ach = resolveActiveAchievements(ctx)
    expect(ach).toContain('DRAGON')
    expect(ach).toContain('AEGIS')
    expect(ach).toContain('ARBITER')
    expect(resolveLineage(ctx)).toBe('GUARDIAN')

    const s1 = updatePetState(null, {
      username: 'dev',
      species: 'dragon',
      level: 30,
      xp: 12000,
      streak: 21,
      stage: 'adult',
      lineage: 'GUARDIAN',
      activeAchievements: ach,
      now: new Date('2027-01-01T00:00:00Z'),
    })
    const s2 = updatePetState(s1, {
      username: 'dev',
      species: 'rustling',
      level: 30,
      xp: 12000,
      streak: 0,
      stage: 'adult',
      lineage: 'BUILDER',
      activeAchievements: [],
      now: new Date('2027-01-02T00:00:00Z'),
    })
    expect(s2.bestStreak).toBe(21)
    expect(s2.unlockedSpecies).toEqual(['dragon', 'rustling'])
    expect(s2.memories.length).toBeGreaterThanOrEqual(2)
  })

  it('picks top language by bytes and enforces auto-detect unlock priority', () => {
    expect(pickTopLanguage({ CSS: 1000, TypeScript: 50000, Python: 2000 })).toBe('TypeScript')
    expect(
      resolveSpecies({
        topLanguage: 'Python',
        totalCommits: 5000,
        languagesCount: 10,
        closedIssues: 100,
        isNightCoder: true,
        isStarredOrForked: true,
        totalStarsReceived: 200,
        activeReposCount: 20,
      }),
    ).toBe('dragon')
    expect(
      resolveSpecies({
        topLanguage: 'Python',
        totalCommits: 100,
        languagesCount: 2,
        closedIssues: 0,
        isNightCoder: false,
        isStarredOrForked: true,
        totalStarsReceived: 0,
        activeReposCount: 2,
      }),
    ).toBe('unicorn')
    expect(
      resolveSpecies({
        topLanguage: 'Rust',
        totalCommits: 50,
        mergedPrs: 260,
        languagesCount: 1,
        closedIssues: 0,
        isNightCoder: false,
        isStarredOrForked: false,
        totalStarsReceived: 0,
        activeReposCount: 1,
      }),
    ).toBe('thunderbird')
    expect(
      resolveSpecies({
        topLanguage: 'Rust',
        totalCommits: 50,
        streak: 105,
        languagesCount: 1,
        closedIssues: 0,
        isNightCoder: false,
        isStarredOrForked: false,
        totalStarsReceived: 0,
        activeReposCount: 1,
      }),
    ).toBe('leviathan')
    // Breaking streak drops Leviathan back to the language pet
    expect(
      resolveSpecies({
        topLanguage: 'Rust',
        totalCommits: 50,
        streak: 0,
        languagesCount: 1,
        closedIssues: 0,
        isNightCoder: false,
        isStarredOrForked: false,
        totalStarsReceived: 0,
        activeReposCount: 1,
      }),
    ).toBe('rustling')
    // One-off late push should NOT override language pet with void_spirit
    expect(
      resolveSpecies({
        topLanguage: 'Rust',
        totalCommits: 50,
        streak: 1,
        languagesCount: 1,
        closedIssues: 0,
        isNightCoder: true,
        isStarredOrForked: false,
        totalStarsReceived: 0,
        activeReposCount: 1,
      }),
    ).toBe('rustling')
    // Sustained night streak (7+ days) unlocks void_spirit
    expect(
      resolveSpecies({
        topLanguage: 'Rust',
        totalCommits: 50,
        streak: 7,
        languagesCount: 1,
        closedIssues: 0,
        isNightCoder: true,
        isStarredOrForked: false,
        totalStarsReceived: 0,
        activeReposCount: 1,
      }),
    ).toBe('void_spirit')
  })
})

describe('sprites & Camo-safe SVG renderer', () => {
  it('builds a valid 32x32 grid for every species', () => {
    for (const sp of SPECIES_LIST) {
      const { grid } = buildGrid({ species: sp.id, stage: 'adult', mood: 'happy', accessory: 'winter' })
      expect(grid.length).toBe(GRID_SIZE)
      expect(grid.every((row) => row.length === GRID_SIZE)).toBe(true)
    }
  })

  it('normalizes legacy theme aliases', () => {
    expect(normalizeThemeId('minimal')).toBe('minimal-light')
    expect(normalizeThemeId('lcd')).toBe('lcd-retro')
    expect(normalizeThemeId('unknown-theme')).toBe('minimal-light')
  })

  it('renders Camo-safe card and compact SVGs for all public themes', () => {
    for (const theme of PUBLIC_THEMES) {
      for (const layout of ['card', 'compact'] as const) {
        const svg = renderBadge({
          theme,
          layout,
          species: 'unicorn',
          stage: 'adult',
          mood: 'happy',
          level: 12,
          xp: 200,
          xpMax: 400,
          streak: 7,
          minis: ['NEW YEAR'],
        })
        expect(svg.startsWith('<svg ')).toBe(true)
        expect(svg.endsWith('</svg>')).toBe(true)
        expect(svg).not.toMatch(/<script/i)
        expect(svg).not.toMatch(/@import/i)
        expect(svg).not.toMatch(/font-family/i)
        expect(svg).not.toMatch(/figma/i)
      }
    }
  })
})
