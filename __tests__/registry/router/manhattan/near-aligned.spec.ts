import { expect, it, vi } from 'vitest'
import { type EdgeView, Line, Model, Point } from '../../../../src'
import { manhattan } from '../../../../src/registry/router/manhattan'
import { SortedSet } from '../../../../src/registry/router/manhattan/sorted-set'

function setup(dy: number, height = 100) {
  const model = new Model()
  const node = { shape: 'rect', y: 0, width: 40, height: 40 }
  const source = model.addNode({ ...node, x: 0 })
  const target = model.addNode({ ...node, x: 300 })
  const obstacle = model.addNode({
    shape: 'rect',
    x: 110,
    y: 20 - height / 2,
    width: 100,
    height,
  })
  const cell = model.addEdge({
    shape: 'edge',
    source: source.id,
    target: target.id,
  })
  const sourceAnchor = new Point(40, 20 + dy)
  const targetAnchor = new Point(300, 20)
  const view = {
    graph: { model, grid: { getGridSize: () => 1 } },
    cell,
    sourceBBox: source.getBBox(),
    targetBBox: target.getBBox(),
    sourceAnchor,
    targetAnchor,
  } as EdgeView
  return { view, sourceAnchor, targetAnchor, obstacle }
}

it.each([0.4, -0.4])(
  'routes around an obstacle with a %s px port offset',
  (dy) => {
    const { view, sourceAnchor, targetAnchor, obstacle } = setup(dy)
    const vertices = manhattan.call(view, [], {}, view)
    const points = [sourceAnchor, ...vertices, targetAnchor]
    const box = obstacle.getBBox()
    for (let i = 1; i < points.length; i += 1) {
      const a = points[i - 1]
      const b = points[i]
      expect(a.x === b.x || a.y === b.y).toBe(true)
      expect(box.intersectsWithLine(new Line(a, b))).toBeNull()
    }
  },
)

it('respects an explicit loop budget even when it equals the default', () => {
  const { view } = setup(0.4)
  const pop = vi.spyOn(SortedSet.prototype, 'pop')
  manhattan.call(view, [], { maxLoopCount: 2000 }, view)
  expect(pop).toHaveBeenCalledTimes(2000)
})

it('bounds the default retry when the obstacle is still too tall', () => {
  const { view } = setup(0.4, 2000)
  const pop = vi.spyOn(SortedSet.prototype, 'pop')
  manhattan.call(view, [], {}, view)
  expect(pop.mock.calls.length).toBeGreaterThan(2000)
  expect(pop.mock.calls.length).toBeLessThanOrEqual(2500)
})
