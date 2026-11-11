import { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, Plus, Minus, RotateCcw } from 'lucide-react'
import {
  LOGO, SDG, PATH, ORDER, STAGES, INPUT_CATEGORIES, SUMMARY, ECOSYSTEM,
  TRANSITIONS, IMPACT_SDGS, SDG_LABELS, INDICATORS, INPUT_INDICATORS, nodesFor,
} from '../tocContent'

const themeVars = (p) => ({
  '--accent': p.accent, '--rule': p.rule, '--accent-dark': p.accentDark,
  '--tint': p.tint, '--tint-strong': p.tintStrong, '--accent-ink': p.ink,
})

function TopBar({ onHome, showTitle }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand" onClick={onHome} aria-label="SIFEM Theory of Change: all pathways">
          <img className="brand-logo" src={LOGO} alt="SIFEM" />
          <span className="brand-desc">Swiss Investment Fund<br />for Emerging Markets</span>
        </button>
        {showTitle && <div className="topbar-title">Theory of Change 2025&ndash;28</div>}
      </div>
    </header>
  )
}

export default function ToCExperience() {
  const [pathway, setPathway] = useState(null)
  const [stage, setStage] = useState(0)

  const open = (k, s = 0) => { setPathway(k); setStage(s) }
  const home = () => setPathway(null)
  const goStage = (i) => { if (i !== stage) setStage(i) }
  const next = () => { if (stage < 3) setStage(stage + 1); else setPathway(null) }
  const prev = () => { if (stage > 0) setStage(stage - 1) }

  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathway])

  return (
    <div className="app">
      <TopBar onHome={home} showTitle={!!pathway} />
      {pathway
        ? <Journey pathway={pathway} stage={stage} onGo={goStage} onNext={next} onPrev={prev} onBack={home} onSwitch={(k) => open(k, stage)} />
        : <Overview onOpen={open} />}
    </div>
  )
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Landing: the Theory of Change as one diagram (stages down, pillars across),
// following the layout of the ToC figure in SIFEM's Business Report.
function Overview({ onOpen }) {
  return (
    <main className="overview">
      <header className="ov-head">
        <h1>Theory of Change <span className="nowrap">2025&ndash;28</span></h1>
        <p>How SIFEM&rsquo;s investments and partnerships contribute to long-term development impact through three pillars. Select any part of a pillar to explore its detail, evidence and indicators.</p>
      </header>

      <div className="ov">
        {/* stage labels (desktop) */}
        <div className="ov-label" style={{ gridRow: '2' }}>Activities and inputs</div>
        <div className="ov-label" style={{ gridRow: '3 / span 2' }}>Outputs</div>
        <div className="ov-label" style={{ gridRow: '5 / span 2' }}>Outcomes</div>
        <div className="ov-label ov-label-last" style={{ gridRow: '7' }}>Impact</div>

        {/* shared inputs */}
        <section className="ov-shared ov-inputs" style={{ gridRow: '2', order: 1 }}>
          <span className="ov-stage">Activities and inputs</span>
          <div className="ov-shared-label">Common to all three pillars</div>
          <ul>
            {INPUT_CATEGORIES.map(c => <li key={c.key}><b>{c.title}</b><span>{c.summary}</span></li>)}
          </ul>
        </section>

        {ORDER.map((k, col) => {
          const p = PATH[k]
          const style = (row, o) => ({ ...themeVars(p), gridColumn: col + 2, gridRow: row, order: 10 + col * 10 + o })
          const nOut = nodesFor('output', k).length
          const nOc = nodesFor('outcome', k).length
          return [
            <button key={`${k}-h`} className="ov-pillar" style={style(1, 0)} onClick={() => onOpen(k, 0)}>
              <span className="ov-pillar-name">{p.name}</span>
              {p.sub && <span className="ov-pillar-sub">{p.sub}</span>}
            </button>,
            <button key={`${k}-o`} className="ov-cell" style={style(3, 1)} onClick={() => onOpen(k, 1)}>
              <span className="ov-stage">Outputs</span>
              <span className="ov-text">{SUMMARY[`${k}-output`]}</span>
              <span className="ov-more">View {plural(nOut, 'output')}</span>
            </button>,
            <button key={`${k}-c`} className="ov-cell" style={style(5, 2)} onClick={() => onOpen(k, 2)}>
              <span className="ov-stage">Outcomes</span>
              <span className="ov-text">{SUMMARY[`${k}-outcome`]}</span>
              <span className="ov-more">View {plural(nOc, 'outcome')}</span>
            </button>,
            <button key={`${k}-i`} className="ov-impact" style={style(7, 3)} onClick={() => onOpen(k, 3)}>
              <span className="ov-stage">Impact</span>
              <span className="ov-impact-text">{SUMMARY[`${k}-impact`]}</span>
              <span className="ov-sdgs">
                {IMPACT_SDGS[k].map(n => <img key={n} src={SDG[n]} alt={`SDG ${n}: ${SDG_LABELS[n]}`} />)}
              </span>
            </button>,
          ]
        })}

        {/* cross-cutting ecosystem bands */}
        <section className="ov-shared ov-eco ov-eco-first" style={{ gridRow: '4', order: 50 }}>
          <span className="ov-stage">Outputs</span>
          <div className="ov-shared-label">Ecosystem building, across all pillars</div>
          <p>{ECOSYSTEM.output.summary}</p>
        </section>
        <section className="ov-shared ov-eco" style={{ gridRow: '6', order: 51 }}>
          <span className="ov-stage">Outcomes</span>
          <div className="ov-shared-label">Ecosystem building, across all pillars</div>
          <p>{ECOSYSTEM.outcome.summary}</p>
        </section>
      </div>

      <footer className="foot">
        <span>SIFEM Theory of Change 2025&ndash;28</span>
        <a href="https://www.sifem.ch" target="_blank" rel="noopener noreferrer">www.sifem.ch</a>
      </footer>
    </main>
  )
}

