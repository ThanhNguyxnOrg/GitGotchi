import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  Github,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { Toaster, toast } from 'sonner'
import {
  ACTION_INPUTS,
  EVOLUTION_STAGES,
  MINI_BADGE_RULES,
  MOOD_PRIORITY_RULES,
  SEASONAL_CATALOG,
  UNLOCK_RULES,
} from '@gitgotchi/domain/metadata'
import { LANGUAGE_TO_SPECIES } from '@gitgotchi/domain/species'
import {
  ACCESSORIES,
  MOODS,
  SPECIES,
  SPECIES_LIST,
  type Accessory,
  type Mood,
  type SpeciesId,
  type Stage,
  type Weather,
} from '@gitgotchi/sprites/core'
import { renderBadge, type Layout, type PetVariant } from '@gitgotchi/svg/renderer'
import { PUBLIC_THEMES, THEMES, type Rarity, type ThemeId } from '@gitgotchi/svg/tokens'
import type { FestivalId } from '@gitgotchi/domain/seasonal'

const STAGES: { id: Stage; label: string }[] = [
  { id: 'egg', label: 'Egg' },
  { id: 'baby', label: 'Baby' },
  { id: 'teen', label: 'Teen' },
  { id: 'adult', label: 'Adult' },
]

const FESTIVALS: Array<{ id: FestivalId | 'none'; label: string; acc: Accessory; weather: Weather }> = [
  { id: 'none', label: 'None', acc: 'none', weather: 'stars' },
  { id: 'new_year', label: 'New Year', acc: 'crown', weather: 'stars' },
  { id: 'lunar_new_year', label: 'Lunar New Year (Tet)', acc: 'crown', weather: 'fireflies' },
  { id: 'valentine', label: "Valentine's Day", acc: 'spring', weather: 'stars' },
  { id: 'pi_day', label: 'Pi Day', acc: 'spring', weather: 'none' },
  { id: 'easter', label: 'Easter', acc: 'bunny', weather: 'none' },
  { id: 'star_wars', label: 'May 4th', acc: 'shades', weather: 'stars' },
  { id: 'programmer_day', label: "Programmer's Day", acc: 'shades', weather: 'fireflies' },
  { id: 'mid_autumn', label: 'Mid-Autumn', acc: 'autumn', weather: 'stars' },
  { id: 'halloween', label: 'Halloween', acc: 'autumn', weather: 'fireflies' },
  { id: 'christmas', label: 'Christmas', acc: 'santa', weather: 'snow' },
]

const WEATHERS: { id: Weather; label: string }[] = [
  { id: 'none', label: 'Clear' },
  { id: 'rain', label: 'Rain' },
  { id: 'snow', label: 'Snow' },
  { id: 'fireflies', label: 'Fireflies' },
  { id: 'stars', label: 'Stars' },
]

const CURATED_COMPACTS: SpeciesId[] = [
  'pysnek',
  'rustling',
  'coffee',
  'whale',
  'blood',
  'astro',
  'vue',
  'gleam',
  'sql',
  'nix',
]

const EVO_CHAPTERS: Array<{
  stage: Stage
  mood: Mood
  level: number
  xp: number
  streak: number
  commits: string
  title: string
  copy: string
}> = [
  {
    stage: 'egg',
    mood: 'sleeping',
    level: 1,
    xp: 40,
    streak: 1,
    commits: '0 commits',
    title: 'Egg',
    copy: 'A fresh profile starts dormant. Add the workflow file and wait for your first push.',
  },
  {
    stage: 'baby',
    mood: 'chill',
    level: 6,
    xp: 180,
    streak: 5,
    commits: '10+ commits',
    title: 'Baby',
    copy: 'Early commits hatch your language pet and start tracking your daily streak.',
  },
  {
    stage: 'teen',
    mood: 'happy',
    level: 18,
    xp: 290,
    streak: 14,
    commits: '50+ commits',
    title: 'Teen',
    copy: 'Consistent pushes unlock badges, weather particles, and sharper expressions.',
  },
  {
    stage: 'adult',
    mood: 'hyper',
    level: 42,
    xp: 360,
    streak: 32,
    commits: '200+ commits',
    title: 'Adult',
    copy: 'Full evolution with seasonal accessories and mythical unlocks ready when you cross milestones.',
  },
]

