import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Graph, Point } from '../../../src'
import type { Segments } from '../../../src/registry/tool/segments'
import type { EdgeView } from '../../../src/view/edge'

describe('Segments', () => {
  let container: HTMLElement
  let graph: Graph

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
    graph = new Graph({ container, width: 800, height: 600, async: false })
    vi.spyOn(graph, 'snapToGrid').mockImplementation(
      (x: any, y: any) => new Point(x, y),
    )
    // Not implemented by jsdom.
    document.elementFromPoint = () => null
  })

  afterEach(() => {
    graph.dispose()
    container.remove()
    delete (document as any).elementFromPoint
  })

  const createEdge = (options: Record<string, any>) => {
    const source = graph.addNode({ x: 60, y: 40, width: 100, height: 60 })
    const target = graph.addNode({ x: 650, y: 450, width: 100, height: 60 })
    return graph.addEdge({ source, target, tools: ['segments'], ...options })
  }

  const dragHandle = (
    edge: ReturnType<typeof createEdge>,
    index: number,
    moves: [number, number][],
  ) => {
    const view = graph.findViewByCell(edge) as EdgeView
    const tool = (view as any).tools.tools[0] as Segments
    const handle = (tool as any).handles[index].container as Element
    const fire = (target: EventTarget, type: string, x = 0, y = 0) =>
      target.dispatchEvent(
        new MouseEvent(type, { bubbles: true, clientX: x, clientY: y }),
      )

    fire(handle, 'mousedown')
    moves.forEach(([x, y]) => {
      fire(document, 'mousemove', x, y)
    })
    fire(document, 'mouseup')
  }

  it('should move the dragged segment of a routed edge without vertices', () => {
    const edge = createEdge({ router: 'orth' })
    const view = graph.findViewByCell(edge) as EdgeView
    expect(view.routePoints.map((p) => p.toJSON())).toEqual([{ x: 700, y: 70 }])

    dragHandle(edge, 1, [
      [660, 280],
      [620, 280],
    ])

    expect(edge.getVertices()).toEqual([
      { x: 620, y: 70 },
      { x: 620, y: 480 },
    ])
  })

  it('should not change the vertices when the handle is not moved', () => {
    const edge = createEdge({ router: 'orth' })

    dragHandle(edge, 1, [])

    expect(edge.getVertices()).toEqual([])
  })

  it('should move the dragged segment of an edge with vertices', () => {
    const edge = createEdge({
      vertices: [
        { x: 300, y: 70 },
        { x: 300, y: 480 },
      ],
    })

    dragHandle(edge, 1, [
      [350, 280],
      [400, 280],
    ])

    expect(edge.getVertices()).toEqual([
      { x: 400, y: 70 },
      { x: 400, y: 480 },
    ])
  })
})
