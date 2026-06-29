import { useState, useEffect, useRef } from 'react'
import {
  TrendingUp, Leaf, Users, Banknote, GraduationCap, Handshake,
  ChevronRight, ChevronLeft, ArrowRight, Layers, Trophy, RotateCcw,
} from 'lucide-react'
import {
  LOGO, SDG, PATH, ORDER, STAGES, INPUT_CATEGORIES, SUMMARY, ECOSYSTEM,
  TRANSITIONS, IMPACT_SDGS, SDG_LABELS, INDICATORS, INPUT_INDICATORS, nodesFor,
} from '../tocContent'

const ICONS = { TrendingUp, Leaf, Users, Banknote, GraduationCap, Handshake }

function TopBar() {
  return (
    <div className="topbar">
      <img className="brand-logo" src={LOGO} alt="SIFEM" />
      <span className="brand-divider" />
      <div>
        <div className="brand-title2">Theory of Change 2025&ndash;28</div>
        <div className="brand-sub">An interactive walkthrough of how inputs become impact</div>
      </div>
    </div>
  )
}

export default function ToCExperience() {
  const [pathway, setPathway] = useState(null)
  const [stage, setStage] = useState(0)

  const choose = (k) => { setPathway(k); setStage(0) }
  const goStage = (i) => { if (i !== stage) setStage(i) }
  const next = () => { if (stage < 3) setStage(stage + 1); else setPathway(null) }
  const prev = () => { if (stage > 0) setStage(stage - 1) }

  if (!pathway) {
    return <div className="app"><TopBar /><PathwaySelect onChoose={choose} /></div>
  }
  return (
    <div className="app">
      <TopBar />
      <Journey
        pathway={pathway} stage={stage}
        onGo={goStage} onNext={next} onPrev={prev} onBack={() => setPathway(null)}
      />
    </div>
  )
}

