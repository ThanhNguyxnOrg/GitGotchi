import { useMemo, useState } from 'react'
import { Check, Copy, Download, Github, Moon, Search, Sun } from 'lucide-react'
import { Toaster, toast } from 'sonner'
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
import { PUBLIC_THEMES, type Rarity, type ThemeId } from '@gitgotchi/svg/tokens'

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

const RARITY_FILTERS: Array<'all' | Rarity> = ['all', 'common', 'rare', 'epic', 'legendary']

export function App() {
  const [darkUi, setDarkUi] = useState(true)
  const [species, setSpecies] = useState<SpeciesId>('unicorn')
  const [theme, setTheme] = useState<ThemeId>('minimal-dark')
  const [layout, setLayout] = useState<Layout>('card')
  const [mood, setMood] = useState<Mood>('happy')
  const [stage, setStage] = useState<Stage>('adult')
  const [accessory, setAccessory] = useState<Accessory>('none')
  const [weather, setWeather] = useState<Weather>('none')
  const [level, setLevel] = useState(18)
  const [streak, setStreak] = useState(14)
  const [isStatic, setIsStatic] = useState(false)

  const [rarityFilter, setRarityFilter] = useState<'all' | Rarity>('all')
  const [query, setQuery] = useState('')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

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
      `- name: Generate GitGotchi
  uses: ThanhNguyxnOrg/GitGotchi@main
  with:
    github_token: \${{ secrets.GITHUB_TOKEN }}
    username: \${{ github.repository_owner }}
    background_theme: '${theme}'
    layout: '${layout}'
    pet: '${species}'${isStatic ? "\n    static: 'true'" : ''}`,
    [theme, layout, species, isStatic],
  )

  const filteredSpecies = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SPECIES_LIST.filter((sp) => {
      if (rarityFilter !== 'all' && sp.rarity !== rarityFilter) return false
      if (!q) return true
      return sp.name.toLowerCase().includes(q) || sp.id.toLowerCase().includes(q) || sp.lang.toLowerCase().includes(q)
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

  function pickSpecies(id: SpeciesId) {
    setSpecies(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    toast(`${SPECIES[id].name} loaded`, { description: SPECIES[id].lang })
  }

  return (
    <div data-theme={darkUi ? 'dark' : 'light'} style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toaster theme={darkUi ? 'dark' : 'light'} position="bottom-right" richColors duration={2200} />

      <div className="page">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark">GitGotchi</span>
            <span className="brand-ver mono">v3.0</span>
          </div>
          <div className="topbar-actions">
            <button
              type="button"
              className="btn"
              onClick={() => setDarkUi((d) => !d)}
              aria-label="Toggle color theme"
            >
              {darkUi ? <Sun size={15} /> : <Moon size={15} />}
              <span>{darkUi ? 'Light' : 'Dark'}</span>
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
        </header>

        <section className="hero-intro">
          <h1>32×32 Pixel Pets for your GitHub README</h1>
          <p>
            Configure a species, theme, mood, and seasonal pixel accessory. Export a zero-dependency,
            Camo-safe SVG or copy the workflow YAML straight into your profile repo.
          </p>
        </section>

        <section className="workbench">
          {/* Live Stage */}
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
                {layout === 'card' ? '360×140' : '220×40'} · {liveSvg.length.toLocaleString()} B
              </span>
            </div>

            <div className="stage-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => void copyText(yamlSnippet, 'workflow YAML', 'yaml')}
              >
                {copiedKey === 'yaml' ? <Check size={14} /> : <Copy size={14} />}
                <span>Copy YAML</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => void copyText('![GitGotchi](dist/pet.svg)', 'README Markdown', 'md')}
              >
                {copiedKey === 'md' ? <Check size={14} /> : <Copy size={14} />}
                <span>Copy Markdown</span>
              </button>
              <button type="button" className="btn" onClick={downloadSvg}>
                <Download size={14} />
                <span>Download SVG</span>
              </button>
            </div>

            <pre className="snippet-box mono">{yamlSnippet}</pre>
          </div>

          {/* Controls */}
          <div className="panel controls-panel">
            <div className="control-group">
              <span className="control-label">Species ({SPECIES_LIST.length})</span>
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
              <div className="segmented">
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
              <div className="segmented">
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

            <div className="select-row">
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

            <div className="range-row">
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
              <span>Disable animation (`static: true`)</span>
              <input type="checkbox" checked={isStatic} onChange={(e) => setIsStatic(e.target.checked)} />
            </label>
          </div>
        </section>

        {/* Full Roster */}
        <section className="section">
          <div className="section-head">
            <div>
              <h2>Pet Roster ({filteredSpecies.length})</h2>
              <p>Click any species to inspect and customize it on the stage above.</p>
            </div>
            <div className="filter-bar">
              <div className="search-wrap">
                <Search size={14} />
                <input
                  className="search-input"
                  type="search"
                  placeholder="Search name or language..."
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
                  theme,
                  layout: 'card',
                  species: sp.id,
                  stage: 'adult',
                  mood,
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
                    onClick={() => pickSpecies(sp.id)}
                  >
                    <div className="pet-card-svg" dangerouslySetInnerHTML={{ __html: svg }} />
                    <div className="pet-card-foot">
                      <span className="pet-card-name">{sp.name}</span>
                      <span className="pet-card-lang mono">{sp.lang}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </section>

        <footer className="footer">
          <span>
            MIT License · Made by{' '}
            <a href="https://github.com/RealThanhNguyxn" target="_blank" rel="noreferrer">
              RealThanhNguyxn
            </a>
          </span>
          <a href="https://github.com/ThanhNguyxnOrg/GitGotchi" target="_blank" rel="noreferrer" className="mono">
            ThanhNguyxnOrg/GitGotchi
          </a>
        </footer>
      </div>
    </div>
  )
}
