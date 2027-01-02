import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Github,
  Layers,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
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
import { renderBadge, type Layout } from '@gitgotchi/svg/renderer'
import { PUBLIC_THEMES, THEMES, type Rarity, type ThemeId } from '@gitgotchi/svg/tokens'

const STAGES: { id: Stage; label: string }[] = [
  { id: 'egg', label: 'Egg' },
  { id: 'baby', label: 'Baby' },
  { id: 'teen', label: 'Teen' },
  { id: 'adult', label: 'Adult' },
]

const WEATHERS: { id: Weather; label: string }[] = [
  { id: 'none', label: 'Clear' },
  { id: 'rain', label: 'Rain' },
  { id: 'snow', label: 'Snow' },
  { id: 'fireflies', label: 'Fireflies' },
  { id: 'stars', label: 'Stars' },
]

const MARQUEE_SPECIES: SpeciesId[] = [
  'blood',
  'pysnek',
  'rustling',
  'coffee',
  'whale',
  'vue',
  'gleam',
  'sql',
  'nix',
  'gdscript',
  'solidity',
  'graphql',
  'terraform',
  'jupyter',
  'astro',
  'ocaml',
]

const MATCHER_LANGUAGES = Object.keys(LANGUAGE_TO_SPECIES)

const RARITY_FILTERS: Array<'all' | Rarity> = ['all', 'common', 'rare', 'epic', 'legendary']

type SetupTab = 'workflow' | 'markdown' | 'picture'
type DocsTab = 'unlocks' | 'evolution' | 'moods' | 'seasonal' | 'inputs'
type PageRoute = 'home' | 'playground' | 'themes' | 'roster' | 'docs'

const ROUTES: Array<{ id: PageRoute; label: string; hash: string }> = [
  { id: 'home', label: 'Overview', hash: '#/' },
  { id: 'playground', label: 'Playground', hash: '#/playground' },
  { id: 'themes', label: 'Themes', hash: '#/themes' },
  { id: 'roster', label: 'Roster', hash: '#/roster' },
  { id: 'docs', label: 'Docs', hash: '#/docs' },
]

function parseRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase()
  if (clean === 'playground') return 'playground'
  if (clean === 'themes') return 'themes'
  if (clean === 'roster') return 'roster'
  if (clean === 'docs' || clean === 'setup') return 'docs'
  return 'home'
}

