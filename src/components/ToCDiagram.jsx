import { useState, useCallback, useMemo, useEffect, useRef } from 'react'
import {
  ReactFlow, Controls, Background, BackgroundVariant,
  useNodesState, useEdgesState, useReactFlow, Panel,
} from '@xyflow/react'
import { ToCNode } from './ToCNode'
import { SidePanel } from './SidePanel'
import { getLayoutedElements } from '../utils/layout'
import { tocNodes, tocEdges, THEME_CONFIG } from '../tocData'

const nodeTypes = { tocNode: ToCNode }

// The three strategic objectives, plus a full-system overview.
const OBJECTIVES = [
  { key: 'all',      label: 'Overview',               color: '#0E2D5C', goal: null },
  { key: 'economic', label: 'Economic Opportunities', color: THEME_CONFIG.economic.color, goal: 'Sustainable & inclusive economic growth and decent work' },
  { key: 'climate',  label: 'Climate Change',         color: THEME_CONFIG.climate.color,  goal: 'Low-carbon & climate-resilient economies' },
  { key: 'social',   label: 'Social Responsibility',  color: THEME_CONFIG.social.color,   goal: 'Reduced social & gender inequalities' },
]

const TIERS = [
  { key: 'input',   label: 'Inputs'   },
  { key: 'output',  label: 'Outputs'  },
  { key: 'outcome', label: 'Outcomes' },
  { key: 'impact',  label: 'Impact'   },
]

const TIER_COLORS = {
  input:   '#0E2D5C',
  output:  '#1A5448',
  outcome: '#2D7A4F',
  impact:  '#1A3A28',
}

const defaultEdgeOptions = {
  type: 'smoothstep',
  style: { stroke: '#cbd5e1', strokeWidth: 1.5 },
  animated: false,
}

const HEADER_H   = 64
const SELECTOR_H = 54
const TOP_CHROME = HEADER_H + SELECTOR_H

// Which nodes are visible for a given objective.
// Inputs are always shown (shared foundation). Ecosystem / cross-cutting
// outputs are always shown (option a). Otherwise match the objective theme.
function getVisibleNodeIds(objective) {
  if (objective === 'all') return null // everything
  const ids = new Set()
  for (const node of tocNodes) {
    const { tier, theme } = node.data
    if (tier === 'input' || theme === 'ecosystem' || theme === objective) {
      ids.add(node.id)
    }
  }
  return ids
}

