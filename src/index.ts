import fs from 'node:fs'
import path from 'node:path'
import * as core from '@actions/core'
import * as github from '@actions/github'
import { calculateStreak, evaluateMood } from './domain/mood'
import { defaultWeatherForMood, getSeasonalEvent } from './domain/seasonal'
import { resolveSpecies } from './domain/species'
import { calculateStats } from './domain/stats'
import { fetchUserSnapshot, type OctokitLike } from './github/client'
import { renderBadge, type Layout } from './svg/renderer'
import { normalizeThemeId } from './svg/tokens'

async function run(): Promise<void> {
  try {
    const token = core.getInput('github_token', { required: true })
    const username = core.getInput('username', { required: true })
    const timezone = core.getInput('timezone') || 'UTC'
    const theme = normalizeThemeId(core.getInput('background_theme') || 'minimal-light')
    const layoutRaw = (core.getInput('layout') || 'card').trim().toLowerCase()
    const layout: Layout = layoutRaw === 'compact' ? 'compact' : 'card'
    const showLevel = core.getInput('show_level') !== 'false'
    const seasonalEnabled = core.getInput('seasonal') !== 'false'
    const isStatic = core.getInput('static') === 'true'
    const outputPath = core.getInput('output_path') || 'dist/pet.svg'

    const octokit = github.getOctokit(token) as unknown as OctokitLike
    const now = new Date()

    const snapshot = await fetchUserSnapshot(octokit, username, timezone)
    const moodResult = evaluateMood(snapshot.events, timezone, now)
    const streak = calculateStreak(snapshot.events, timezone, now)
    const isDead = moodResult.mood === 'ghost'

    const stats = calculateStats(snapshot.totalCommits, {
      streak,
      isDead,
      languagesCount: snapshot.languagesCount,
    })

    const species = resolveSpecies({
      topLanguage: snapshot.topLanguage,
      totalCommits: snapshot.totalCommits,
      mergedPrs: snapshot.mergedPrs,
      externalMergedPrs: snapshot.externalMergedPrs,
      maintainedMergedPrs: snapshot.maintainedMergedPrs,
      securityContributions: snapshot.securityContributions,
      reviewedPrs: snapshot.reviewedPrs,
      ossComments: snapshot.ossComments,
      releasesCount: snapshot.releasesCount,
      isWeekendBuilder: snapshot.isWeekendBuilder,
      streak,
      accountAgeYears: snapshot.accountAgeYears,
      committedOnFestival: snapshot.committedOnFestival,
      languagesCount: snapshot.languagesCount,
      closedIssues: snapshot.closedIssues,
      isNightCoder: moodResult.mood === 'nightowl',
      isStarredOrForked: snapshot.isStarredOrForked,
      totalStarsReceived: snapshot.totalStarsReceived,
      activeReposCount: snapshot.activeReposCount,
    })

    const seasonal = seasonalEnabled ? getSeasonalEvent(now, timezone) : null
    const accessory = seasonal?.accessory ?? 'none'
    const weather = seasonal?.weather ?? defaultWeatherForMood(moodResult.mood, now, timezone)

    const minis = seasonal ? [seasonal.label, ...stats.minis].slice(0, 3) : stats.minis

    const svg = renderBadge({
      theme,
      layout,
      species,
      stage: stats.stage,
      mood: moodResult.mood,
      accessory,
      weather,
      festival: seasonal?.id ?? 'none',
      level: stats.level,
      xp: stats.xp,
      xpMax: stats.xpMax,
      streak,
      best: streak,
      status: moodResult.status,
      minis,
      animate: !isStatic,
      showLevel,
    })

    const dir = path.dirname(outputPath)
    if (dir && !fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    fs.writeFileSync(outputPath, svg, 'utf8')

    core.info(
      `Generated ${outputPath} | user=${username} species=${species} mood=${moodResult.mood} stage=${stats.stage} lv=${stats.level} theme=${theme} layout=${layout}`,
    )
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    core.setFailed(message)
  }
}

void run()
