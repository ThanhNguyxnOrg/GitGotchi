import type { Mood } from '../sprites/core'

export type ActivityEvent = {
  type?: string
  created_at?: string
}

export type MoodResult = {
  mood: Mood
  status: string
  commitsLast24h: number
  daysSinceLastEvent: number
}

function getLocalDateParts(date: Date, timezone: string): { hour: number; dayOfWeek: number; dateKey: string } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    weekday: 'short',
  })
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]))
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  const hour = Number(parts.hour) % 24
  return {
    hour,
    dayOfWeek: weekdayMap[parts.weekday] ?? date.getUTCDay(),
    dateKey: `${parts.year}-${parts.month}-${parts.day}`,
  }
}

export function evaluateMood(
  events: ActivityEvent[],
  timezone = 'UTC',
  now: Date = new Date(),
): MoodResult {
  const valid = events
    .filter((e) => typeof e.created_at === 'string' && !Number.isNaN(Date.parse(e.created_at)))
    .map((e) => ({ ...e, date: new Date(e.created_at!) }))
    .sort((a, b) => b.date.getTime() - a.date.getTime())

  if (valid.length === 0) {
    return {
      mood: 'ghost',
      status: 'NO RECENT ACTIVITY',
      commitsLast24h: 0,
      daysSinceLastEvent: 999,
    }
  }

  const latest = valid[0].date
  const msPerHour = 1000 * 60 * 60
  const hoursSince = Math.max(0, (now.getTime() - latest.getTime()) / msPerHour)
  const daysSinceLastEvent = Math.floor(hoursSince / 24)

  const cutoff24h = now.getTime() - 24 * msPerHour
  const commitsLast24h = valid.filter(
    (e) => e.date.getTime() >= cutoff24h && (!e.type || e.type === 'PushEvent'),
  ).length

  const nowLocal = getLocalDateParts(now, timezone)
  const latestLocal = getLocalDateParts(latest, timezone)

  // Priority 1: Ghost (7+ days inactive)
  if (daysSinceLastEvent >= 7) {
    return {
      mood: 'ghost',
      status: `R.I.P. ${daysSinceLastEvent}D`,
      commitsLast24h,
      daysSinceLastEvent,
    }
  }

  // Priority 2: Sleeping (no activity today in local timezone)
  if (latestLocal.dateKey !== nowLocal.dateKey && hoursSince >= 24) {
    return {
      mood: 'sleeping',
      status: `IDLE ${daysSinceLastEvent}D`,
      commitsLast24h,
      daysSinceLastEvent,
    }
  }

  // Priority 3: Hyper (10+ push events/commits in last 24h)
  if (commitsLast24h >= 10) {
    return {
      mood: 'hyper',
      status: `${commitsLast24h} PUSHES 24H`,
      commitsLast24h,
      daysSinceLastEvent,
    }
  }

  // Priority 4: Night Owl (latest activity 00:00-04:59 local time)
  if (latestLocal.hour >= 0 && latestLocal.hour < 5) {
    const hh = String(latestLocal.hour).padStart(2, '0')
    const mm = String(latest.getUTCMinutes()).padStart(2, '0')
    return {
      mood: 'nightowl',
      status: `LAST PUSH ${hh}:${mm}`,
      commitsLast24h,
      daysSinceLastEvent,
    }
  }

  // Priority 5: Weekend Chill (Sat/Sun with light activity)
  const isWeekend = nowLocal.dayOfWeek === 0 || nowLocal.dayOfWeek === 6
  if (isWeekend && commitsLast24h < 3) {
    const dayLabel = nowLocal.dayOfWeek === 0 ? 'SUN' : 'SAT'
    return {
      mood: 'chill',
      status: `${dayLabel} · ${commitsLast24h} PUSH`,
      commitsLast24h,
      daysSinceLastEvent,
    }
  }

  // Priority 6: Happy (default active)
  return {
    mood: 'happy',
    status: commitsLast24h > 0 ? `${commitsLast24h} PUSH 24H` : 'ACTIVE TODAY',
    commitsLast24h,
    daysSinceLastEvent,
  }
}

export function calculateStreak(events: ActivityEvent[], timezone = 'UTC', now: Date = new Date()): number {
  const days = new Set<string>()
  for (const e of events) {
    if (!e.created_at) continue
    const d = new Date(e.created_at)
    if (Number.isNaN(d.getTime())) continue
    days.add(getLocalDateParts(d, timezone).dateKey)
  }
  if (days.size === 0) return 0

  const cursor = new Date(now.getTime())
  const todayKey = getLocalDateParts(cursor, timezone).dateKey
  if (!days.has(todayKey)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }

  let streak = 0
  while (true) {
    const key = getLocalDateParts(cursor, timezone).dateKey
    if (days.has(key)) {
      streak++
      cursor.setUTCDate(cursor.getUTCDate() - 1)
    } else {
      break
    }
  }
  return streak
}
