import type { ActivityEvent } from '../domain/mood'
import { getSeasonalEvent } from '../domain/seasonal'

export const ACTION_REPO_OWNER = 'ThanhNguyxnOrg'
export const ACTION_REPO_NAME = 'GitGotchi'

export type OctokitLike = {
  rest: {
    activity: {
      listPublicEventsForUser: (args: { username: string; per_page: number }) => Promise<{ data: ActivityEvent[] }>
      listStargazersForRepo: (args: {
        owner: string
        repo: string
        per_page: number
      }) => Promise<{ data: Array<{ login: string }> }>
    }
    repos: {
      listForUser: (args: {
        username: string
        sort: 'updated'
        per_page: number
      }) => Promise<{
        data: Array<{
          name: string
          fork: boolean
          archived: boolean
          language: string | null
          stargazers_count?: number
          pushed_at?: string | null
        }>
      }>
      listLanguages: (args: { owner: string; repo: string }) => Promise<{ data: Record<string, number> }>
      listForks: (args: {
        owner: string
        repo: string
        per_page: number
      }) => Promise<{ data: Array<{ owner?: { login: string } }> }>
      listReleases?: (args: {
        owner: string
        repo: string
        per_page: number
      }) => Promise<{ data: Array<{ published_at?: string | null; draft?: boolean }> }>
      getContent?: (args: {
        owner: string
        repo: string
        path: string
      }) => Promise<{ data: Array<{ name: string }> | { name: string } }>
    }
    search: {
      commits: (args: { q: string; per_page: number }) => Promise<{ data: { total_count: number } }>
      issuesAndPullRequests: (args: { q: string; per_page: number }) => Promise<{ data: { total_count: number } }>
    }
    users?: {
      getByUsername: (args: { username: string }) => Promise<{ data: { created_at?: string } }>
    }
  }
}

export type GitHubUserSnapshot = {
  events: ActivityEvent[]
  topLanguage: string
  languagesCount: number
  languageBytes: Record<string, number>
  totalCommits: number
  mergedPrs: number
  externalMergedPrs: number
  maintainedMergedPrs: number
  securityContributions: number
  reviewedPrs: number
  ossComments: number
  releasesCount: number
  isWeekendBuilder: boolean
  detectedStack: string[]
  closedIssues: number
  totalStarsReceived: number
  activeReposCount: number
  accountAgeYears: number
  committedOnFestival: boolean
  isStarredOrForked: boolean
}

export function pickTopLanguage(languageBytes: Record<string, number>): string {
  let bestLang = 'Unknown'
  let bestBytes = 0
  for (const [lang, bytes] of Object.entries(languageBytes)) {
    if (bytes > bestBytes) {
      bestLang = lang
      bestBytes = bytes
    }
  }
  return bestLang
}

