import { X } from 'lucide-react'
import { THEME, SDG_LABELS } from '../tocContent'

function MiniList({ title, items, variant }) {
  if (!items || !items.length) return null
  return (
    <>
      <div className="mini-h">{title}</div>
      <ul className={`mini-list ${variant}`}>
        {items.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </>
  )
}

export function SidePanel({ cell, onClose }) {
  // derive theme: lane cells carry laneKey; others carry themeKey
  const themeKey = cell.themeKey || cell.laneKey || 'input'
  const t = THEME[themeKey] || THEME.input
  const { title, tierLabel, summary, nodes = [], sdgs = [] } = cell

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className="panel" role="dialog" aria-label={title}>
        <div className="panel-head">
          <button className="panel-close" onClick={onClose} aria-label="Close"><X size={17} strokeWidth={2} /></button>
          <div className="panel-badges">
            <span className="badge" style={{ background: t.accent }}>{tierLabel}</span>
            <span className="badge" style={{ background: '#eef2f5', color: t.ink }}>{t.name}</span>
          </div>
          <h2 className="panel-title">{title}</h2>
          {sdgs.length > 0 && (
            <div className="panel-sdg">
              {sdgs.map(n => (
                <span key={n} className="chip">SDG {n} &middot; {SDG_LABELS[n] || ''}</span>
              ))}
            </div>
          )}
        </div>

        {summary && <p className="panel-summary">{summary}</p>}

        <div className="panel-body">
          {nodes.map(node => {
            const d = node.data
            return (
              <div key={node.id} className="node-block">
                <h3 className="node-name">{d.label}</h3>
                {d.description && <p className="node-desc">{d.description}</p>}
                <MiniList title="Supporting evidence" items={d.evidence}    variant="evidence" />
                <MiniList title="Key assumptions"     items={d.assumptions} variant="assume" />
                <MiniList title="Impact risks"        items={d.risks}       variant="risk" />
              </div>
            )
          })}
        </div>
      </aside>
    </>
  )
}
