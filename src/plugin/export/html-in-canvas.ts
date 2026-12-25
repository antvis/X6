import type { ExportToDataURLOptions } from './type'

type ExperimentalContext = CanvasRenderingContext2D & {
  drawElementImage?: (element: Element, x: number, y: number) => void
}
type ExperimentalCanvas = HTMLCanvasElement & { requestPaint?: () => void }

/** Capture canvas pixels synchronously alongside the SVG clone. */
export function snapshotCanvases(source: SVGSVGElement): HTMLImageElement[] {
  return Array.from(source.querySelectorAll('canvas')).map((original) => {
    const image = document.createElement('img')
    const style = window.getComputedStyle(original)
    for (let i = 0; i < style.length; i += 1) {
      const property = style[i]
      image.style.setProperty(
        property,
        style.getPropertyValue(property),
        style.getPropertyPriority(property),
      )
    }
    image.width = original.width
    image.height = original.height
    image.src = original.toDataURL('image/png')
    return image
  })
}

/** Experimental browser API: failures are handled by the caller's SVG path. */
export async function renderHtmlInCanvas(
  images: HTMLImageElement[],
  svg: SVGSVGElement,
  size: { width: number; height: number },
  options: ExportToDataURLOptions,
): Promise<string> {
  const canvas = document.createElement('canvas') as ExperimentalCanvas
  canvas.width = size.width
  canvas.height = size.height
  const context = canvas.getContext('2d') as ExperimentalContext | null
  if (
    !context ||
    typeof context.drawElementImage !== 'function' ||
    typeof canvas.requestPaint !== 'function'
  ) {
    throw new Error('HTML-in-Canvas is unavailable')
  }

  const drawElementImage = context.drawElementImage.bind(context)
  const requestPaint = canvas.requestPaint.bind(canvas)
  const copies = Array.from(svg.querySelectorAll('canvas'))
  if (images.length !== copies.length) throw new Error('Canvas count mismatch')

  let timer: ReturnType<typeof setTimeout> | undefined
  let paint: (() => void) | undefined
  let cancelled = false
  try {
    const work = async () => {
      await Promise.all(
        images.map(async (image, index) => {
          copies[index].replaceWith(image)
          await image.decode()
        }),
      )

      if (cancelled) throw new Error('HTML-in-Canvas cancelled')
      const wrapper = document.createElement('div')
      wrapper.setAttribute('drawable', '')
      wrapper.style.width = `${size.width}px`
      wrapper.style.height = `${size.height}px`
      wrapper.appendChild(svg)
      canvas.setAttribute('content', 'drawable')
      canvas.style.cssText =
        'position:fixed;left:0;top:0;pointer-events:none;z-index:-1'
      canvas.appendChild(wrapper)
      document.body.appendChild(canvas)
      await new Promise<void>((resolve, reject) => {
        paint = () => {
          try {
            context.fillStyle = options.backgroundColor || 'white'
            context.fillRect(0, 0, size.width, size.height)
            drawElementImage(wrapper, 0, 0)
            resolve()
          } catch (error) {
            reject(error)
          }
        }
        canvas.addEventListener('paint', paint, { once: true })
        requestPaint()
      })
      return canvas.toDataURL(options.type, options.quality)
    }
    return await Promise.race([
      work(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('HTML-in-Canvas timed out')),
          5000,
        )
      }),
    ])
  } finally {
    cancelled = true
    if (timer !== undefined) clearTimeout(timer)
    if (paint) canvas.removeEventListener('paint', paint)
    canvas.remove()
  }
}
