import { Graph } from '@antv/x6'

const graph = new Graph({
  container: 'container',
  height: 100,
  interacting: false,
})

const stops = [
  { offset: '0%', color: '#bc4800' },
  { offset: '50%', color: '#ffdc76' },
  { offset: '100%', color: '#bc4800' },
]

function addEdge(y: number, attrs?: Record<string, number>) {
  graph.addEdge({
    source: { x: 24, y },
    target: { x: graph.container.clientWidth - 24, y },
    attrs: {
      line: {
        strokeWidth: 24,
        targetMarker: null,
        stroke: { type: 'linearGradient', stops, attrs },
      },
    },
  })
}

addEdge(28)
addEdge(72, { x1: 0, y1: 60, x2: 0, y2: 84 })

window.addEventListener('pagehide', () => graph.dispose(), { once: true })
