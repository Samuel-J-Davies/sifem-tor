import { Handle, Position } from '@xyflow/react'
import { THEME_CONFIG } from '../tocData'

const TIER_CONFIG = {
  input:      { label: 'Input',      bg: '#0E2D5C', text: '#fff' },
  output:     { label: 'Output',     bg: '#1A5448', text: '#fff' },
  outcome:    { label: 'Outcome',    bg: '#2D7A4F', text: '#fff' },
  impact:     { label: 'Impact',     bg: '#1A3A28', text: '#fff' },
}

export function ToCNode({ data, selected }) {
  const tier    = TIER_CONFIG[data.tier] || TIER_CONFIG.output
  const theme   = THEME_CONFIG[data.theme]
  const themeColor = theme?.color || '#64748b'

  return (
    <div
      style={{
        background: selected ? '#f0f7ff' : '#ffffff',
        border: `1px solid ${selected ? themeColor : '#e2e8f0'}`,
        borderLeft: `4px solid ${themeColor}`,
        borderRadius: '8px',
        padding: '11px 13px',
        width: '210px',
        minHeight: '88px',
        boxShadow: selected
          ? `0 0 0 2px ${themeColor}28, 0 4px 16px rgba(0,0,0,0.10)`
          : '0 1px 4px rgba(0,0,0,0.07)',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <Handle type="target" position={Position.Left}  style={{ opacity: 0, pointerEvents: 'none' }} />

      {/* Tier badge + theme dot */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '7px' }}>
        <span style={{
          display: 'inline-block',
          background: tier.bg,
          color: tier.text,
          fontSize: '9px', fontWeight: 700,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          padding: '2px 7px', borderRadius: '3px',
        }}>
          {tier.label}
        </span>
        <span style={{
          display: 'inline-block',
          background: themeColor,
          fontSize: '9px', fontWeight: 600,
          color: '#fff',
          letterSpacing: '0.06em', textTransform: 'uppercase',
          padding: '2px 6px', borderRadius: '3px',
          opacity: 0.85,
        }}>
          {theme?.label || data.theme}
        </span>
      </div>

      {/* Label */}
      <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#0f172a', lineHeight: 1.35 }}>
        {data.label}
      </div>

      {/* Metric */}
      {data.metric && (
        <div style={{ marginTop: '5px', fontSize: '10.5px', color: '#64748b', fontWeight: 500 }}>
          {data.metric}
        </div>
      )}

      <Handle type="source" position={Position.Right} style={{ opacity: 0, pointerEvents: 'none' }} />
    </div>
  )
}