function PathwaySelect({ onChoose }) {
  return (
    <div className="select">
      <div className="select-eyebrow">SIFEM Theory of Change</div>
      <h1>Choose a pathway to explore</h1>
      <p className="lead">SIFEM&rsquo;s Theory of Change outlines how its investments and partnerships contribute to long-term development impact and support its strategic objectives and the SDGs, through three key pillars.</p>
      <div className="cards">
        {ORDER.map((k, i) => {
          const p = PATH[k]
          const Ic = ICONS[p.icon]
          return (
            <button
              key={k} className="pcard"
              style={{ '--c-accent': p.accent, '--c-tint': p.tint, '--c-tint-strong': p.tintStrong, '--d': `${i * 90}ms` }}
              onClick={() => onChoose(k)}
            >
              <div className="pcard-badge"><Ic size={26} strokeWidth={1.9} /></div>
              <h2>{p.name}</h2>
              {p.sub && <div className="sub">{p.sub}</div>}
              <div className="dest"><b><ArrowRight size={16} strokeWidth={2.2} /></b><span>{SUMMARY[`${k}-impact`]}</span></div>
              <div className="sdgs">
                {IMPACT_SDGS[k].map(n => <img key={n} className="sdg-ic" src={SDG[n]} alt={`SDG ${n}`} />)}
              </div>
              <div className="go">Explore this pathway <ArrowRight size={16} strokeWidth={2.4} /></div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Journey({ pathway, stage, onGo, onNext, onPrev, onBack }) {
  const p = PATH[pathway]
  const Ic = ICONS[p.icon]
  const themeStyle = { '--accent': p.accent, '--accent-dark': p.accentDark, '--tint': p.tint, '--tint-strong': p.tintStrong, '--accent-ink': p.ink }

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [stage])
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'ArrowRight') onNext()
      else if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onNext, onPrev])

  return (
    <div className="journey" style={themeStyle}>
      <div className="jbar">
        <button className="back-link" onClick={onBack}><ChevronLeft size={15} strokeWidth={2.2} />Pathways</button>
        <div className="jtitle">
          <div className="badge"><Ic size={19} strokeWidth={1.9} /></div>
          <div className="nm">{p.name}<small>Guided pathway{p.sub ? ` · ${p.sub.replace('& ', '')}` : ''}</small></div>
        </div>
      </div>

      <div className="stepper">
        <div className="stepper-track">
          <div className="stepper-line"><div className="stepper-fill" style={{ width: `${(stage / 3) * 100}%` }} /></div>
          {STAGES.map((s, i) => (
            <button
              key={s.key} className="step"
              data-state={i < stage ? 'done' : (i === stage ? 'current' : 'todo')}
              onClick={() => onGo(i)}
            >
              <span className="step-dot">{i + 1}</span>
              <span className="step-label">{s.step}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="stage-wrap">
        <div key={stage} className="stage-content">
          <StageView pathway={pathway} index={stage} />
        </div>
      </div>

      <div className="nav">
        <div className="nav-inner">
          <button className="btn btn-ghost" onClick={onPrev} disabled={stage === 0}>
            <ChevronLeft size={16} strokeWidth={2.2} />Back
          </button>
          <div className="nav-dots">
            {[0, 1, 2, 3].map(d => <span key={d} className="nav-dot" data-on={d === stage} />)}
          </div>
          <button className="btn btn-primary" onClick={onNext}>
            {stage < 3 ? (
              <><span className="btn-col"><span>Next</span><span className="sub">{STAGES[stage + 1].step}</span></span><ArrowRight size={17} strokeWidth={2.2} /></>
            ) : (
              <><RotateCcw size={16} strokeWidth={2.2} />Explore another pathway</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// Horizontal, scroll-snapping row of cards with arrow controls.
function CardRow({ children }) {
  const ref = useRef(null)
  const [st, setSt] = useState({ left: false, right: false })
  const update = () => {
    const el = ref.current
    if (!el) return
    setSt({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 })
  }
  useEffect(() => {
    update()
    const el = ref.current
    if (el) el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      if (el) el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const by = (dx) => ref.current?.scrollBy({ left: dx, behavior: 'smooth' })
  const scrollable = st.left || st.right
  return (
    <div className="cardrow-wrap">
      {scrollable && (
        <div className="cardrow-controls">
          <button className="cardrow-arrow" onClick={() => by(-360)} disabled={!st.left} aria-label="Scroll left">
            <ChevronLeft size={18} strokeWidth={2.4} />
          </button>
          <button className="cardrow-arrow" onClick={() => by(360)} disabled={!st.right} aria-label="Scroll right">
            <ChevronRight size={18} strokeWidth={2.4} />
          </button>
        </div>
      )}
      <div className="cardrow" ref={ref}>{children}</div>
    </div>
  )
}

function StageView({ pathway, index }) {
  const st = STAGES[index]
  const tier = st.key
  const p = PATH[pathway]
  const Ic = ICONS[p.icon]
  const eyebrow = (
    <div className="stage-eyebrow"><Ic size={15} strokeWidth={1.9} /> {st.eyebrow}</div>
  )

  if (tier === 'input') {
    return (
      <>
        {eyebrow}
        <h2 className="stage-h">{st.title}</h2>
        <p className="stage-lead">{SUMMARY['input']}</p>
        <CardRow>
          {INPUT_CATEGORIES.map((c, i) => <InputCategoryCard key={c.key} cat={c} i={i} />)}
        </CardRow>
        <TransitionBlock pathway={pathway} index={index} />
      </>
    )
  }

  if (tier === 'impact') {
    const node = nodesFor('impact', pathway)[0] || {}
    const d = node.data || {}
    const hasDetail = (d.evidence && d.evidence.length) || (d.assumptions && d.assumptions.length) || (d.risks && d.risks.length)
    return (
      <>
        {eyebrow}
        <div className="impact-hero">
          <div className="crown"><Trophy size={28} strokeWidth={1.9} /></div>
          <h2>{SUMMARY[`${pathway}-impact`]}</h2>
        </div>
        <div className="impact-hero">
          <div className="sdgs">
            {IMPACT_SDGS[pathway].map(n => (
              <div key={n} className="sdg-tile"><img src={SDG[n]} alt={`SDG ${n}`} /><span>{SDG_LABELS[n] || ''}</span></div>
            ))}
          </div>
        </div>
        {hasDetail && (
          <div className="impact-detail">
            <StaticDetail data={d} />
            <EvidenceLegend />
          </div>
        )}
      </>
    )
  }

  // output / outcome
  const list = nodesFor(tier, pathway)
  const eco = ECOSYSTEM[tier]
  return (
    <>
      {eyebrow}
      <h2 className="stage-h">{st.title}</h2>
      <p className="stage-lead">{SUMMARY[`${pathway}-${tier}`]}</p>
      <CardRow>
        {list.map((n, i) => <StepCard key={n.id} node={n} i={i} />)}
        {eco.node && <StepCard node={eco.node} cross i={list.length} />}
      </CardRow>
      <TransitionBlock pathway={pathway} index={index} />
      <EvidenceLegend />
    </>
  )
}

function InputCategoryCard({ cat, i = 0 }) {
  const [open, setOpen] = useState({})
  const count = cat.nodes.length
  const indicators = INPUT_INDICATORS[cat.key]
  const toggle = (k) => setOpen(o => ({ ...o, [k]: !o[k] }))
  return (
    <div className="scard" style={{ '--i': i }}>
      <h3 className="scard-name">{cat.title}</h3>
      <p className="scard-desc">{cat.summary}</p>
      <div className="toggles">
        <button className="tg inputs" data-open={!!open.inputs} onClick={() => toggle('inputs')}>
          <Layers size={13} strokeWidth={1.9} /> {count} underlying input{count > 1 ? 's' : ''}
        </button>
        {indicators && indicators.length > 0 && (
          <button className="tg indicator" data-open={!!open.indicator} onClick={() => toggle('indicator')}>
            Indicators <span className="n">{indicators.length}</span>
          </button>
        )}
      </div>
      <div className={`detail${open.inputs ? ' open' : ''}`}>
        <ul className="sublist">
          {cat.nodes.map(n => <li key={n.id}><b>{n.data.label}.</b> {n.data.description}</li>)}
        </ul>
      </div>
      {indicators && indicators.length > 0 && (
        <div className={`detail${open.indicator ? ' open' : ''}`}>
          <div className="mini-h indicator">Indicators</div>
          <ul className="indicator">{indicators.map((x, k) => <li key={k}>{x}</li>)}</ul>
        </div>
      )}
    </div>
  )
}

function StepCard({ node, cross, i = 0 }) {
  const d = node.data || {}
  const indicators = INDICATORS[node.id]
  return (
    <div className={`scard${cross ? ' cross' : ''}`} style={{ '--i': i }}>
      {cross && <div className="clabel"><Layers size={13} strokeWidth={1.9} /> Cross-cutting: Ecosystem building &middot; runs across all pathways</div>}
      <h3 className="scard-name">{d.label}</h3>
      {d.description && <p className="scard-desc">{d.description}</p>}
      <DetailToggles data={d} indicators={indicators} />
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

function DetailToggles({ data, indicators }) {
  const [open, setOpen] = useState({})
  const sets = [
    ['evidence', 'Evidence', data.evidence],
    ['assume', 'Assumptions', data.assumptions],
    ['risk', 'Impact risks', data.risks],
    ['indicator', 'Indicators', indicators],
  ].filter(([, , items]) => items && items.length)
  if (!sets.length) return null
  return (
    <>
      <div className="toggles">
        {sets.map(([cls, label, items]) => (
          <button
            key={cls} className={`tg ${cls}`}
            data-open={!!open[cls]}
            onClick={() => setOpen(o => ({ ...o, [cls]: !o[cls] }))}
          >
            {label} <span className="n">{items.length}</span>
          </button>
        ))}
      </div>
      {sets.map(([cls, label, items]) => (
        <div key={cls} className={`detail${open[cls] ? ' open' : ''}`}>
          <div className={`mini-h ${cls}`}>{label}</div>
          <ul className={cls}>{items.map((x, k) => <li key={k}>{cls === 'evidence' ? <EvidenceItem item={x} /> : x}</li>)}</ul>
        </div>
      ))}
    </>
  )
}

function StaticDetail({ data }) {
  const sets = [
    ['evidence', 'Evidence', data.evidence],
    ['assume', 'Assumptions', data.assumptions],
    ['risk', 'Impact risks', data.risks],
  ].filter(([, , items]) => items && items.length)
  return (
    <>
      {sets.map(([cls, label, items]) => (
        <div key={cls} className="detail open static">
          <div className={`mini-h ${cls}`}>{label}</div>
          <ul className={cls}>{items.map((x, k) => <li key={k}>{cls === 'evidence' ? <EvidenceItem item={x} /> : x}</li>)}</ul>
        </div>
      ))}
    </>
  )
}

function EvidenceLegend() {
  return (
    <p className="ev-legend">
      Each source of evidence is classified into two categories. <span className="k-strong">Strong evidence</span>: widely accepted, supported by multiple rigorous studies, with results replicable across contexts. <span className="k-emerging">Emerging evidence</span>: empirical backing from a few studies and a limited set of case studies; indicative trends but limited generalisability.
    </p>
  )
}

function TransitionBlock({ pathway, index }) {
  if (index >= 3) return null
  const tx = TRANSITIONS[pathway][index]
  const nextStep = STAGES[index + 1].step.toLowerCase()
  return (
    <div className="transition">
      <div className="tx">{tx} <b>Next: {nextStep}.</b></div>
    </div>
  )
}
