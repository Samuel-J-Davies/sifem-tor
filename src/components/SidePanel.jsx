import { THEME_CONFIG } from '../tocData'

const TIER_CONFIG = {
  input:      { label: 'Input',      color: '#0E2D5C' },
  output:     { label: 'Output',     color: '#1A5448' },
  outcome:    { label: 'Outcome',    color: '#2D7A4F' },
  impact:     { label: 'Impact',     color: '#1A3A28' },
}

const SDG_LABELS = {
  1:'No Poverty', 2:'Zero Hunger', 3:'Good Health', 4:'Quality Education',
  5:'Gender Equality', 7:'Clean Energy', 8:'Decent Work', 9:'Industry & Innovation',
  10:'Reduced Inequalities', 11:'Sustainable Cities', 12:'Responsible Consumption',
  13:'Climate Action', 15:'Life on Land', 17:'Partnerships',
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '22px' }}>
      <h3 style={{
        margin: '0 0 9px', fontSize: '10px', fontWeight: 700,
        letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8',
      }}>
        {title}
      </h3>
      {children}
    </div>
  )
}

function BulletList({ items, color }) {
  if (!items?.length) return null
  return (
    <ul style={{ margin: 0, padding: '0 0 0 16px' }}>
      {items.map((item, i) => (
        <li key={i} style={{
          fontSize: '13px', color: '#374151', lineHeight: 1.6,
          marginBottom: '5px',
        }}>
          {item}
        </li>
      ))}
    </ul>
  )
}

export function SidePanel({ node, onClose }) {
  const tier  = TIER_CONFIG[node.data.tier]  || TIER_CONFIG.output
  const theme = THEME_CONFIG[node.data.theme]
  const { label, metric, description, assumptions, risks, evidence, sdgs } = node.data

  return (
    <div style={{
      position: 'absolute', top: '64px', right: 0, bottom: 0, width: '400px',
      background: '#ffffff',
      boxShadow: '-4px 0 32px rgba(0,0,0,0.10)',
      zIndex: 20, overflowY: 'auto',
      fontFamily: 'Inter, sans-serif',
      borderLeft: '1px solid #f1f5f9',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px 18px',
        borderBottom: '1px solid #f1f5f9',
        position: 'sticky', top: 0, background: '#ffffff', zIndex: 1,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{
              display: 'inline-block', background: tier.color, color: '#fff',
              fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em',
              textTransform: 'uppercase', padding: '3px 9px', borderRadius: '4px',
            }}>
              {tier.label}
            </span>
            {theme && (
              <span style={{
                display: 'inline-block', background: theme.color, color: '#fff',
                fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em',
                textTransform: 'uppercase', padding: '3px 9px', borderRadius: '4px',
                opacity: 0.85,
              }}>
                {theme.label}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close panel"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#94a3b8', fontSize: '22px', padding: '0',
              lineHeight: 1, marginTop: '-2px', flexShrink: 0,
            }}
          >×</button>
        </div>

        <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }}>
          {label}
        </h2>

        {metric && (
          <div style={{ marginTop: '7px', fontSize: '12px', fontWeight: 600, color: theme?.color || tier.color }}>
            {metric}
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '20px 24px' }}>
        {description && (
          <Section title="Description">
            <p style={{ margin: 0, fontSize: '13.5px', color: '#374151', lineHeight: 1.65 }}>
              {description}
            </p>
          </Section>
        )}

        {evidence?.length > 0 && (
          <Section title="Supporting Evidence">
            <BulletList items={evidence} />
          </Section>
        )}

        {assumptions?.length > 0 && (
          <Section title="Key Assumptions">
            <BulletList items={assumptions} />
          </Section>
        )}

        {risks?.length > 0 && (
          <Section title="Impact Risks">
            <ul style={{ margin: 0, padding: '0 0 0 16px' }}>
              {risks.map((r, i) => (
                <li key={i} style={{
                  fontSize: '13px', color: '#7f1d1d', lineHeight: 1.6, marginBottom: '5px',
                }}>
                  {r}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {sdgs?.length > 0 && (
          <Section title="SDG Alignment">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {sdgs.map(n => (
                <span key={n} style={{
                  padding: '4px 10px', borderRadius: '4px',
                  background: '#f1f5f9', color: '#475569',
                  fontSize: '11.5px', fontWeight: 600, whiteSpace: 'nowrap',
                }}>
                  SDG {n} — {SDG_LABELS[n] || ''}
                </span>
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  )
}
