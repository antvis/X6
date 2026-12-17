import { describe, expect, it, vi } from 'vitest'
import { edgeToolRegistry } from '../../../src/registry/tool'

describe('Arrowhead', () => {
  it('takes the drag start from the touch point on touchstart', () => {
    const graph: any = {
      snapToGrid: vi.fn((x: number, y: number) => ({ x, y })),
      view: { undelegateEvents: vi.fn(), guard: vi.fn(() => false) },
      options: {},
    }
    const edgeView: any = {
      graph,
      cell: { startBatch: vi.fn(), isEdge: () => true, isNode: () => false },
      can: vi.fn(() => true),
      prepareArrowheadDragging: vi.fn(() => ({})),
      setEventData: vi.fn(),
      on: vi.fn(),
    }
    const toolsView: any = { focus: vi.fn(), blur: vi.fn() }

    const Ctor: any = edgeToolRegistry.get('target-arrowhead')
    const tool = new Ctor()
    tool.config(edgeView, toolsView)
    tool.guard = () => false
    tool.delegateDocumentEvents = vi.fn()

    // A jQuery-style touch event: no clientX of its own, the point is in changedTouches.
    const evt: any = {
      type: 'touchstart',
      data: {},
      stopPropagation: vi.fn(),
      preventDefault: vi.fn(),
      originalEvent: { changedTouches: [{ clientX: 120, clientY: 80 }] },
    }
    tool.onMouseDown(evt)

    expect(graph.snapToGrid).toHaveBeenCalledWith(120, 80)
    expect(edgeView.prepareArrowheadDragging).toHaveBeenCalledWith(
      'target',
      expect.objectContaining({ x: 120, y: 80 }),
    )
  })
})
