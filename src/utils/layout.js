import Dagre from '@dagrejs/dagre'

const NODE_WIDTH = 210
const NODE_HEIGHT = 90

/**
 * Takes raw nodes and edges, runs Dagre left-to-right layout,
 * and returns nodes with computed positions.
 */
export function getLayoutedElements(nodes, edges) {
  const g = new Dagre.graphlib.Graph()
  g.setDefaultEdgeLabel(() => ({}))
  g.setGraph({
    rankdir: 'LR',
    ranksep: 100,   // horizontal gap between tier columns
    nodesep: 28,    // vertical gap between nodes in same column
    marginx: 60,
    marginy: 60,
  })

  nodes.forEach((node) => {
    g.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT })
  })

  edges.forEach((edge) => {
    g.setEdge(edge.source, edge.target)
  })

  Dagre.layout(g)

  return {
    nodes: nodes.map((node) => {
      const pos = g.node(node.id)
      return {
        ...node,
        position: {
          x: pos.x - NODE_WIDTH / 2,
          y: pos.y - NODE_HEIGHT / 2,
        },
      }
    }),
    edges,
  }
}
