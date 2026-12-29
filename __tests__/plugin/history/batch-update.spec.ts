import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Graph } from '../../../src/graph'
import { Model, type Node } from '../../../src/model'
import { History } from '../../../src/plugin/history'

describe('batchUpdate history', () => {
  let graph: Graph
  let model: Model
  let node: Node
  let history: History

  beforeEach(() => {
    const container = document.body.appendChild(document.createElement('div'))
    model = new Model()
    const options = { container, model, trigger: vi.fn() }
    graph = new Graph(options)
    history = new History({ stackSize: 2 })
    history.init(graph)
    node = graph.addNode({ shape: 'rect', data: { value: 0 } })
    history.clean()
  })

  afterEach(() => {
    history.dispose()
    graph.dispose()
    graph.container.remove()
  })

  it.each(['graph', 'model', 'cell'] as const)(
    'preserves later undo and redo after %s.batchUpdate throws',
    (entry) => {
      const targets: Record<string, Pick<Model, 'batchUpdate'>> = {
        graph,
        model,
        cell: node,
      }
      const target = targets[entry]
      const error = new Error('batch failed')
      expect(target.batchUpdate('update', () => 42)).toBe(42)
      expect(model.hasActiveBatch()).toBe(false)
      expect(history.getUndoSize()).toBe(0)

      expect(() =>
        target.batchUpdate('update', () => {
          throw error
        }),
      ).toThrow(error)
      expect.soft(model.hasActiveBatch()).toBe(false)

      node.setData({ value: 1 })
      expect.soft(history.getUndoSize()).toBe(1)
      history.undo()
      expect.soft(node.getData().value).toBe(0)
      expect.soft(history.getRedoSize()).toBe(1)
      history.redo()
      expect(node.getData().value).toBe(1)
      expect(history.getUndoSize()).toBe(1)
    },
  )

  it('keeps the outer batch open after a caught inner error', () => {
    graph.batchUpdate('layout', () => {
      expect(() =>
        node.batchUpdate('update', () => {
          throw new Error('inner')
        }),
      ).toThrow('inner')
      expect(model.hasActiveBatch('layout')).toBe(true)
      expect.soft(model.hasActiveBatch('update')).toBe(false)
      node.setData({ value: 1 })
      expect(history.getUndoSize()).toBe(0)
    })
    expect.soft(model.hasActiveBatch()).toBe(false)
    expect(history.getUndoSize()).toBe(1)
  })
})