function tierBadgeClass(tier: string): string {
  if (tier === 'Mythical') return 'badge-legendary'
  if (tier === 'Legendary' || tier === 'Easter Egg') return 'badge-epic'
  return ''
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.hash) : 'home',
  )
  const [darkUi, setDarkUi] = useState(true)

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

  const heroLeftSvg = useMemo(
    () =>
      renderBadge({
        theme: 'lcd-retro',
        layout: 'card',
        species: 'typepup',
        stage: 'teen',
        mood: 'happy',
        level: 16,
        xp: 220,
        xpMax: 400,
        streak: 9,
        best: 19,
        minis: ['100+'],
        animate: false,
        clipId: 'hero-left-clip',
      }),
    [],
  )

  const heroRightSvg = useMemo(
    () =>
      renderBadge({
        theme: 'synthwave',
        layout: 'card',
        species: 'dragon',
        stage: 'adult',
        mood: 'hyper',
        level: 88,
        xp: 360,
        xpMax: 400,
        streak: 34,
        best: 60,
        weather: 'fireflies',
        minis: ['2K+'],
        animate: false,
        clipId: 'hero-right-clip',
      }),
    [],
  )

  const heroCompactA = useMemo(
    () =>
      renderBadge({
        theme: 'minimal-dark',
        layout: 'compact',
        species: 'byteblob',
        stage: 'adult',
        mood: 'happy',
        level: 24,
        xp: 280,
        xpMax: 400,
        streak: 14,
        animate: false,
        clipId: 'hero-comp-a',
      }),
    [],
  )

  const heroCompactB = useMemo(
    () =>
      renderBadge({
        theme: 'nature',
        layout: 'compact',
        species: 'pysnek',
        stage: 'teen',
        mood: 'chill',
        level: 12,
        xp: 180,
        xpMax: 400,
        streak: 6,
        animate: false,
        clipId: 'hero-comp-b',
      }),
    [],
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
        level: mood === 'ghost' ? 0 : level,
        xp: mood === 'ghost' ? 0 : 280,
        xpMax: 400,
        streak: mood === 'ghost' ? 0 : streak,
        best: Math.max(streak, 24),
        minis: mood === 'ghost' ? ['IDLE'] : ['100+', '7D'],
        animate: !isStatic,
        clipId: 'live-stage-clip',
      }),
    [theme, layout, species, stage, mood, accessory, weather, level, streak, isStatic],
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
      - uses: actions/checkout@v4
      - uses: ThanhNguyxnOrg/GitGotchi@main
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          username: \${{ github.repository_owner }}
          background_theme: '${theme}'
          layout: '${layout}'${isStatic ? "\n          static: 'true'" : ''}
      - run: |
          git config --global user.name 'github-actions[bot]'
          git config --global user.email 'github-actions[bot]@users.noreply.github.com'
          git add dist/pet.svg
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
            <span className="brand-pill mono">v3.0</span>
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
              onClick={() => setDarkUi((d) => !d)}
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
            <section className="hero">
              <div className="container hero-grid">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-dot" />
                    <span className="mono">Zero-config GitHub Action · MIT License</span>
                  </div>
                  <h1>
                    Your GitHub activity, alive in <span>32×32 pixels.</span>
                  </h1>
                  <p className="hero-copy">
                    GitGotchi turns your daily commits, coding language, and streaks into a crisp virtual
                    pet SVG that lives directly inside your GitHub Profile README — no server, no database,
                    just one workflow file.
                  </p>
                  <div className="hero-ctas">
                    <a
                      href="#/playground"
                      className="btn btn-primary btn-lg"
                      onClick={(e) => { e.preventDefault(); navigate('playground') }}
                    >
                      <span>Open Playground</span>
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href="#/roster"
                      className="btn btn-lg"
                      onClick={(e) => { e.preventDefault(); navigate('roster') }}
                    >
                      <span>Browse {SPECIES_LIST.length} Species</span>
                    </a>
                  </div>
                  <div className="hero-stats">
                    <div className="stat-item">
                      <span className="stat-val">{SPECIES_LIST.length}</span>
                      <span className="stat-lbl">Pixel species</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-val">{PUBLIC_THEMES.length}</span>
                      <span className="stat-lbl">Themes + LCD</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-val">{MOODS.length}</span>
                      <span className="stat-lbl">Live moods</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-val">32×32</span>
                      <span className="stat-lbl">Crisp grid</span>
                    </div>
                  </div>
                </div>

                <div className="hero-deck">
                  <div className="deck-main" dangerouslySetInnerHTML={{ __html: heroMainSvg }} />
                  <div className="deck-subrow">
                    <div className="deck-mini" dangerouslySetInnerHTML={{ __html: heroLeftSvg }} />
                    <div className="deck-mini" dangerouslySetInnerHTML={{ __html: heroRightSvg }} />
                  </div>
                  <div className="deck-compact-row">
                    <div dangerouslySetInnerHTML={{ __html: heroCompactA }} />
                    <div dangerouslySetInnerHTML={{ __html: heroCompactB }} />
                  </div>
                  <div className="hero-theme-bar" role="group" aria-label="Preview hero theme">
                    {(['cyberpunk', 'minimal-dark', 'lcd-retro', 'synthwave', 'nature'] as ThemeId[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        className="hero-theme-btn mono"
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

            {/* Infinite Species Marquee */}
            <div className="marquee-band" aria-label="Featured species showcase">
              <div className="marquee-track">
                {[...MARQUEE_SPECIES, ...MARQUEE_SPECIES].map((spId, idx) => {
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
                    clipId: `mq-${spId}-${idx}`,
                  })
                  return (
                    <button
                      key={`${spId}-${idx}`}
                      type="button"
                      className="marquee-item"
                      onClick={() => jumpToPlayground(spId)}
                      title={`Preview ${SPECIES[spId].name}`}
                    >
                      <div dangerouslySetInnerHTML={{ __html: svg }} />
                    </button>
                  )
                })}
              </div>
            </div>

            <section id="overview" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Why GitGotchi</span>
                <h2>Built for READMEs, engineered like a tiny game</h2>
                <p>
                  Every SVG is generated offline inside GitHub Actions using horizontal run-length paths
                  and a built-in 5×7 bitmap font, so it renders identically everywhere.
                </p>
              </div>
            </div>

            <div className="features-grid">
              <article className="feature-card">
                <span className="feature-icon">
                  <Layers size={18} />
                </span>
                <h3>Unified 32×32 Engine</h3>
                <p>Pets, faces, pixel hats, and weather particles share one crisp coordinate grid.</p>
              </article>
              <article className="feature-card">
                <span className="feature-icon">
                  <Zap size={18} />
                </span>
                <h3>Zero-Config Action</h3>
                <p>No hosting, Redis, or OAuth app. Just drop one YAML workflow into your profile repo.</p>
              </article>
              <article className="feature-card">
                <span className="feature-icon">
                  <Sparkles size={18} />
                </span>
                <h3>Smart Species &amp; Moods</h3>
                <p>Weights languages by bytes, skips forks, and reacts to commits, streaks, and late nights.</p>
              </article>
              <article className="feature-card">
                <span className="feature-icon">
                  <ShieldCheck size={18} />
                </span>
                <h3>Camo-Safe &amp; Tiny</h3>
                <p>No external fonts, no scripts, discrete stepped motion, plus a compact 220×40 badge.</p>
              </article>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <span className="step-num mono">01 · ADD WORKFLOW</span>
                <h3>Paste one YAML file</h3>
                <p>Schedule it daily (or run manually) in your <code className="mono">username/username</code> profile repository.</p>
              </div>
              <div className="step-card">
                <span className="step-num mono">02 · EVOLVE DAILY</span>
                <h3>Commits feed your pet</h3>
                <p>GitGotchi reads recent pushes, byte-weighted languages, and seasonal holidays.</p>
              </div>
              <div className="step-card">
                <span className="step-num mono">03 · EMBED IN README</span>
                <h3>Show it off everywhere</h3>
                <p>Use <code className="mono">card</code> (360×140) or <code className="mono">compact</code> (220×40), with light/dark <code className="mono">&lt;picture&gt;</code> support.</p>
              </div>
            </div>

            {/* Interactive Language Matcher */}
            <div style={{ marginTop: 40 }} className="matcher-card">
              <div>
                <span className="section-kicker mono">Auto-Detect Preview</span>
                <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', marginBottom: 10 }}>
                  Which pet matches your stack?
                </h2>
                <p style={{ margin: '0 0 18px', fontSize: 14, color: 'var(--ink-muted)' }}>
                  GitGotchi never lets users manually pick a pet in the Action — it reads your top
                  language by bytes (skipping forks and archived repos). Pick a language below to preview.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <select
                    className="select-input"
                    style={{ maxWidth: 220 }}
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
                    <span>Customize in Studio</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
              <div className="matcher-preview" dangerouslySetInnerHTML={{ __html: matcherSvg }} />
            </div>

            {/* Closing CTA */}
            <div className="cta-band">
              <img src="./logo.png" alt="GitGotchi mascot" className="cta-mascot" />
              <h2>Put a living pet on your README.</h2>
              <p>Zero hosting, MIT licensed, and 100% auto-detected from your real GitHub activity.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 6 }}>
                <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate('docs')}>
                  <span>Read Setup Guide</span>
                  <ArrowRight size={16} />
                </button>
                <button type="button" className="btn btn-lg" onClick={() => navigate('roster')}>
                  <span>See all {SPECIES_LIST.length} species</span>
                </button>
              </div>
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
                <span className="section-kicker mono">Interactive Studio</span>
                <h2>Configure your pet live</h2>
                <p>Test any combination, preview the exact SVG payload size, and copy your workflow.</p>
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
                <div className="control-group">
                  <span className="control-label">Preview species (auto-detected)</span>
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

                <label className="toggle-row">
                  <span>Static mode (<code className="mono">static: true</code>)</span>
                  <input type="checkbox" checked={isStatic} onChange={(e) => setIsStatic(e.target.checked)} />
                </label>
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
                <h2>6 themes &amp; 6 expressive moods</h2>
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
                  unlocks override lower ones unless you set the <code className="mono">pet</code> input.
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
