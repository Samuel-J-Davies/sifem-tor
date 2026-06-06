import { useState } from 'react'
import {
  TrendingUp, Leaf, Users, Banknote, GraduationCap, Handshake,
  ChevronRight, Layers,
} from 'lucide-react'
import { SidePanel } from './SidePanel'
import {
  THEME, LANES, TIERS, INPUT_CATEGORIES, ECOSYSTEM, IMPACT_SDGS, buildCell, SUMMARY,
} from '../tocContent'

const ICONS = { TrendingUp, Leaf, Users, Banknote, GraduationCap, Handshake }

const OBJECTIVES = [
  { key: 'all',      label: 'Overview',               goal: null },
  { key: 'economic', label: 'Economic Opportunities', goal: 'Sustainable & inclusive economic growth and decent work' },
  { key: 'climate',  label: 'Climate Change',         goal: 'Low-carbon & climate-resilient economies' },
  { key: 'social',   label: 'Social Responsibility',  goal: 'Reduced social & gender inequalities' },
]

// CSS-var style helper for a theme
const themeVars = (key) => {
  const t = THEME[key]
  return { '--accent': t.accent, '--tint': t.tint, '--tint-strong': t.tintStrong }
}

// column index in the grid for a tier (1=inputs, 2=lane-tag, 3=output, 4=outcome, 5=impact)
const TIER_COL = { output: 3, outcome: 4, impact: 5 }

export function ToCDiagram() {
  const [objective, setObjective] = useState('all')
  const [cell, setCell] = useState(null)

  const dimLane = (laneKey) => objective !== 'all' && objective !== laneKey
  const active = OBJECTIVES.find(o => o.key === objective)

  let delay = 0
  const nextDelay = () => (delay += 45)

  // open side panel for a lane cell
  const openLane = (laneKey, tierKey) => setCell(buildCell(laneKey, tierKey))
  // open side panel for an input category
  const openInput = (cat) => setCell({
    kind: 'input', title: cat.title, tierLabel: 'Input', laneName: 'Shared foundation',
    themeKey: 'input', summary: cat.summary, nodes: cat.nodes, sdgs: [],
  })
  // open side panel for an ecosystem band
  const openEco = (tierKey) => {
    const e = ECOSYSTEM[tierKey]
    setCell({
      kind: 'eco', title: e.title, tierLabel: tierKey === 'output' ? 'Output · Cross-cutting' : 'Outcome · Cross-cutting',
      laneName: 'Cross-cutting', themeKey: 'ecosystem', summary: e.summary, nodes: e.nodes, sdgs: [],
    })
  }

  return (
    <div className="app">
      {/* Header */}
      <div className="topbar">
        <div className="brand-mark">+</div>
        <div>
          <div className="brand-title">SIFEM &mdash; Theory of Change 2025&ndash;28</div>
          <div className="brand-sub">How SIFEM&rsquo;s activities and inputs create development impact across three strategic objectives</div>
        </div>
      </div>

      {/* Objective selector */}
      <div className="selector">
        <span className="selector-eyebrow">Pathway</span>
        <div className="seg" role="tablist">
          {OBJECTIVES.map(o => (
            <button
              key={o.key}
              className="seg-btn"
              data-active={o.key === objective}
              data-key={o.key}
              onClick={() => setObjective(o.key)}
            >
              {o.label}
            </button>
          ))}
        </div>
        {active?.goal && (
          <span className="selector-goal">
            <b style={{ color: THEME[objective].accent }}>&rarr;&nbsp;</b>{active.goal}
          </span>
        )}
      </div>

      {/* Matrix */}
      <div className="matrix-scroll">
        <div className="matrix">

          {/* Row 1 — tier headers */}
          <div className="thead inputs-h" style={{ gridColumn: 1, gridRow: 1 }}>Activities &amp; Inputs</div>
          <div className="thead" style={{ gridColumn: 2, gridRow: 1 }} />
          {TIERS.map(t => (
            <div key={t.key} className="thead" style={{ gridColumn: TIER_COL[t.key], gridRow: 1 }}>{t.label}</div>
          ))}

          {/* Inputs panel — column 1, rows 2-5 */}
          <div className="inputs-panel" style={themeVars('input')}>
            <div className="inputs-head">Shared foundation</div>
            {INPUT_CATEGORIES.map(cat => {
              const Icon = ICONS[cat.icon]
              return (
                <div key={cat.key} className="input-card" onClick={() => openInput(cat)}>
                  <div className="input-ic"><Icon size={18} strokeWidth={1.9} /></div>
                  <div className="input-title">{cat.title}</div>
                  <div className="input-text">{cat.summary}</div>
                </div>
              )
            })}
            <ChevronRight className="flow-into" size={22} strokeWidth={2.2} />
          </div>

          {/* Row 2 — cross-cutting ecosystem */}
          <div className="crosscut-tag" style={{ gridColumn: 2, gridRow: 2 }}>
            <Layers className="ic" size={18} strokeWidth={1.9} />
            Cross-cutting
          </div>
          {['output', 'outcome'].map(tk => (
            <div
              key={tk}
              className="cell eco"
              style={{ gridColumn: TIER_COL[tk], gridRow: 2, ...themeVars('ecosystem'), '--delay': `${nextDelay()}ms` }}
              onClick={() => openEco(tk)}
            >
              <div className="cell-eyebrow"><span className="cell-dot" />{ECOSYSTEM[tk].title}</div>
              <div className="cell-text">{ECOSYSTEM[tk].summary}</div>
              {tk === 'output' && <ChevronRight className="chevron" size={18} strokeWidth={2.2} />}
            </div>
          ))}

          {/* Rows 3-5 — the three lanes */}
          {LANES.map((lane, i) => {
            const row = 3 + i
            const Icon = ICONS[lane.icon]
            const dimmed = dimLane(lane.key)
            return (
              <FragmentLane
                key={lane.key}
                lane={lane}
                Icon={Icon}
                row={row}
                dimmed={dimmed}
                openLane={openLane}
                nextDelay={nextDelay}
              />
            )
          })}
        </div>
      </div>

      {cell && <SidePanel cell={cell} onClose={() => setCell(null)} />}
    </div>
  )
}

