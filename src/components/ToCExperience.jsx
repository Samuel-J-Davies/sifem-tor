import { useState, useEffect, useRef, useCallback } from 'react'
import { ArrowLeft, ArrowRight, X, RotateCcw } from 'lucide-react'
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
        <div className="ov-label" style={{ gridRow: '2', '--d': '70ms' }}>Activities and inputs</div>
        <div className="ov-label" style={{ gridRow: '3 / span 2', '--d': '140ms' }}>Outputs</div>
        <div className="ov-label" style={{ gridRow: '5 / span 2', '--d': '280ms' }}>Outcomes</div>
        <div className="ov-label ov-label-last" style={{ gridRow: '7', '--d': '420ms' }}>Impact</div>

        {/* shared inputs */}
        <section className="ov-shared ov-inputs" style={{ gridRow: '2', '--d': '70ms', order: 1 }}>
          <span className="ov-stage">Activities and inputs</span>
          <div className="ov-shared-label">Common to all three pillars</div>
          <ul>
            {INPUT_CATEGORIES.map(c => <li key={c.key}><b>{c.title}</b><span>{c.summary}</span></li>)}
          </ul>
        </section>

        {ORDER.map((k, col) => {
          const p = PATH[k]
          const style = (row, o) => ({ ...themeVars(p), gridColumn: col + 2, gridRow: row, order: 10 + col * 10 + o, '--d': `${(row - 1) * 70 + col * 30}ms` })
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
        <section className="ov-shared ov-eco ov-eco-first" style={{ gridRow: '4', '--d': '210ms', order: 50 }}>
          <span className="ov-stage">Outputs</span>
          <div className="ov-shared-label">Ecosystem building, across all pillars</div>
          <p>{ECOSYSTEM.output.summary}</p>
        </section>
        <section className="ov-shared ov-eco" style={{ gridRow: '6', '--d': '350ms', order: 51 }}>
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
  const [detail, setDetail] = useState(null)   // { items, index }
  const prevStage = useRef(stage)
  const dir = stage >= prevStage.current ? 'fwd' : 'back'
  useEffect(() => { prevStage.current = stage }, [stage])

  useEffect(() => { setDetail(null); window.scrollTo({ top: 0, behavior: 'smooth' }) }, [stage, pathway])
  useEffect(() => {
    const h = (e) => {
      if (detail) return
      if (e.target.closest && e.target.closest('input, textarea')) return
      if (e.key === 'ArrowRight') onNext()
      else if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onNext, onPrev, detail])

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
          <h1 key={pathway} className="pathname">{p.name}{p.sub && <span> {p.sub}</span>}</h1>
        </div>
      </div>

      <nav className="tabs" aria-label="Stages">
        <div className="tabs-track"><div className="tabs-fill" style={{ transform: `scaleX(${(stage + 1) / 4})` }} /></div>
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
        <div key={`${pathway}-${stage}`} className={`stage-content in-${dir}`}>
          <StageView pathway={pathway} index={stage} onNext={onNext} onOpen={(items, index) => setDetail({ items, index })} />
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

      {detail && (
        <DetailPanel
          items={detail.items} index={detail.index} stageIndex={stage} pillar={p}
          onIndex={(i) => setDetail(d => ({ ...d, index: i }))}
          onClose={() => setDetail(null)}
        />
      )}
    </main>
  )
}

function StageView({ pathway, index, onNext, onOpen }) {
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
  const items = isInput
    ? list.map(inputItem)
    : [...list.map(n => nodeItem(n)), ...(eco && eco.node ? [nodeItem(eco.node, true)] : [])]

  return (
    <>
      <header className="stage-head">
        <h2 className="stage-h">{st.title}</h2>
        <p className="stage-lead">{isInput ? SUMMARY['input'] : SUMMARY[`${pathway}-${tier}`]}</p>
      </header>
      <div className="grid" data-count={list.length}>
        {items.slice(0, list.length).map((it, i) => <Card key={it.key} item={it} onOpen={() => onOpen(items, i)} />)}
      </div>
      {eco && eco.node && <Card item={items[items.length - 1]} cross onOpen={() => onOpen(items, items.length - 1)} />}
      <TransitionBlock pathway={pathway} index={index} onNext={onNext} />
      {!isInput && <EvidenceLegend />}
    </>
  )
}

// Normalise inputs and ToC nodes into one shape for cards and the detail panel.
function inputItem(cat) {
  return {
    key: cat.key, title: cat.title, desc: cat.summary,
    sets: [
      ['inputs', 'Underlying inputs', cat.nodes.map(n => ({ lead: n.data.label, text: n.data.description }))],
      ['indicator', 'Indicators', INPUT_INDICATORS[cat.key]],
    ].filter(([, , x]) => x && x.length),
  }
}
function nodeItem(node, cross = false) {
  const d = node.data || {}
  return {
    key: node.id, title: d.label, desc: d.description, cross,
    sets: [
      ['evidence', 'Evidence', d.evidence],
      ['assume', 'Assumptions', d.assumptions],
      ['risk', 'Impact risks', d.risks],
      ['indicator', 'Indicators', INDICATORS[node.id]],
    ].filter(([, , x]) => x && x.length),
  }
}

function Card({ item, cross, onOpen }) {
  return (
    <button className={`card${cross ? ' cross' : ''}`} onClick={onOpen} aria-haspopup="dialog">
      {cross && <span className="cross-label">Cross-cutting: ecosystem building, common to all three pillars</span>}
      <span className="card-body">
        <span className="card-name">{item.title}</span>
        {item.desc && <span className="card-desc">{item.desc}</span>}
      </span>
      <span className="card-foot">
        <span className="card-counts">
          {item.sets.map(([cls, label, x]) => (
            <span key={cls} className={`count ${cls}`}><span className="sw" aria-hidden />{label}<span className="count-n">{x.length}</span></span>
          ))}
        </span>
        <span className="card-open">View details <ArrowRight size={15} strokeWidth={2} aria-hidden /></span>
      </span>
    </button>
  )
}

function DetailPanel({ items, index, stageIndex, pillar, onIndex, onClose }) {
  const [closing, setClosing] = useState(false)
  const closeRef = useRef(null)
  const bodyRef = useRef(null)
  const returnFocus = useRef(typeof document !== 'undefined' ? document.activeElement : null)
  const item = items[index]
  const stageName = STAGES[stageIndex].step.replace(/s$/, '')

  const close = useCallback(() => {
    setClosing(true)
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTimeout(() => { onClose(); returnFocus.current && returnFocus.current.focus && returnFocus.current.focus() }, reduce ? 0 : 260)
  }, [onClose])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current && closeRef.current.focus()
    const h = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight' && index < items.length - 1) onIndex(index + 1)
      else if (e.key === 'ArrowLeft' && index > 0) onIndex(index - 1)
    }
    window.addEventListener('keydown', h)
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = prevOverflow }
  }, [close, index, items.length, onIndex])

  useEffect(() => { bodyRef.current && bodyRef.current.scrollTo({ top: 0 }) }, [index])

  const hasEvidence = item.sets.some(([c]) => c === 'evidence')
  return (
    <div className={`dp${closing ? ' closing' : ''}`} role="dialog" aria-modal="true" aria-labelledby="dp-title" style={themeVars(pillar)}>
      <div className="dp-scrim" onClick={close} />
      <aside className="dp-panel">
        <header className="dp-head">
          <div className="dp-kicker">{item.cross ? `Ecosystem building ${stageName.toLowerCase()}` : `${pillar.name}: ${stageName.toLowerCase()}`}</div>
          <button ref={closeRef} className="dp-close" onClick={close} aria-label="Close"><X size={20} strokeWidth={1.8} /></button>
        </header>
        <div className="dp-body" ref={bodyRef}>
          <div key={item.key} className="dp-content">
            <h2 id="dp-title" className="dp-title">{item.title}</h2>
            {item.desc && <p className="dp-desc">{item.desc}</p>}
            {item.sets.map(([cls, label, list]) => (
              <section key={cls} className={`dp-sec ${cls}`}>
                <h3><span className="sw" aria-hidden />{label}</h3>
                <ul>
                  {list.map((x, k) => (
                    <li key={k}>
                      {cls === 'evidence' ? <EvidenceItem item={x} />
                        : (x && x.lead) ? <><b>{x.lead}.</b> {x.text}</> : x}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            {hasEvidence && <EvidenceLegend />}
          </div>
        </div>
        <footer className="dp-foot">
          <button className="dp-step" onClick={() => onIndex(index - 1)} disabled={index === 0}>
            <ArrowLeft size={16} strokeWidth={2} aria-hidden />Previous
          </button>
          <span className="dp-pos">{index + 1} of {items.length}</span>
          <button className="dp-step" onClick={() => onIndex(index + 1)} disabled={index === items.length - 1}>
            Next<ArrowRight size={16} strokeWidth={2} aria-hidden />
          </button>
        </footer>
      </aside>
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
          <h3><span className="sw" aria-hidden />{label}</h3>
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
