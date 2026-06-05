import { useState, useCallback, useMemo } from 'react'
import {
  ReactFlow, Controls, Background, BackgroundVariant,
  useNodesState, useEdgesState, Panel,
} from '@xyflow/react'
import { ToCNode } from './ToCNode'
import { SidePanel } from './SidePanel'
import { getLayoutedElements } from '../utils/layout'
import { tocNodes, tocEdges, THEME_CONFIG } from '../tocData'

const nodeTypes = { tocNode: ToCNode }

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

export function ToCDiagram() {
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getLayoutedElements(tocNodes, tocEdges), []
  )
  const [nodes, , onNodesChange] = useNodesState(layoutedNodes)
  const [edges, , onEdgesChange] = useEdgesState(layoutedEdges)
  const [selectedNode, setSelectedNode]   = useState(null)
  const [legendOpen, setLegendOpen]       = useState(true)

  const onNodeClick  = useCallback((_, node) => setSelectedNode(node), [])
  const onPaneClick  = useCallback(() => setSelectedNode(null), [])

  return (
    <div style={{ width: '100vw', height: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* Header */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '64px', zIndex: 10,
        background: '#0E2D5C', color: '#fff',
        display: 'flex', alignItems: 'center', padding: '0 24px', gap: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
      }}>
        {/* SIFEM logo placeholder — swap for <img src="/sifem-logo.svg"> if available */}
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
            Click any node to explore its pathway, assumptions, evidence, and risks
          </div>
        </div>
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
        fitViewOptions={{ padding: 0.10 }}
        defaultEdgeOptions={defaultEdgeOptions}
        style={{ paddingTop: '64px' }}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#e2e8f0" />
        <Controls position="bottom-left" showInteractive={false}
          style={{ marginBottom: '24px', marginLeft: '24px' }} />

        {/* Legend */}
        <Panel position="bottom-right" style={{ marginBottom: '24px', marginRight: '24px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.97)', border: '1px solid #e2e8f0',
            borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
            overflow: 'hidden',
          }}>
            {/* Legend toggle header */}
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