function FragmentLane({ lane, Icon, row, dimmed, openLane, nextDelay }) {
  const sdgs = IMPACT_SDGS[lane.key]
  return (
    <>
      {/* lane tag (column 2) */}
      <div className={`lane-tag${dimmed ? ' dim' : ''}`} style={{ gridColumn: 2, gridRow: row, ...themeVars(lane.key), '--delay': `${nextDelay()}ms` }}>
        <div className="lane-badge"><Icon size={20} strokeWidth={1.9} /></div>
        <div>
          <div className="lane-name">{lane.label}</div>
          {lane.sublabel && <div className="lane-sub">{lane.sublabel}</div>}
        </div>
      </div>

      {/* output */}
      <LaneCell lane={lane} tier="output" row={row} dimmed={dimmed} openLane={openLane} nextDelay={nextDelay} />
      {/* outcome */}
      <LaneCell lane={lane} tier="outcome" row={row} dimmed={dimmed} openLane={openLane} nextDelay={nextDelay} />
      {/* impact */}
      <LaneCell lane={lane} tier="impact" row={row} dimmed={dimmed} openLane={openLane} nextDelay={nextDelay} sdgs={sdgs} />
    </>
  )
}

function LaneCell({ lane, tier, row, dimmed, openLane, nextDelay, sdgs }) {
  const key = `${lane.key}-${tier}`
  const text = SUMMARY[key]
  const isImpact = tier === 'impact'
  return (
    <div
      className={`cell lane${isImpact ? ' impact' : ''}${dimmed ? ' dim' : ''}`}
      style={{ gridColumn: TIER_COL[tier], gridRow: row, ...themeVars(lane.key), '--delay': `${nextDelay()}ms` }}
      onClick={() => openLane(lane.key, tier)}
    >
      {isImpact ? (
        <>
          <div className="cell-eyebrow"><span className="cell-dot" />Impact</div>
          <div className="cell-title">{text}</div>
          {sdgs && (
            <div className="sdg-row">
              {sdgs.map(n => <span key={n} className="sdg-chip">SDG&nbsp;{n}</span>)}
            </div>
          )}
        </>
      ) : (
        <div className="cell-text">{text}</div>
      )}
      {tier !== 'impact' && <ChevronRight className="chevron" size={18} strokeWidth={2.2} />}
    </div>
  )
}
