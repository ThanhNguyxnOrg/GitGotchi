import type { ActivityEvent } from '../domain/mood'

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
        }>
      }>
      listLanguages: (args: { owner: string; repo: string }) => Promise<{ data: Record<string, number> }>
      listForks: (args: {
        owner: string
        repo: string
        per_page: number
      }) => Promise<{ data: Array<{ owner?: { login: string } }> }>
    }
    search: {
      commits: (args: { q: string; per_page: number }) => Promise<{ data: { total_count: number } }>
      issuesAndPullRequests: (args: { q: string; per_page: number }) => Promise<{ data: { total_count: number } }>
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
  closedIssues: number
  totalStarsReceived: number
  activeReposCount: number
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

export async function fetchUserSnapshot(octokit: OctokitLike, username: string): Promise<GitHubUserSnapshot> {
  // 1. Public activity events (for mood & streak)
  const { data: events } = await octokit.rest.activity.listPublicEventsForUser({
    username,
    per_page: 100,
  })

  // 2. Repositories — exclude forks & archived, weight languages by actual bytes
  const { data: allRepos } = await octokit.rest.repos.listForUser({
    username,
    sort: 'updated',
    per_page: 30,
  })
  const ownRepos = allRepos.filter((r) => !r.fork && !r.archived)
  const totalStarsReceived = ownRepos.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0)
  const activeReposCount = ownRepos.length

  const languageBytes: Record<string, number> = {}
  // Limit byte-level calls to the 12 most recently updated own repos to protect rate limits
  const sampleRepos = ownRepos.slice(0, 12)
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
  const languagesCount = Object.keys(languageBytes).length

  // 3. Total commits & closed issues (graceful fallback if search API is rate-limited)
  let totalCommits = events.filter((e) => e.type === 'PushEvent').length
  try {
    const res = await octokit.rest.search.commits({ q: `author:${username}`, per_page: 1 })
    totalCommits = Math.max(totalCommits, res.data.total_count ?? 0)
  } catch {
    // keep fallback count
  }

  let closedIssues = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `author:${username} type:issue is:closed`,
      per_page: 1,
    })
    closedIssues = res.data.total_count ?? 0
  } catch {
    // optional
  }

  let mergedPrs = 0
  try {
    const res = await octokit.rest.search.issuesAndPullRequests({
      q: `author:${username} type:pr is:merged`,
      per_page: 1,
    })
    mergedPrs = res.data.total_count ?? 0
  } catch {
    // optional
  }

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
    closedIssues,
    totalStarsReceived,
    activeReposCount,
    isStarredOrForked,
  }
}