export async function fetchUserSnapshot(
  octokit: OctokitLike,
  username: string,
  timezone = 'UTC',
): Promise<GitHubUserSnapshot> {
  // Rolling 365-day window — unlocks are earned AND maintained, never permanent trophies
  const since = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
  const sinceDate = since.toISOString().slice(0, 10)
  const sinceMs = since.getTime()

  // 1. Public activity events (for mood & streak)
  const { data: events } = await octokit.rest.activity.listPublicEventsForUser({
    username,
    per_page: 100,
  })

  // 2. Repositories — exclude forks & archived; rolling 12-month active filter
  const { data: allRepos } = await octokit.rest.repos.listForUser({
    username,
    sort: 'updated',
    per_page: 100,
  })
  const ownRepos = allRepos.filter((r) => !r.fork && !r.archived)
  const activeOwnRepos = ownRepos.filter((r) => {
    if (!r.pushed_at) return false
    const t = Date.parse(r.pushed_at)
    return Number.isFinite(t) && t >= sinceMs
  })
  const totalStarsReceived = activeOwnRepos.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0)
  const activeReposCount = activeOwnRepos.length

  const languageBytes: Record<string, number> = {}
  // Prefer repos pushed within the last 12 months; fallback to all own repos if inactive
  const samplePool = activeOwnRepos.length > 0 ? activeOwnRepos : ownRepos
  const sampleRepos = samplePool.slice(0, 15)
  await Promise.all(
    sampleRepos.map(async (repo) => {
      try {
        const { data: langs } = await octokit.rest.repos.listLanguages({ owner: username, repo: repo.name })
        for (const [lang, bytes] of Object.entries(langs)) {
          languageBytes[lang] = (languageBytes[lang] ?? 0) + bytes
        }
      } catch {
        // Fallback to primary repo language if listLanguages fails
        if (repo.language) {
          languageBytes[repo.language] = (languageBytes[repo.language] ?? 0) + 1
        }
      }
    }),
  )

  const topLanguage = pickTopLanguage(languageBytes)
  const languagesCount = activeOwnRepos.length > 0 ? Object.keys(languageBytes).length : 0

  // 3. Rolling 12-month commits, closed issues & merged PRs
  let totalCommits = events.filter((e) => e.type === 'PushEvent').length
  try {
    const res = await octokit.rest.search.commits({
      q: `author:${username} committer-date:>=${sinceDate}`,
      per_page: 1,
    })
    totalCommits = Math.max(totalCommits, res.data.total_count ?? 0)
  } catch {
    // keep fallback count
  }

  let closedIssues = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `author:${username} type:issue is:closed closed:>=${sinceDate}`,
      per_page: 1,
    })
    closedIssues = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let mergedPrs = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `author:${username} type:pr is:merged merged:>=${sinceDate}`,
      per_page: 1,
    })
    mergedPrs = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let externalMergedPrs = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `author:${username} -user:${username} type:pr is:merged merged:>=${sinceDate}`,
      per_page: 1,
    })
    externalMergedPrs = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let maintainedMergedPrs = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `user:${username} -author:${username} type:pr is:merged merged:>=${sinceDate}`,
      per_page: 1,
    })
    maintainedMergedPrs = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let securityContributions = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `author:${username} (label:security OR "CVE-" OR "GHSA-") updated:>=${sinceDate}`,
      per_page: 1,
    })
    securityContributions = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let reviewedPrs = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `reviewed-by:${username} -author:${username} type:pr updated:>=${sinceDate}`,
      per_page: 1,
    })
    reviewedPrs = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let ossComments = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `commenter:${username} -user:${username} updated:>=${sinceDate}`,
      per_page: 1,
    })
    ossComments = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let releasesCount = 0
  try {
    const releasePool = activeOwnRepos.slice(0, 12)
    const counts = await Promise.all(
      releasePool.map(async (repo) => {
        try {
          const res = await octokit.rest.repos.listReleases?.({ owner: username, repo: repo.name, per_page: 30 })
          if (!res) return 0
          return res.data.filter((rel) => {
            if (rel.draft || !rel.published_at) return false
            const t = Date.parse(rel.published_at)
            return Number.isFinite(t) && t >= sinceMs
          }).length
        } catch {
          return 0
        }
      }),
    )
    releasesCount = counts.reduce((a, b) => a + b, 0)
  } catch {
    // optional
  }

  // Weekend builder check: >= 60% of recent push events (min 6) occurred on Sat/Sun
  const pushDates = events
    .filter((ev) => ev.type === 'PushEvent' && ev.created_at)
    .map((ev) => new Date(ev.created_at!))
  const weekendPushes = pushDates.filter((d) => {
    const day = d.getUTCDay()
    return day === 0 || day === 6
  }).length
  const isWeekendBuilder = pushDates.length >= 6 && weekendPushes / pushDates.length >= 0.6

  // Lightweight config-file detector across top 5 recently active own repos (no guessing from commits)
  const stackSet = new Set<string>()
  const configPool = activeOwnRepos.slice(0, 5)
  await Promise.all(
    configPool.map(async (repo) => {
      try {
        const res = await octokit.rest.repos.getContent?.({ owner: username, repo: repo.name, path: '' })
        if (!res || !Array.isArray(res.data)) return
        const names = new Set(res.data.map((entry) => entry.name.toLowerCase()))
        if (names.has('agents.md') || names.has('claude.md') || names.has('.claude') || names.has('.cursor')) {
          stackSet.add('AI-AGENT')
        }
        if (names.has('mcp.json') || names.has('.mcp.json')) {
          stackSet.add('MCP')
        }
        if (names.has('dockerfile') || names.has('docker-compose.yml') || names.has('docker-compose.yaml') || names.has('compose.yml')) {
          stackSet.add('DEVOPS')
        }
        if (names.has('pubspec.yaml')) {
          stackSet.add('FLUTTER')
        }
        if (names.has('platformio.ini') || names.has('sdkconfig') || names.has('prj.conf')) {
          stackSet.add('EMBEDDED')
        }
        if (
          names.has('playwright.config.ts') ||
          names.has('playwright.config.js') ||
          names.has('vitest.config.ts') ||
          names.has('jest.config.js') ||
          names.has('pytest.ini') ||
          names.has('conftest.py')
        ) {
          stackSet.add('TESTED')
        }
        if (names.has('security.md')) {
          stackSet.add('SECURE')
        }
      } catch {
        // optional
      }
    }),
  )
  const detectedStack = Array.from(stackSet)

  let accountAgeYears = 0
  try {
    const profile = await octokit.rest.users?.getByUsername({ username })
    if (profile?.data?.created_at) {
      const createdMs = Date.parse(profile.data.created_at)
      if (Number.isFinite(createdMs)) {
        accountAgeYears = (Date.now() - createdMs) / (365.25 * 24 * 60 * 60 * 1000)
      }
    }
  } catch {
    // optional
  }

  // Mimic Easter Egg: committed on a global festival day within the last 30 days
  const thirtyDaysAgoMs = Date.now() - 30 * 24 * 60 * 60 * 1000
  const committedOnFestival = events.some((ev) => {
    if (ev.type !== 'PushEvent' || !ev.created_at) return false
    const evDate = new Date(ev.created_at)
    if (evDate.getTime() < thirtyDaysAgoMs) return false
    return getSeasonalEvent(evDate, timezone) !== null
  })

  // 4. Easter Egg check: did user star or fork ThanhNguyxnOrg/GitGotchi?
  let isStarredOrForked = false
  const lowerUser = username.toLowerCase()
  try {
    const { data: stars } = await octokit.rest.activity.listStargazersForRepo({
      owner: ACTION_REPO_OWNER,
      repo: ACTION_REPO_NAME,
      per_page: 100,
    })
    if (stars.some((u) => u.login.toLowerCase() === lowerUser)) {
      isStarredOrForked = true
    } else {
      const { data: forks } = await octokit.rest.repos.listForks({
        owner: ACTION_REPO_OWNER,
        repo: ACTION_REPO_NAME,
        per_page: 100,
      })
      isStarredOrForked = forks.some((f) => f.owner?.login.toLowerCase() === lowerUser)
    }
  } catch {
    isStarredOrForked = false
  }

  return {
    events,
    topLanguage,
    languagesCount,
    languageBytes,
    totalCommits,
    mergedPrs,
    externalMergedPrs,
    maintainedMergedPrs,
    securityContributions,
    reviewedPrs,
    ossComments,
    releasesCount,
    isWeekendBuilder,
    detectedStack,
    closedIssues,
    totalStarsReceived,
    activeReposCount,
    accountAgeYears,
    committedOnFestival,
    isStarredOrForked,
  }
}