export function ToCDiagram() {
  const [objective, setObjective]       = useState('all')
  const [selectedNode, setSelectedNode] = useState(null)
  const [legendOpen, setLegendOpen]     = useState(true)
  const { fitView } = useReactFlow()
  const firstRun = useRef(true)

  // Filter + lay out whenever the objective changes.
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(() => {
    const visibleIds = getVisibleNodeIds(objective)
    const fNodes = visibleIds ? tocNodes.filter(n => visibleIds.has(n.id)) : tocNodes
    const fEdges = visibleIds
      ? tocEdges.filter(e => visibleIds.has(e.source) && visibleIds.has(e.target))
      : tocEdges
    return getLayoutedElements(fNodes, fEdges)
  }, [objective])

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges)

  // Sync nodes/edges on layout change, then re-centre the view.
  useEffect(() => {
    setNodes(layoutedNodes)
    setEdges(layoutedEdges)
    setSelectedNode(null)
    const duration = firstRun.current ? 0 : 450
    firstRun.current = false
    // double rAF so React Flow has measured the new nodes before fitting
    let raf2
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() =>
        fitView({ padding: 0.14, duration })
      )
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      if (raf2) window.cancelAnimationFrame(raf2)
    }
  }, [layoutedNodes, layoutedEdges, setNodes, setEdges, fitView])

  const onNodeClick = useCallback((_, node) => setSelectedNode(node), [])
  const onPaneClick = useCallback(() => setSelectedNode(null), [])

  const active = OBJECTIVES.find(o => o.key === objective)

  return (
    <div style={{ width: '100vw', height: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* Main header */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: HEADER_H, zIndex: 11,
        background: '#0E2D5C', color: '#fff',
        display: 'flex', alignItems: 'center', padding: '0 24px', gap: '14px',
        boxShadow: '0 1px 0 rgba(0,0,0,0.08)',
      }}>
        <div style={{
          width: '34px', height: '34px', background: '#3A7A48',
          borderRadius: '50%', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ color: '#fff', fontSize: '18px', fontWeight: 700, lineHeight: 1 }}>+</span>
        </div>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em' }}>
            SIFEM Theory of Change 2025–28
          </div>
          <div style={{ fontSize: '11.5px', opacity: 0.65, marginTop: '1px' }}>
            Choose a strategic objective to trace its pathway, or view the full system
          </div>
        </div>
      </div>

      {/* Objective selector bar */}
      <div style={{
        position: 'absolute', top: HEADER_H, left: 0, right: 0, height: SELECTOR_H, zIndex: 11,
        background: '#ffffff', borderBottom: '1px solid #e2e8f0',
        display: 'flex', alignItems: 'center', gap: '16px', padding: '0 24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}>
        <span style={{
          fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: '#94a3b8', flexShrink: 0,
        }}>
          Pathway
        </span>

        {/* Segmented control */}
        <div style={{
          display: 'inline-flex', background: '#f1f5f9',
          borderRadius: '9px', padding: '3px', gap: '2px', flexShrink: 0,
        }}>
          {OBJECTIVES.map(obj => {
            const isActive = obj.key === objective
            return (
              <button
                key={obj.key}
                onClick={() => setObjective(obj.key)}
                style={{
                  background: isActive ? obj.color : 'transparent',
                  color: isActive ? '#fff' : '#475569',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '6px 14px',
                  fontSize: '13px',
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.15s ease, color 0.15s ease',
                  boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.18)' : 'none',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = '#e2e8f0' }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
              >
                {obj.label}
              </button>
            )
          })}
        </div>

        {/* Contextual goal descriptor */}
        {active?.goal && (
          <div style={{
            fontSize: '12px', color: '#64748b', fontStyle: 'italic',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            minWidth: 0,
          }}>
            <span style={{ color: active.color, fontWeight: 700, fontStyle: 'normal' }}>→ </span>
            {active.goal}
          </div>
        )}
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={true}
        fitView
        fitViewOptions={{ padding: 0.14 }}
        defaultEdgeOptions={defaultEdgeOptions}
        style={{ paddingTop: TOP_CHROME }}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#e2e8f0" />
        <Controls position="bottom-left" showInteractive={false}
          style={{ marginBottom: '24px', marginLeft: '24px' }} />

        {/* Legend */}
        <Panel position="bottom-right" style={{ marginBottom: '24px', marginRight: '24px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.97)', border: '1px solid #e2e8f0',
            borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden',
          }}>
            <button
              onClick={() => setLegendOpen(o => !o)}
              style={{
                width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                padding: '9px 14px', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', borderBottom: legendOpen ? '1px solid #f1f5f9' : 'none',
              }}
            >
              <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b' }}>
                Legend
              </span>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>{legendOpen ? '▾' : '▸'}</span>
            </button>

            {legendOpen && (
              <div style={{ padding: '10px 14px 12px' }}>
                <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '7px' }}>
                  Tier
                </div>
                {TIERS.map(({ key, label }) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: TIER_COLORS[key], flexShrink: 0 }} />
                    <span style={{ fontSize: '12px', color: '#374151', fontWeight: 500 }}>{label}</span>
                  </div>
                ))}

                <div style={{ height: '1px', background: '#f1f5f9', margin: '10px 0 8px' }} />

                <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '7px' }}>
                  Theme
                </div>
                {Object.entries(THEME_CONFIG).map(([key, { label, color }]) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: color, flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: '#374151' }}>{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Panel>
      </ReactFlow>

      {selectedNode && (
        <SidePanel node={selectedNode} onClose={() => setSelectedNode(null)} />
      )}
    </div>
  )
}