function getInitialDarkUi(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const saved = window.localStorage.getItem('gitgotchi-theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false
  } catch {
    // ignore storage errors
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

const MATCHER_LANGUAGES = Object.keys(LANGUAGE_TO_SPECIES)

const RARITY_FILTERS: Array<'all' | Rarity> = ['all', 'common', 'rare', 'epic', 'legendary', 'mythical']

type SetupTab = 'workflow' | 'markdown' | 'picture'
type DocsTab = 'unlocks' | 'evolution' | 'moods' | 'seasonal' | 'inputs'
type PageRoute = 'home' | 'playground' | 'themes' | 'roster' | 'journal' | 'docs'

const ROUTES: Array<{ id: PageRoute; label: string; hash: string }> = [
  { id: 'home', label: 'Overview', hash: '#/' },
  { id: 'playground', label: 'Playground', hash: '#/playground' },
  { id: 'themes', label: 'Themes', hash: '#/themes' },
  { id: 'roster', label: 'Roster', hash: '#/roster' },
  { id: 'journal', label: 'Journal', hash: '#/journal' },
  { id: 'docs', label: 'Docs', hash: '#/docs' },
]

function parseRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase()
  if (clean === 'playground') return 'playground'
  if (clean === 'themes') return 'themes'
  if (clean === 'roster') return 'roster'
  if (clean === 'journal') return 'journal'
  if (clean === 'docs' || clean === 'setup') return 'docs'
  return 'home'
}

function tierBadgeClass(tier: string): string {
  if (tier === 'Mythical') return 'badge-mythical'
  if (tier === 'Legendary') return 'badge-legendary'
  if (tier === 'Easter Egg') return 'badge-epic'
  return ''
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.hash) : 'home',
  )
  const [darkUi, setDarkUi] = useState<boolean>(getInitialDarkUi)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mq) return
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem('gitgotchi-theme')) return
      } catch {
        // ignore storage errors
      }
      setDarkUi(e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  function toggleTheme() {
    setDarkUi((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem('gitgotchi-theme', next ? 'dark' : 'light')
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  function navigate(next: PageRoute) {
    window.location.hash = next === 'home' ? '#/' : `#/${next}`
    setRoute(next)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
  const [species, setSpecies] = useState<SpeciesId>('unicorn')
  const [theme, setTheme] = useState<ThemeId>('cyberpunk')
  const [layout, setLayout] = useState<Layout>('card')
  const [mood, setMood] = useState<Mood>('happy')
  const [stage, setStage] = useState<Stage>('adult')
  const [accessory, setAccessory] = useState<Accessory>('none')
  const [festival, setFestival] = useState<FestivalId | 'none'>('none')
  const [variant, setVariant] = useState<PetVariant>('normal')
  const [weather, setWeather] = useState<Weather>('stars')
  const [level, setLevel] = useState(18)
  const [streak, setStreak] = useState(14)
  const [isStatic, setIsStatic] = useState(false)

  const [rarityFilter, setRarityFilter] = useState<'all' | Rarity>('all')
  const [query, setQuery] = useState('')
  const [heroTheme, setHeroTheme] = useState<ThemeId>('cyberpunk')
  const [matcherLang, setMatcherLang] = useState<string>('Python')
  const [docsTab, setDocsTab] = useState<DocsTab>('unlocks')
  const [setupTab, setSetupTab] = useState<SetupTab>('workflow')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [journalState, setJournalState] = useState<{
    username: string
    bestStreak: number
    peakLevel: number
    activeLineage: string
    unlockedSpecies: SpeciesId[]
    activeAchievements: string[]
    memories: Array<{ date: string; event: string }>
  }>({
    username: 'demo-dev',
    bestStreak: 42,
    peakLevel: 28,
    activeLineage: 'GUARDIAN',
    unlockedSpecies: ['pysnek', 'rustling', 'typepup', 'unicorn', 'aegis', 'dragon', 'astro', 'dotnetfox'],
    activeAchievements: ['DRAGON', 'AEGIS', 'ARBITER', 'UNICORN'],
    memories: [
      { date: '2026-10-12', event: 'Unlocked pysnek (adult).' },
      { date: '2026-11-04', event: 'Earned ARBITER achievement.' },
      { date: '2026-12-25', event: 'Unlocked aegis (adult).' },
      { date: '2027-01-01', event: 'Reached a new best streak: 42 days.' },
    ],
  })

  function handleStateUpload(file: File | undefined) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (!parsed || typeof parsed.username !== 'string' || !Array.isArray(parsed.unlockedSpecies)) {
          toast.error('Invalid state.json format')
          return
        }
        setJournalState({
          username: parsed.username,
          bestStreak: Number(parsed.bestStreak ?? 0),
          peakLevel: Number(parsed.peakLevel ?? 0),
          activeLineage: String(parsed.activeLineage ?? 'BUILDER'),
          unlockedSpecies: parsed.unlockedSpecies,
          activeAchievements: Array.isArray(parsed.activeAchievements) ? parsed.activeAchievements : [],
          memories: Array.isArray(parsed.memories) ? parsed.memories : [],
        })
        toast.success(`Loaded journal for ${parsed.username}`)
      } catch {
        toast.error('Could not parse JSON file')
      }
    }
    reader.readAsText(file)
  }

  // Scroll-craft state (Home route only)
  const heroRef = useRef<HTMLElement | null>(null)
  const evoRef = useRef<HTMLElement | null>(null)
  const wipeRef = useRef<HTMLElement | null>(null)
  const railRef = useRef<HTMLElement | null>(null)
  const [evoIdx, setEvoIdx] = useState(0)
  const [evoProgress, setEvoProgress] = useState(0)
  const [wipePct, setWipePct] = useState(46)
  const [wipeManual, setWipeManual] = useState(false)

  useEffect(() => {
    if (route !== 'home') return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reduced) {
      setEvoIdx(3)
      setEvoProgress(1)
      return
    }
    let raf = 0
    const clamp = (v: number) => Math.max(0, Math.min(1, v))
    const update = () => {
      raf = 0
      const vh = window.innerHeight || 1

      if (heroRef.current) {
        const r = heroRef.current.getBoundingClientRect()
        const p = clamp(-r.top / Math.max(r.height, 1))
        heroRef.current.style.setProperty('--hero-p', p.toFixed(4))
      }

      if (evoRef.current) {
        const r = evoRef.current.getBoundingClientRect()
        const span = Math.max(r.height - vh, 1)
        const p = clamp(-r.top / span)
        setEvoProgress(p)
        setEvoIdx(Math.min(3, Math.floor(p * 4)))
      }

      if (wipeRef.current && !wipeManual) {
        const r = wipeRef.current.getBoundingClientRect()
        const p = clamp((vh * 0.85 - r.top) / (vh * 0.75 + r.height * 0.4))
        setWipePct(Math.round(14 + p * 72))
      }

      if (railRef.current) {
        const r = railRef.current.getBoundingClientRect()
        const p = clamp((vh - r.top) / (vh + r.height))
        railRef.current.style.setProperty('--rail-p', p.toFixed(4))
      }
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [route, wipeManual])

  const heroMainSvg = useMemo(
    () =>
      renderBadge({
        theme: heroTheme,
        layout: 'card',
        species: 'unicorn',
        stage: 'adult',
        mood: 'happy',
        level: 42,
        xp: 310,
        xpMax: 400,
        streak: 21,
        best: 48,
        weather: heroTheme === 'cyberpunk' || heroTheme === 'synthwave' ? 'stars' : 'none',
        minis: ['STARRED'],
        animate: true,
        clipId: 'hero-main-clip',
      }),
    [heroTheme],
  )

  const activeEvo = EVO_CHAPTERS[evoIdx]
  const evoSvg = useMemo(
    () =>
      renderBadge({
        theme: darkUi ? 'minimal-dark' : 'minimal-light',
        layout: 'card',
        species: 'pysnek',
        stage: activeEvo.stage,
        mood: activeEvo.mood,
        level: activeEvo.level,
        xp: activeEvo.xp,
        xpMax: 400,
        streak: activeEvo.streak,
        best: Math.max(activeEvo.streak, 12),
        weather: activeEvo.stage === 'adult' ? 'fireflies' : activeEvo.stage === 'teen' ? 'stars' : 'none',
        minis: activeEvo.stage === 'adult' ? ['200+', '30D'] : activeEvo.stage === 'teen' ? ['50+'] : [],
        animate: true,
        clipId: `evo-clip-${activeEvo.stage}`,
      }),
    [activeEvo, darkUi],
  )

  const wipeLightSvg = useMemo(
    () =>
      renderBadge({
        theme: 'minimal-light',
        layout: 'card',
        species: 'rustling',
        stage: 'adult',
        mood: 'happy',
        level: 28,
        xp: 310,
        xpMax: 400,
        streak: 19,
        best: 40,
        minis: ['100+', '7D'],
        animate: false,
        clipId: 'wipe-light-clip',
      }),
    [],
  )

  const wipeDarkSvg = useMemo(
    () =>
      renderBadge({
        theme: 'cyberpunk',
        layout: 'card',
        species: 'rustling',
        stage: 'adult',
        mood: 'hyper',
        level: 28,
        xp: 310,
        xpMax: 400,
        streak: 19,
        best: 40,
        weather: 'stars',
        minis: ['100+', '7D'],
        animate: false,
        clipId: 'wipe-dark-clip',
      }),
    [],
  )

  const matcherSpecies = LANGUAGE_TO_SPECIES[matcherLang] ?? 'cat'
  const matcherSvg = useMemo(
    () =>
      renderBadge({
        theme: darkUi ? 'minimal-dark' : 'minimal-light',
        layout: 'card',
        species: matcherSpecies,
        stage: 'adult',
        mood: 'happy',
        level: 22,
        xp: 290,
        xpMax: 400,
        streak: 14,
        best: 28,
        minis: ['100+', '7D'],
        animate: true,
        clipId: 'matcher-clip',
      }),
    [matcherSpecies, darkUi],
  )

  const liveSvg = useMemo(
    () =>
      renderBadge({
        theme,
        layout,
        species,
        stage,
        mood,
        accessory,
        weather,
        festival,
        variant,
        level: mood === 'ghost' ? 0 : level,
        xp: mood === 'ghost' ? 0 : 280,
        xpMax: 400,
        streak: mood === 'ghost' ? 0 : streak,
        best: Math.max(streak, 24),
        minis: mood === 'ghost' ? ['IDLE'] : ['100+', '7D'],
        animate: !isStatic,
        clipId: 'live-stage-clip',
      }),
    [theme, layout, species, stage, mood, accessory, weather, festival, variant, level, streak, isStatic],
  )

  const yamlSnippet = useMemo(
    () =>
      `name: GitGotchi

on:
  schedule:
    - cron: '0 0 * * *'
  workflow_dispatch:

jobs:
  update-pet:
    permissions:
      contents: write
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: ThanhNguyxnOrg/GitGotchi@v${__APP_VERSION__.split('.')[0]}
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          username: \${{ github.repository_owner }}
          background_theme: '${theme}'
          layout: '${layout}'${isStatic ? "\n          static: 'true'" : ''}
      - run: |
          git config --global user.name 'github-actions[bot]'
          git config --global user.email 'github-actions[bot]@users.noreply.github.com'
          git add dist/pet.svg dist/state.json
          git commit -m "Update GitGotchi" || exit 0
          git push`,
    [theme, layout, species, isStatic],
  )

  const setupCode: Record<SetupTab, string> = {
    workflow: yamlSnippet,
    markdown: `### My Coding Pet\n![GitGotchi](dist/pet.svg)`,
    picture: `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="dist/pet-dark.svg" />\n  <img alt="GitGotchi" src="dist/pet-light.svg" />\n</picture>`,
  }

  const filteredSpecies = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SPECIES_LIST.filter((sp) => {
      if (rarityFilter !== 'all' && sp.rarity !== rarityFilter) return false
      if (!q) return true
      return (
        sp.name.toLowerCase().includes(q) ||
        sp.id.toLowerCase().includes(q) ||
        sp.lang.toLowerCase().includes(q)
      )
    })
  }, [rarityFilter, query])

  async function copyText(text: string, label: string, key: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      toast.success(`Copied ${label}`)
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1400)
    } catch {
      toast.error('Clipboard permission denied')
    }
  }

  function downloadSvg() {
    const blob = new Blob([liveSvg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gitgotchi-${species}-${theme}-${layout}.svg`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Downloaded ${species}.svg`)
  }

  function jumpToPlayground(nextSpecies?: SpeciesId, nextTheme?: ThemeId, nextMood?: Mood) {
    if (nextSpecies) setSpecies(nextSpecies)
    if (nextTheme) setTheme(nextTheme)
    if (nextMood) setMood(nextMood)
    navigate('playground')
    const label = nextSpecies ? SPECIES[nextSpecies].name : nextTheme ?? nextMood ?? 'Updated'
    toast(`Loaded ${label} in Playground`)
  }

  return (
    <div className="app-shell" data-theme={darkUi ? 'dark' : 'light'}>
      <Toaster theme={darkUi ? 'dark' : 'light'} position="bottom-right" richColors duration={2200} />

      <header className="navbar">
        <div className="navbar-inner">
          <a href="#/" className="brand" onClick={(e) => { e.preventDefault(); navigate('home') }}>
            <img src="./logo.png" alt="GitGotchi logo" className="brand-icon" style={{ border: 'none', objectFit: 'contain' }} />
            <span className="brand-name">GitGotchi</span>
            <span className="brand-pill mono">v{__APP_VERSION__}</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {ROUTES.map((r) => (
              <a
                key={r.id}
                href={r.hash}
                data-active={route === r.id}
                aria-current={route === r.id ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(r.id)
                }}
              >
                {r.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
            >
              {darkUi ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a
              className="btn btn-primary"
              href="https://github.com/ThanhNguyxnOrg/GitGotchi"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" key={route} className="page-view">
        {/* HOME / OVERVIEW */}
        {route === 'home' && (
          <>
            {/* Act 1: Dimensional layered hero */}
            <section ref={heroRef} className="hero hero-layered">
              <div className="container hero-grid">
                <div className="hero-lead">
                  <h1>A pixel pet generated from your GitHub.</h1>
                  <p className="hero-copy">
                    GitGotchi reads your top language by bytes, recent commits, and streaks inside
                    GitHub Actions, then renders a 32×32 SVG directly into your profile README.
                    No server, no database, no manual pet override.
                  </p>
                  <div className="hero-ctas">
                    <a
                      href="#/playground"
                      className="btn btn-primary btn-lg"
                      onClick={(e) => { e.preventDefault(); navigate('playground') }}
                    >
                      Open playground
                    </a>
                    <a
                      href="#/roster"
                      className="btn btn-lg"
                      onClick={(e) => { e.preventDefault(); navigate('roster') }}
                    >
                      Browse {SPECIES_LIST.length} species
                    </a>
                  </div>
                  <p className="hero-footnote">
                    MIT licensed, {SPECIES_LIST.length} species, {PUBLIC_THEMES.length} themes, {MOODS.length} live moods, 32×32 grid.
                  </p>
                </div>

                <div className="hero-showcase">
                  <div className="hero-mat">
                    <span className="hero-float hero-float-top mono" aria-hidden="true">32×32 SVG</span>
                    <div className="hero-card-frame" dangerouslySetInnerHTML={{ __html: heroMainSvg }} />
                    <span className="hero-float hero-float-bottom mono" aria-hidden="true">AUTO-DETECT</span>
                  </div>
                  <div className="hero-theme-row" role="group" aria-label="Preview hero theme">
                    {(['cyberpunk', 'minimal-dark', 'lcd-retro', 'synthwave', 'nature'] as ThemeId[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        className="hero-theme-btn"
                        data-active={heroTheme === t}
                        onClick={() => setHeroTheme(t)}
                      >
                        {t === 'minimal-dark' ? 'dark' : t === 'lcd-retro' ? 'lcd' : t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Act 2 (Peak): Sticky scroll-scrubbed evolution stage */}
            <section ref={evoRef} className="evo-track section-bordered">
              <div className="evo-sticky">
                <div className="container evo-grid">
                  <div className="evo-copy-col">
                    <p className="evo-kicker">Scroll to evolve</p>
                    <h2 className="evo-title">{activeEvo.title}</h2>
                    <p className="evo-desc">{activeEvo.copy}</p>
                    <div className="evo-steps" role="group" aria-label="Evolution stages">
                      {EVO_CHAPTERS.map((ch, idx) => (
                        <button
                          key={ch.stage}
                          type="button"
                          className="evo-step-btn"
                          data-active={idx === evoIdx}
                          onClick={() => setEvoIdx(idx)}
                        >
                          <span className="evo-step-name">{ch.title}</span>
                          <span className="evo-step-meta mono">{ch.commits}</span>
                        </button>
                      ))}
                    </div>
                    <div className="evo-progress-track" aria-hidden="true">
                      <div className="evo-progress-fill" style={{ width: `${Math.round(evoProgress * 100)}%` }} />
                    </div>
                  </div>
                  <div className="evo-stage-mat">
                    <div className="evo-card-frame" dangerouslySetInnerHTML={{ __html: evoSvg }} />
                  </div>
                </div>
              </div>
            </section>

            {/* Act 3: Light ↔ Dark theme split reveal */}
            <section ref={wipeRef} className="section section-bordered">
              <div className="container wipe-split">
                <div>
                  <h2 className="section-title-lg">Same stats, different atmosphere</h2>
                  <p className="matcher-copy">
                    GitGotchi renders pure SVGs for both GitHub light and dark themes using the{' '}
                    <code className="mono">&lt;picture&gt;</code> tag. Scroll or drag to compare{' '}
                    <strong>minimal-light</strong> against <strong>cyberpunk</strong>.
                  </p>
                  <label className="wipe-slider-wrap">
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      Reveal split: {wipePct}%
                    </span>
                    <input
                      type="range"
                      className="range-input"
                      min={10}
                      max={90}
                      value={wipePct}
                      onChange={(e) => {
                        setWipeManual(true)
                        setWipePct(Number(e.target.value))
                      }}
                    />
                  </label>
                </div>

                <div className="wipe-frame" aria-label="Theme comparison">
                  <div className="wipe-layer wipe-base" dangerouslySetInnerHTML={{ __html: wipeDarkSvg }} />
                  <div
                    className="wipe-layer wipe-top"
                    style={{ clipPath: `inset(0 ${100 - wipePct}% 0 0)` }}
                    dangerouslySetInnerHTML={{ __html: wipeLightSvg }}
                  />
                  <div className="wipe-divider" style={{ left: `${wipePct}%` }} aria-hidden="true" />
                </div>
              </div>
            </section>

            {/* Act 4: Interactive Language Matcher */}
            <section className="section section-bordered">
              <div className="container matcher-split">
                <div>
                  <h2 className="section-title-lg">Find your language's pet</h2>
                  <p className="matcher-copy">
                    Your pet is picked automatically from your top non-fork language by bytes.
                    Select a language to see what GitGotchi renders for it.
                  </p>
                  <div className="matcher-controls">
                    <select
                      className="select-input matcher-select"
                      value={matcherLang}
                      onChange={(e) => setMatcherLang(e.target.value)}
                      aria-label="Choose a programming language"
                    >
                      {MATCHER_LANGUAGES.map((lang) => (
                        <option key={lang} value={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => jumpToPlayground(matcherSpecies)}
                    >
                      Customize {SPECIES[matcherSpecies].name}
                    </button>
                  </div>
                </div>
                <div className="matcher-mat">
                  <div className="matcher-preview" dangerouslySetInnerHTML={{ __html: matcherSvg }} />
                </div>
              </div>
            </section>

            {/* Act 5: Scroll-linked compact badge pan rail */}
            <section ref={railRef} className="section section-tight section-bordered rail-section">
              <div className="container">
                <div className="strip-head">
                  <h2>Compact 220×40 badges</h2>
                  <a
                    href="#/roster"
                    className="text-link"
                    onClick={(e) => { e.preventDefault(); navigate('roster') }}
                  >
                    View all {SPECIES_LIST.length}
                  </a>
                </div>
              </div>
              <div className="pan-rail-viewport">
                <div className="pan-rail-track">
                  {CURATED_COMPACTS.map((spId) => {
                    const svg = renderBadge({
                      theme: darkUi ? 'minimal-dark' : 'minimal-light',
                      layout: 'compact',
                      species: spId,
                      stage: 'adult',
                      mood: 'happy',
                      level: 16,
                      xp: 260,
                      xpMax: 400,
                      streak: 12,
                      animate: false,
                      clipId: `cur-${spId}`,
                    })
                    return (
                      <button
                        key={spId}
                        type="button"
                        className="compact-sample pan-rail-item"
                        onClick={() => jumpToPlayground(spId)}
                        title={`Preview ${SPECIES[spId].name}`}
                      >
                        <div dangerouslySetInnerHTML={{ __html: svg }} />
                      </button>
                    )
                  })}
                </div>
              </div>
            </section>

            {/* Act 6: How it works — flat hairline columns */}
            <section id="overview" className="section section-bordered">
              <div className="container">
                <div className="section-header">
                  <div>
                    <h2>How it works</h2>
                    <p>
                      Everything runs inside your own GitHub Actions workflow using run-length SVG
                      paths and a built-in 5×7 bitmap font.
                    </p>
                  </div>
                </div>

                <div className="steps-rule-grid">
                  <div className="step-rule">
                    <span className="step-index">1</span>
                    <h3>Add one workflow file</h3>
                    <p>
                      Drop <code className="mono">gitgotchi.yml</code> into your{' '}
                      <code className="mono">username/username</code> repository and schedule it daily.
                    </p>
                  </div>
                  <div className="step-rule">
                    <span className="step-index">2</span>
                    <h3>Commits drive every stat</h3>
                    <p>
                      GitGotchi weighs languages by bytes, skips forks, unlocks special tiers, and
                      updates mood and seasonal accessories.
                    </p>
                  </div>
                  <div className="step-rule">
                    <span className="step-index">3</span>
                    <h3>Embed the generated SVG</h3>
                    <p>
                      Use the <code className="mono">card</code> (360×140) or{' '}
                      <code className="mono">compact</code> (220×40) badge, with light and dark{' '}
                      <code className="mono">&lt;picture&gt;</code> variants.
                    </p>
                  </div>
                </div>

                <div className="notes-grid">
                  <div className="note-item">
                    <h3>Unified 32×32 grid</h3>
                    <p>Species, moods, accessories, and weather particles share one pixel grid.</p>
                  </div>
                  <div className="note-item">
                    <h3>Zero external hosting</h3>
                    <p>No server, Redis instance, or OAuth app. Your SVG lives right in your repo.</p>
                  </div>
                  <div className="note-item">
                    <h3>Auto-detected species</h3>
                    <p>Byte-weighted languages plus milestone unlocks for mythical and rare pets.</p>
                  </div>
                  <div className="note-item">
                    <h3>Camo-safe output</h3>
                    <p>Zero scripts, zero external fonts, discrete stepped animations only.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Closing flat action band */}
            <section className="section section-tight section-bordered">
              <div className="container closing-row">
                <div className="closing-brand">
                  <img src="./logo.png" alt="GitGotchi mascot" className="closing-mascot" />
                  <div>
                    <h2>Ready to add it to your README?</h2>
                    <p>Copy the workflow snippet, review unlock rules, or inspect the full roster.</p>
                  </div>
                </div>
                <div className="closing-actions">
                  <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate('docs')}>
                    Read setup guide
                  </button>
                  <button type="button" className="btn btn-lg" onClick={() => navigate('playground')}>
                    Open playground
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PLAYGROUND */}
        {route === 'playground' && (
        <section id="playground" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Playground &amp; workflow builder</h2>
                <p>
                  Only theme, layout, and static mode are written to <code className="mono">gitgotchi.yml</code>.
                  Species, mood, stage, accessory, weather, level, and streak are auto-detected from your GitHub activity.
                </p>
              </div>
            </div>

            <div className="workbench">
              <div className="panel">
                <div className="stage-canvas">
                  <div
                    className={`stage-svg-wrap ${layout === 'compact' ? 'stage-compact-scale' : 'stage-card-scale'}`}
                    dangerouslySetInnerHTML={{ __html: liveSvg }}
                  />
                </div>
                <div className="stage-meta mono">
                  <span>
                    {SPECIES[species].name} · {SPECIES[species].rarity.toUpperCase()}
                  </span>
                  <span>
                    {layout === 'card' ? '360×140' : '220×40'} · {liveSvg.length.toLocaleString()} bytes
                  </span>
                </div>
                <div className="stage-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => void copyText(yamlSnippet, 'workflow YAML', 'pg-yaml')}
                  >
                    {copiedKey === 'pg-yaml' ? <Check size={14} /> : <Copy size={14} />}
                    <span>Copy YAML</span>
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => void copyText('![GitGotchi](dist/pet.svg)', 'README Markdown', 'pg-md')}
                  >
                    {copiedKey === 'pg-md' ? <Check size={14} /> : <Copy size={14} />}
                    <span>Copy Markdown</span>
                  </button>
                  <button type="button" className="btn" onClick={downloadSvg}>
                    <Download size={14} />
                    <span>Download SVG</span>
                  </button>
                </div>
                <pre className="snippet-box mono">{yamlSnippet.split('\n').slice(12, 23).join('\n')}</pre>
              </div>

              <div className="panel controls-panel">
                <div className="controls-section">
                  <div className="controls-section-head">
                    <h3>Workflow settings</h3>
                    <span>Written to gitgotchi.yml</span>
                  </div>

                  <div className="control-group">
                    <span className="control-label">Theme</span>
                    <div className="segmented segmented-3">
                      {PUBLIC_THEMES.map((id) => (
                        <button
                          key={id}
                          type="button"
                          className="chip"
                          data-active={theme === id}
                          onClick={() => setTheme(id)}
                        >
                          {id}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="control-group">
                    <span className="control-label">Layout</span>
                    <div className="segmented">
                      <button
                        type="button"
                        className="chip"
                        data-active={layout === 'card'}
                        onClick={() => setLayout('card')}
                      >
                        card (360×140)
                      </button>
                      <button
                        type="button"
                        className="chip"
                        data-active={layout === 'compact'}
                        onClick={() => setLayout('compact')}
                      >
                        compact (220×40)
                      </button>
                    </div>
                  </div>

                  <label className="toggle-row">
                    <span>Static mode (<code className="mono">static: true</code>)</span>
                    <input type="checkbox" checked={isStatic} onChange={(e) => setIsStatic(e.target.checked)} />
                  </label>
                </div>

                <div className="controls-divider" />

                <div className="controls-section">
                  <div className="controls-section-head">
                    <h3>Preview simulator</h3>
                    <span>Auto-detected at runtime</span>
                  </div>
                  <p className="controls-note">
                    These values are never written to your workflow. Use them here to see how different stats look.
                  </p>

                  <div className="control-group">
                    <span className="control-label">Species</span>
                    <select
                      className="select-input"
                      value={species}
                      onChange={(e) => setSpecies(e.target.value as SpeciesId)}
                    >
                      {SPECIES_LIST.map((sp) => (
                        <option key={sp.id} value={sp.id}>
                          {sp.name} — {sp.lang} ({sp.rarity})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="control-group">
                    <span className="control-label">Mood</span>
                    <div className="segmented segmented-3">
                      {MOODS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className="chip"
                          data-active={mood === m.id}
                          onClick={() => setMood(m.id)}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="two-col">
                    <div className="control-group">
                      <span className="control-label">Stage</span>
                      <select className="select-input" value={stage} onChange={(e) => setStage(e.target.value as Stage)}>
                        {STAGES.map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="control-group">
                      <span className="control-label">Accessory</span>
                      <select
                        className="select-input"
                        value={accessory}
                        onChange={(e) => setAccessory(e.target.value as Accessory)}
                      >
                        <option value="none">None</option>
                        {Object.entries(ACCESSORIES).map(([id, acc]) => (
                          <option key={id} value={id}>
                            {acc.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="control-group">
                    <span className="control-label">Festival scene</span>
                    <select
                      className="select-input"
                      value={festival}
                      onChange={(e) => {
                        const next = e.target.value as FestivalId | 'none'
                        setFestival(next)
                        const meta = FESTIVALS.find((f) => f.id === next)
                        if (meta) {
                          setAccessory(meta.acc)
                          setWeather(meta.weather)
                        }
                      }}
                    >
                      {FESTIVALS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="control-group">
                    <span className="control-label">Evolution form / aura</span>
                    <div className="segmented segmented-3">
                      {(['normal', 'shiny', 'awakened'] as PetVariant[]).map((v) => (
                        <button
                          key={v}
                          type="button"
                          className="chip"
                          data-active={variant === v}
                          onClick={() => setVariant(v)}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="control-group">
                    <span className="control-label">Weather</span>
                    <div className="segmented">
                      {WEATHERS.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          className="chip"
                          data-active={weather === w.id}
                          onClick={() => setWeather(w.id)}
                        >
                          {w.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="two-col">
                    <label className="control-group">
                      <span className="control-label">
                        <span>Level</span>
                        <span className="mono">{level}</span>
                      </span>
                      <input
                        className="range-input"
                        type="range"
                        min={0}
                        max={100}
                        value={level}
                        onChange={(e) => setLevel(Number(e.target.value))}
                      />
                    </label>
                    <label className="control-group">
                      <span className="control-label">
                        <span>Streak</span>
                        <span className="mono">{streak}d</span>
                      </span>
                      <input
                        className="range-input"
                        type="range"
                        min={0}
                        max={90}
                        value={streak}
                        onChange={(e) => setStreak(Number(e.target.value))}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* THEMES & MOODS */}
        {route === 'themes' && (
        <section id="themes" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Visual System</span>
                <h2>{PUBLIC_THEMES.length} themes &amp; {MOODS.length} expressive moods</h2>
                <p>Click any theme or mood card to apply it straight into the Playground.</p>
              </div>
            </div>

            <div className="themes-grid">
              {PUBLIC_THEMES.map((id) => {
                const svg = renderBadge({
                  theme: id,
                  layout: 'card',
                  species: id === 'lcd-retro' ? 'typepup' : id === 'cyberpunk' ? 'unicorn' : 'byteblob',
                  stage: 'adult',
                  mood: 'happy',
                  level: 20,
                  xp: 260,
                  xpMax: 400,
                  streak: 14,
                  best: 30,
                  minis: ['100+'],
                  animate: false,
                  clipId: `theme-tile-${id}`,
                })
                return (
                  <button
                    key={id}
                    type="button"
                    className="theme-tile"
                    data-active={theme === id}
                    onClick={() => jumpToPlayground(undefined, id)}
                  >
                    <div dangerouslySetInnerHTML={{ __html: svg }} />
                    <div className="theme-tile-foot">
                      <strong>{THEMES[id].label}</strong>
                      <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                        {id}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="moods-grid">
              {MOODS.map((m) => {
                const svg = renderBadge({
                  theme: 'minimal-dark',
                  layout: 'card',
                  species: 'cat',
                  stage: 'adult',
                  mood: m.id,
                  level: m.id === 'ghost' ? 0 : 14,
                  xp: m.id === 'ghost' ? 0 : 220,
                  xpMax: 400,
                  streak: m.id === 'ghost' ? 0 : 8,
                  best: 22,
                  weather: m.id === 'ghost' ? 'rain' : m.id === 'nightowl' ? 'stars' : 'none',
                  animate: false,
                  clipId: `mood-tile-${m.id}`,
                })
                return (
                  <button
                    key={m.id}
                    type="button"
                    className="theme-tile"
                    data-active={mood === m.id}
                    onClick={() => jumpToPlayground(undefined, undefined, m.id)}
                  >
                    <div dangerouslySetInnerHTML={{ __html: svg }} />
                    <div className="theme-tile-foot">
                      <strong>{m.label}</strong>
                      <span style={{ color: 'var(--ink-muted)' }}>{m.rule}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
        )}

        {/* JOURNAL / COLLECTION BOOK */}
        {route === 'journal' && (
        <section id="journal" className="section">
          <div className="container">
            <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
              <div>
                <h2>Collection book</h2>
                <p>
                  Showing sample data for <code className="mono">{journalState.username}</code>. Upload your{' '}
                  <code className="mono">dist/state.json</code> to view your personal unlocked species, lineage, and memories.
                </p>
              </div>
              <label className="btn btn-primary" style={{ cursor: 'pointer' }}>
                <span>Load state.json</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  style={{ display: 'none' }}
                  onChange={(e) => handleStateUpload(e.target.files?.[0])}
                />
              </label>
            </div>

            <div className="journal-summary">
              <div className="journal-stat">
                <span>Lineage</span>
                <strong className="mono">{journalState.activeLineage}</strong>
              </div>
              <div className="journal-stat">
                <span>Unlocked</span>
                <strong>{journalState.unlockedSpecies.length} / {SPECIES_LIST.length}</strong>
              </div>
              <div className="journal-stat">
                <span>Best streak</span>
                <strong>{journalState.bestStreak} days</strong>
              </div>
              <div className="journal-stat">
                <span>Peak level</span>
                <strong>LV {journalState.peakLevel}</strong>
              </div>
            </div>

            <div className="journal-tiers">
              {(['common', 'rare', 'epic', 'legendary', 'mythical'] as Rarity[]).map((r) => {
                const total = SPECIES_LIST.filter((s) => s.rarity === r).length
                const unlocked = SPECIES_LIST.filter(
                  (s) => s.rarity === r && journalState.unlockedSpecies.includes(s.id),
                ).length
                const pct = total > 0 ? Math.round((unlocked / total) * 100) : 0
                return (
                  <div key={r} className="journal-tier-row">
                    <span className={`badge badge-${r}`}>{r.toUpperCase()}</span>
                    <div className="journal-bar">
                      <div className="journal-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      {unlocked}/{total}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="journal-grid">
              {SPECIES_LIST.map((sp) => {
                const owned = journalState.unlockedSpecies.includes(sp.id)
                const svg = renderBadge({
                  theme: darkUi ? 'minimal-dark' : 'minimal-light',
                  layout: 'compact',
                  species: sp.id,
                  stage: 'adult',
                  mood: 'happy',
                  level: owned ? 18 : 0,
                  xp: owned ? 260 : 0,
                  xpMax: 400,
                  streak: owned ? 7 : 0,
                  animate: false,
                  clipId: `jrn-${sp.id}`,
                })
                return (
                  <button
                    key={sp.id}
                    type="button"
                    className={`journal-tile ${owned ? '' : 'journal-locked'}`}
                    onClick={() => jumpToPlayground(sp.id)}
                    title={owned ? `${sp.name} — Unlocked` : `${sp.name} — Locked (${sp.lang})`}
                  >
                    <div dangerouslySetInnerHTML={{ __html: svg }} />
                  </button>
                )
              })}
            </div>

            <div className="journal-memories">
              <h3>Milestone memories</h3>
              <ul>
                {journalState.memories.length === 0 ? (
                  <li style={{ color: 'var(--ink-muted)' }}>No memories recorded yet.</li>
                ) : (
                  journalState.memories.slice().reverse().map((m, i) => (
                    <li key={`${m.date}-${i}`}>
                      <span className="mono">{m.date}</span>
                      <span>{m.event}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </section>
        )}

        {/* DOCS & PROGRESSION GUIDE */}
        {route === 'docs' && (
        <section id="docs" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Handbook &amp; Rules</span>
                <h2>How pets unlock, evolve, and rank</h2>
                <p>
                  Every rule below mirrors <code className="mono">src/domain/</code> directly. Higher-ranked
                  unlocks override lower ones automatically — there is no manual pet override.
                </p>
              </div>
            </div>

            <div className="docs-tabs" role="tablist" aria-label="Documentation sections">
              {(
                [
                  ['unlocks', 'Unlocks & Tiers'],
                  ['evolution', 'Evolution & XP'],
                  ['moods', 'Mood Priority'],
                  ['seasonal', 'Seasonal Calendar'],
                  ['inputs', 'Action Inputs'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={docsTab === id}
                  className="chip"
                  data-active={docsTab === id}
                  onClick={() => setDocsTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="panel">
              {docsTab === 'unlocks' && (
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Priority</th>
                        <th>Species</th>
                        <th>Tier</th>
                        <th>Unlock Condition</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {UNLOCK_RULES.map((u) => {
                        const sp = SPECIES[u.species]
                        const thumb = renderBadge({
                          theme: 'minimal-dark',
                          layout: 'card',
                          species: u.species,
                          stage: 'adult',
                          mood: 'happy',
                          level: u.tier === 'Mythical' ? 88 : 42,
                          xp: 260,
                          xpMax: 400,
                          streak: 14,
                          best: 30,
                          animate: false,
                          clipId: `doc-unlock-${u.species}`,
                        })
                        return (
                          <tr key={u.species}>
                            <td>
                              <span className="priority-num mono">{u.rank}</span>
                            </td>
                            <td>
                              <div className="table-pet-cell">
                                <div className="table-pet-thumb" dangerouslySetInnerHTML={{ __html: thumb }} />
                                <div>
                                  <strong style={{ color: 'var(--ink)' }}>{sp.name}</strong>
                                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                                    {u.species}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className={`badge-tag ${tierBadgeClass(u.tier)}`}>{u.tier}</span>
                            </td>
                            <td>{u.rule}</td>
                            <td>
                              <button
                                type="button"
                                className="chip"
                                onClick={() => jumpToPlayground(u.species)}
                              >
                                Preview
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                      <tr>
                        <td>
                          <span className="priority-num mono">9</span>
                        </td>
                        <td>
                          <strong>Language Pet</strong>
                        </td>
                        <td>
                          <span className="badge-tag">Common</span>
                        </td>
                        <td>Top programming language across up to 12 recent non-fork, non-archived repos (weighted by bytes). Defaults to <code className="mono">cat</code>.</td>
                        <td>
                          <a href="#roster" className="chip" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
                            Roster
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {docsTab === 'evolution' && (
                <div>
                  <div className="evo-grid">
                    {EVOLUTION_STAGES.map((ev) => {
                      const svg = renderBadge({
                        theme,
                        layout: 'card',
                        species,
                        stage: ev.id,
                        mood: 'happy',
                        level: ev.sampleLevel,
                        xp: 220,
                        xpMax: 400,
                        streak: 7,
                        animate: false,
                        clipId: `doc-evo-${ev.id}`,
                      })
                      return (
                        <div key={ev.id} className="evo-card">
                          <div dangerouslySetInnerHTML={{ __html: svg }} />
                          <div className="evo-card-foot">
                            <strong>{ev.label}</strong>
                            <span className="mono" style={{ color: 'var(--accent)' }}>{ev.lv}</span>
                          </div>
                          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)', marginTop: 2 }}>
                            {ev.xpRange}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className="pills-grid">
                    <div className="pill-rule" style={{ gridColumn: '1 / -1' }}>
                      <strong className="mono">XP FORMULA</strong>
                      <p>
                        Every commit earns <code className="mono">10 XP</code>. Levels advance every{' '}
                        <code className="mono">400 XP</code> (capped at level 999). When a pet enters{' '}
                        <code className="mono">Ghost</code> state (7+ days idle), level resets to 0 until you commit again.
                      </p>
                    </div>
                    {MINI_BADGE_RULES.map((b) => (
                      <div key={b.label} className="pill-rule">
                        <strong className="mono">{b.label}</strong>
                        <p>{b.rule}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {docsTab === 'moods' && (
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Priority</th>
                        <th>Mood</th>
                        <th>Trigger Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOOD_PRIORITY_RULES.map((m) => (
                        <tr key={m.name}>
                          <td>
                            <span className="priority-num mono">{m.priority}</span>
                          </td>
                          <td>
                            <strong className="mono" style={{ color: 'var(--ink)' }}>{m.name}</strong>
                          </td>
                          <td>{m.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {docsTab === 'seasonal' && (
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Holiday / Event</th>
                        <th>Date Window</th>
                        <th>Pixel Accessory</th>
                        <th>Weather</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SEASONAL_CATALOG.map((s) => (
                        <tr key={s.event}>
                          <td>
                            <strong style={{ color: 'var(--ink)' }}>{s.event}</strong>
                          </td>
                          <td className="mono">{s.window}</td>
                          <td>{s.accessory}</td>
                          <td>{s.weather}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {docsTab === 'inputs' && (
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Input</th>
                        <th>Required</th>
                        <th>Default</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ACTION_INPUTS.map((inp) => (
                        <tr key={inp.name}>
                          <td>
                            <code className="mono" style={{ color: 'var(--ink)', fontWeight: 600 }}>
                              {inp.name}
                            </code>
                          </td>
                          <td>{inp.required ? 'Yes' : 'No'}</td>
                          <td className="mono">{inp.def}</td>
                          <td>{inp.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>
        )}

        {/* FULL ROSTER */}
        {route === 'roster' && (
        <section id="roster" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Species Archive</span>
                <h2>All {filteredSpecies.length} pets</h2>
                <p>Language species, Easter Eggs (star/fork for Unicorn), and Legendary/Mythical unlocks.</p>
              </div>
              <div className="filter-bar">
                <div className="search-wrap">
                  <Search size={14} />
                  <input
                    className="search-input"
                    type="search"
                    placeholder="Search species or language..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                {RARITY_FILTERS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="chip"
                    data-active={rarityFilter === r}
                    onClick={() => setRarityFilter(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {filteredSpecies.length === 0 ? (
              <div className="empty-state">No pets match “{query}”. Try another language or rarity filter.</div>
            ) : (
              <div className="roster-grid">
                {filteredSpecies.map((sp) => {
                  const svg = renderBadge({
                    theme: sp.rarity === 'common' ? (darkUi ? 'minimal-dark' : 'minimal-light') : 'minimal-dark',
                    layout: 'card',
                    species: sp.id,
                    stage: 'adult',
                    mood: 'happy',
                    accessory,
                    level: sp.rarity === 'legendary' ? 88 : sp.rarity === 'epic' ? 42 : 16,
                    xp: 260,
                    xpMax: 400,
                    streak: 14,
                    best: 30,
                    minis: sp.rarity === 'common' ? ['100+'] : ['SPECIAL'],
                    animate: false,
                    clipId: `roster-${sp.id}`,
                  })
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      className="pet-card"
                      data-selected={species === sp.id}
                      onClick={() => jumpToPlayground(sp.id)}
                    >
                      <div dangerouslySetInnerHTML={{ __html: svg }} />
                      <div className="pet-card-foot">
                        <span className="pet-card-name">{sp.name}</span>
                        <span className="pet-card-lang mono">{sp.lang}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </section>
        )}

        {/* SETUP (shown inside Docs page) */}
        {route === 'docs' && (
        <section id="setup" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Quick Setup</span>
                <h2>Drop it into your README in 60 seconds</h2>
              </div>
            </div>

            <div className="panel">
              <div className="code-tabs">
                <div className="segmented">
                  {(
                    [
                      ['workflow', 'gitgotchi.yml'],
                      ['markdown', 'README.md'],
                      ['picture', 'Light / Dark <picture>'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className="chip"
                      data-active={setupTab === id}
                      onClick={() => setSetupTab(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => void copyText(setupCode[setupTab], setupTab, 'setup-copy')}
                >
                  {copiedKey === 'setup-copy' ? <Check size={14} /> : <Copy size={14} />}
                  <span>Copy snippet</span>
                </button>
              </div>
              <pre className="snippet-box mono">{setupCode[setupTab]}</pre>
            </div>
          </div>
        </section>
        )}
      </main>

      <footer className="container footer">
        <span>
          MIT License · Built by{' '}
          <a href="https://github.com/RealThanhNguyxn" target="_blank" rel="noreferrer">
            RealThanhNguyxn
          </a>
        </span>
        <div style={{ display: 'flex', gap: 16 }}>
          <a href="https://github.com/ThanhNguyxnOrg/GitGotchi" target="_blank" rel="noreferrer" className="mono">
            Repository
          </a>
          <a href="https://github.com/ThanhNguyxnOrg/GitGotchi/blob/main/GALLERY.md" target="_blank" rel="noreferrer" className="mono">
            GALLERY.md
          </a>
        </div>
      </footer>
    </div>
  )
}