function Journey({ pathway, stage, onGo, onNext, onPrev, onBack, onSwitch }) {
  const p = PATH[pathway]

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [stage])
  useEffect(() => {
    const h = (e) => {
      if (e.target.closest && e.target.closest('input, textarea')) return
      if (e.key === 'ArrowRight') onNext()
      else if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onNext, onPrev])

  return (
    <main className="journey" style={themeVars(p)}>
      <div className="pathhead">
        <div className="pathhead-inner">
          <div className="pathhead-top">
            <button className="back-link" onClick={onBack}><ArrowLeft size={15} strokeWidth={2} aria-hidden />Overview</button>
            <div className="switch" role="group" aria-label="Switch pillar">
              {ORDER.map(k => (
                <button key={k} className="switch-btn" style={themeVars(PATH[k])} aria-pressed={k === pathway} onClick={() => k !== pathway && onSwitch(k)}>
                  {PATH[k].name}
                </button>
              ))}
            </div>
          </div>
          <h1 className="pathname">{p.name}{p.sub && <span> {p.sub}</span>}</h1>
        </div>
      </div>

      <nav className="tabs" aria-label="Stages">
        <ol className="tabs-inner">
          {STAGES.map((s, i) => (
            <li key={s.key}>
              <button
                className="tab"
                data-state={i < stage ? 'done' : (i === stage ? 'current' : 'todo')}
                aria-current={i === stage ? 'step' : undefined}
                onClick={() => onGo(i)}
              >
                <span className="tab-n">{i + 1}</span>
                <span className="tab-label">{s.step}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="stage-wrap">
        <div key={stage} className="stage-content">
          <StageView pathway={pathway} index={stage} onNext={onNext} />
        </div>
      </div>

      <div className="nav">
        <div className="nav-inner">
          <button className="pill pill-outline" onClick={onPrev} disabled={stage === 0}>
            <ArrowLeft size={16} strokeWidth={2} aria-hidden />Back
          </button>
          <div className="nav-count">Step {stage + 1} of 4</div>
          <button className="pill pill-solid" onClick={onNext}>
            {stage < 3
              ? <>Next: {STAGES[stage + 1].step.toLowerCase()} <ArrowRight size={16} strokeWidth={2} aria-hidden /></>
              : <><RotateCcw size={15} strokeWidth={2} aria-hidden />Back to overview</>}
          </button>
        </div>
      </div>
    </main>
  )
}

function StageView({ pathway, index, onNext }) {
  const st = STAGES[index]
  const tier = st.key

  if (tier === 'impact') {
    const node = nodesFor('impact', pathway)[0] || {}
    const d = node.data || {}
    return (
      <>
        <section className="impact">
          <div className="impact-statement">
            <div className="impact-label">{st.title}</div>
            <h2>{SUMMARY[`${pathway}-impact`]}</h2>
          </div>
          <div className="impact-sdgs">
            <div className="impact-sdgs-label">Contributes to</div>
            <ul>
              {IMPACT_SDGS[pathway].map(n => (
                <li key={n}><img src={SDG[n]} alt="" /><span>SDG {n}<br />{SDG_LABELS[n] || ''}</span></li>
              ))}
            </ul>
          </div>
        </section>
        <StaticDetail data={d} />
        <EvidenceLegend />
      </>
    )
  }

  const isInput = tier === 'input'
  const list = isInput ? INPUT_CATEGORIES : nodesFor(tier, pathway)
  const eco = !isInput && ECOSYSTEM[tier]

  return (
    <>
      <header className="stage-head">
        <h2 className="stage-h">{st.title}</h2>
        <p className="stage-lead">{isInput ? SUMMARY['input'] : SUMMARY[`${pathway}-${tier}`]}</p>
      </header>
      <div className="grid" data-count={list.length}>
        {isInput
          ? list.map(c => <InputCategoryCard key={c.key} cat={c} />)
          : list.map(n => <StepCard key={n.id} node={n} />)}
      </div>
      {eco && eco.node && <StepCard node={eco.node} cross />}
      <TransitionBlock pathway={pathway} index={index} onNext={onNext} />
      {!isInput && <EvidenceLegend />}
    </>
  )
}

function InputCategoryCard({ cat }) {
  const indicators = INPUT_INDICATORS[cat.key]
  const sets = [
    ['inputs', 'Underlying inputs', cat.nodes.map(n => <><b>{n.data.label}.</b> {n.data.description}</>)],
    ['indicator', 'Indicators', indicators],
  ].filter(([, , items]) => items && items.length)
  return (
    <article className="card">
      <h3 className="card-name">{cat.title}</h3>
      <p className="card-desc">{cat.summary}</p>
      <Accordion sets={sets} />
    </article>
  )
}

function StepCard({ node, cross }) {
  const d = node.data || {}
  const sets = [
    ['evidence', 'Evidence', d.evidence],
    ['assume', 'Assumptions', d.assumptions],
    ['risk', 'Impact risks', d.risks],
    ['indicator', 'Indicators', INDICATORS[node.id]],
  ].filter(([, , items]) => items && items.length)
  return (
    <article className={`card${cross ? ' cross' : ''}`}>
      {cross && <div className="cross-label">Cross-cutting: ecosystem building, common to all three pillars</div>}
      <div className="card-main">
        <h3 className="card-name">{d.label}</h3>
        {d.description && <p className="card-desc">{d.description}</p>}
      </div>
      <Accordion sets={sets} />
    </article>
  )
}

function Accordion({ sets }) {
  const [open, setOpen] = useState({})
  if (!sets.length) return null
  return (
    <div className="acc">
      {sets.map(([cls, label, items]) => {
        const isOpen = !!open[cls]
        return (
          <div key={cls} className={`acc-row ${cls}`} data-open={isOpen}>
            <button className="acc-btn" aria-expanded={isOpen} onClick={() => setOpen(o => ({ ...o, [cls]: !o[cls] }))}>
              <span className="acc-sw" aria-hidden />
              <span className="acc-label">{label}</span>
              <span className="acc-n">{items.length}</span>
              {isOpen ? <Minus size={14} strokeWidth={2} aria-hidden /> : <Plus size={14} strokeWidth={2} aria-hidden />}
            </button>
            {isOpen && (
              <ul className="acc-list">
                {items.map((x, k) => <li key={k}>{cls === 'evidence' ? <EvidenceItem item={x} /> : x}</li>)}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}

function EvidenceItem({ item }) {
  if (typeof item === 'string') return item
  const refs = item.refs || []
  return (
    <>
      {item.text}
      {refs.length > 0 && (
        <span className={`ev-refs ev-${item.strength || 'strong'}`}> (
          {refs.map((r, j) => (
            <span key={j}>{j > 0 && ', '}<a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a></span>
          ))}
          )</span>
      )}
    </>
  )
}

function StaticDetail({ data }) {
  const sets = [
    ['evidence', 'Evidence', data.evidence],
    ['assume', 'Assumptions', data.assumptions],
    ['risk', 'Impact risks', data.risks],
  ].filter(([, , items]) => items && items.length)
  if (!sets.length) return null
  return (
    <div className="static-detail">
      {sets.map(([cls, label, items]) => (
        <section key={cls} className={`sd-col ${cls}`}>
          <h3><span className="acc-sw" aria-hidden />{label}</h3>
          <ul>{items.map((x, k) => <li key={k}>{cls === 'evidence' ? <EvidenceItem item={x} /> : x}</li>)}</ul>
        </section>
      ))}
    </div>
  )
}

function EvidenceLegend() {
  return (
    <p className="ev-legend">
      Evidence is classified in two categories. <span className="k-strong">Strong evidence</span> is widely accepted, supported by multiple rigorous studies, with results replicable across contexts. <span className="k-emerging">Emerging evidence</span> has empirical backing from a few studies and a limited set of case studies: indicative trends, but limited generalisability.
    </p>
  )
}

function TransitionBlock({ pathway, index, onNext }) {
  if (index >= 3) return null
  const tx = TRANSITIONS[pathway][index]
  const nextStep = STAGES[index + 1].step.toLowerCase()
  return (
    <aside className="transition">
      <p>{tx}</p>
      <button className="text-link" onClick={onNext}>Continue to {nextStep}</button>
    </aside>
  )
}
