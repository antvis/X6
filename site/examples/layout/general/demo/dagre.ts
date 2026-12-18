import { DagreLayout } from '@antv/layout'
import { Graph } from '@antv/x6'

// This example uses the synchronous layout(data) API from @antv/layout@^0.3.12.
// In 1.x, use `await dagreLayout.execute(layoutGraph)` with a Graph from
// @antv/graphlib. The result stores node centers in node.data.x and node.data.y.

const edgePairs: [string, string][] = [
  ['1', '2'],
  ['2', '3'],
  ['2', '4'],
  ['4', '5'],
  ['4', '6'],
  ['4', '7'],
  ['4', '8'],
  ['5', '9'],
  ['6', '10'],
  ['7', '11'],
  ['8', '12'],
]

const nodes = Array.from({ length: 12 }, (_, index) => {
  const i = index + 1
  return {
    id: `${i}`,
    shape: 'circle',
    width: 32,
    height: 32,
    label: i,
    attrs: {
      body: {
        fill: '#5F95FF',
        stroke: 'transparent',
      },
      label: {
        fill: '#ffffff',
      },
    },
  }
})

const edges = edgePairs.map(([source, target]) => ({
  source,
  target,
  attrs: {
    line: {
      stroke: '#A2B1C3',
      strokeWidth: 2,
    },
  },
}))

const graph = new Graph({
  container: document.getElementById('container')!,
})

const dagreLayout = new DagreLayout({
  type: 'dagre',
  rankdir: 'LR',
  align: 'UR',
  ranksep: 35,
  nodesep: 15,
})
const model = dagreLayout.layout({ nodes, edges })

graph.fromJSON(model)
