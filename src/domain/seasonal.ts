import type { Accessory, Weather } from '../sprites/core'

export type SeasonalEvent = {
  id:
    | 'new_year'
    | 'lunar_new_year'
    | 'valentine'
    | 'pi_day'
    | 'easter'
    | 'star_wars'
    | 'programmer_day'
    | 'mid_autumn'
    | 'halloween'
    | 'christmas'
  label: string
  accessory: Accessory
  weather: Weather
}

/** Anonymous Gregorian Easter algorithm (accurate for any Gregorian year). */
export function calculateEaster(year: number): { month: number; day: number } {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return { month, day }
}

/** Verified Lunar New Year (Tet) Gregorian dates (month, day). */
const LUNAR_NEW_YEAR_DATES: Record<number, [number, number]> = {
  2024: [2, 10],
  2025: [1, 29],
  2026: [2, 17],
  2027: [2, 6],
  2028: [1, 26],
  2029: [2, 13],
  2030: [2, 3],
  2031: [1, 23],
  2032: [2, 11],
  2033: [1, 31],
  2034: [2, 19],
  2035: [2, 8],
}

/** Verified Mid-Autumn Festival (15th day of 8th lunar month) Gregorian dates. */
const MID_AUTUMN_DATES: Record<number, [number, number]> = {
  2024: [9, 17],
  2025: [10, 6],
  2026: [9, 25],
  2027: [9, 15],
  2028: [10, 3],
  2029: [9, 22],
  2030: [9, 12],
  2031: [10, 1],
  2032: [9, 19],
  2033: [9, 8],
  2034: [9, 27],
  2035: [9, 16],
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

/** Programmer's Day = 256th day of the year (Sep 13, or Sep 12 in leap years). */
export function calculateProgrammersDay(year: number): { month: number; day: number } {
  return { month: 9, day: isLeapYear(year) ? 12 : 13 }
}

function getLocalYMD(date: Date, timezone: string): { year: number; month: number; day: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]))
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
  }
}

export function getSeasonalEvent(date: Date = new Date(), timezone = 'UTC'): SeasonalEvent | null {
  const { year, month, day } = getLocalYMD(date, timezone)

  // New Year (Dec 31 - Jan 2)
  if ((month === 12 && day === 31) || (month === 1 && day <= 2)) {
    return { id: 'new_year', label: 'NEW YEAR', accessory: 'winter', weather: 'stars' }
  }

  // Christmas (Dec 20 - Dec 26)
  if (month === 12 && day >= 20 && day <= 26) {
    return { id: 'christmas', label: 'CHRISTMAS', accessory: 'winter', weather: 'snow' }
  }

  // Halloween (Oct 25 - Oct 31)
  if (month === 10 && day >= 25 && day <= 31) {
    return { id: 'halloween', label: 'HALLOWEEN', accessory: 'autumn', weather: 'fireflies' }
  }

  // Valentine's Day (Feb 13 - Feb 15)
  if (month === 2 && day >= 13 && day <= 15) {
    return { id: 'valentine', label: 'VALENTINE', accessory: 'spring', weather: 'stars' }
  }

  // Pi Day (Mar 14)
  if (month === 3 && day === 14) {
    return { id: 'pi_day', label: 'PI DAY', accessory: 'spring', weather: 'none' }
  }

  // Star Wars Day (May 4)
  if (month === 5 && day === 4) {
    return { id: 'star_wars', label: 'MAY 4TH', accessory: 'none', weather: 'stars' }
  }

  // Programmer's Day (256th day)
  const prog = calculateProgrammersDay(year)
  if (month === prog.month && day === prog.day) {
    return { id: 'programmer_day', label: 'DEV DAY', accessory: 'summer', weather: 'fireflies' }
  }

  // Lunar New Year / Tet (within +/- 2 days)
  const tet = LUNAR_NEW_YEAR_DATES[year]
  if (tet) {
    const target = Date.UTC(year, tet[0] - 1, tet[1])
    const current = Date.UTC(year, month - 1, day)
    const diffDays = Math.abs((current - target) / (1000 * 60 * 60 * 24))
    if (diffDays <= 2) {
      return { id: 'lunar_new_year', label: 'LUNAR NEW YEAR', accessory: 'spring', weather: 'fireflies' }
    }
  }

  // Easter (exact day +/- 1)
  const easter = calculateEaster(year)
  {
    const target = Date.UTC(year, easter.month - 1, easter.day)
    const current = Date.UTC(year, month - 1, day)
    const diffDays = Math.abs((current - target) / (1000 * 60 * 60 * 24))
    if (diffDays <= 1) {
      return { id: 'easter', label: 'EASTER', accessory: 'spring', weather: 'none' }
    }
  }

  // Mid-Autumn Festival (exact day +/- 1)
  const mid = MID_AUTUMN_DATES[year]
  if (mid) {
    const target = Date.UTC(year, mid[0] - 1, mid[1])
    const current = Date.UTC(year, month - 1, day)
    const diffDays = Math.abs((current - target) / (1000 * 60 * 60 * 24))
    if (diffDays <= 1) {
      return { id: 'mid_autumn', label: 'MID AUTUMN', accessory: 'autumn', weather: 'stars' }
    }
  }

  return null
}

/** Ambient fallback weather when no seasonal event overrides it. */
export function defaultWeatherForMood(mood: string, date: Date, timezone: string): Weather {
  if (mood === 'ghost') return 'rain'
  if (mood === 'nightowl') return 'stars'
  if (mood === 'hyper') return 'fireflies'
  const { month } = getLocalYMD(date, timezone)
  if (month === 12 || month === 1 || month === 2) return 'snow'
  return 'none'
}
