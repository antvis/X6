import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderHtmlInCanvas } from '../../src/plugin/export/html-in-canvas'

const options = { type: 'image/png' as const }
const size = { width: 100, height: 50 }
let descriptors: Record<string, PropertyDescriptor | undefined> = {}

function fixture(mode: 'success' | 'throw' | 'timeout') {
  const source = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const svg = source.cloneNode(true) as SVGSVGElement
  const draw = vi.fn(() => {
    if (mode === 'throw') throw new Error('draw failed')
  })
  const context = { drawElementImage: draw, fillRect: vi.fn(), fillStyle: '' }
  const canvas = document.createElement('canvas')
  const prototype = Object.getPrototypeOf(canvas)
  for (const key of [
    'requestPaint',
    'addEventListener',
    'removeEventListener',
    'appendChild',
    'setAttribute',
    'style',
    'remove',
  ]) {
    descriptors[key] = Object.getOwnPropertyDescriptor(prototype, key)
  }
  const getContext = vi.spyOn(prototype, 'getContext').mockReturnValue(context)
  const data = vi
    .spyOn(prototype, 'toDataURL')
    .mockReturnValue('data:image/png;base64,test')
  const events = new EventTarget()
  prototype.addEventListener = events.addEventListener.bind(events)
  prototype.removeEventListener = events.removeEventListener.bind(events)
  prototype.appendChild = vi.fn()
  prototype.setAttribute = vi.fn()
  prototype.style = {}
  prototype.remove = vi.fn()
  vi.spyOn(document.body, 'appendChild').mockImplementation((node) => node)
  const requestPaint = vi.fn(() => {
    if (mode !== 'timeout') events.dispatchEvent(new Event('paint'))
  })
  Object.defineProperty(prototype, 'requestPaint', {
    configurable: true,
    value: requestPaint,
  })
  return {
    source,
    svg,
    draw,
    getContext,
    data,
    requestPaint,
    prototype,
    events,
  }
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
  if (!Object.keys(descriptors).length) return
  const prototype = Object.getPrototypeOf(document.createElement('canvas'))
  for (const key of [
    'requestPaint',
    'addEventListener',
    'removeEventListener',
    'appendChild',
    'setAttribute',
    'style',
    'remove',
  ]) {
    const descriptor = descriptors[key]
    if (descriptor) Object.defineProperty(prototype, key, descriptor)
    else Reflect.deleteProperty(prototype, key)
  }
  descriptors = {}
})

describe('HTML-in-Canvas export', () => {
  it('rejects unsupported browsers without attaching a canvas', async () => {
    const source = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    await expect(
      renderHtmlInCanvas(
        [],
        source.cloneNode(true) as SVGSVGElement,
        size,
        options,
      ),
    ).rejects.toThrow('unavailable')
    expect(document.querySelector('canvas[content="drawable"]')).toBeNull()
  })

  it('draws and removes its temporary canvas', async () => {
    const f = fixture('success')
    await expect(renderHtmlInCanvas([], f.svg, size, options)).resolves.toBe(
      'data:image/png;base64,test',
    )
    expect(f.draw).toHaveBeenCalledOnce()
    expect(f.data).toHaveBeenCalledWith('image/png', undefined)
    expect(document.querySelector('canvas[content="drawable"]')).toBeNull()
  })

  it('cleans up if drawing throws', async () => {
    const f = fixture('throw')
    await expect(renderHtmlInCanvas([], f.svg, size, options)).rejects.toThrow(
      'draw failed',
    )
    expect(document.querySelector('canvas[content="drawable"]')).toBeNull()
  })

  it('times out and removes the paint listener and canvas', async () => {
    vi.useFakeTimers()
    const f = fixture('timeout')
    const result = renderHtmlInCanvas([], f.svg, size, options)
    const rejected = expect(result).rejects.toThrow('timed out')
    await vi.advanceTimersByTimeAsync(5000)
    await rejected
    expect(document.querySelector('canvas[content="drawable"]')).toBeNull()
    expect(f.draw).not.toHaveBeenCalled()
    expect(f.prototype.remove).toHaveBeenCalledOnce()
    f.events.dispatchEvent(new Event('paint'))
    expect(f.draw).not.toHaveBeenCalled()
  })
})
