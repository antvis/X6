import { ObjectExt } from '../../common'
import type { EdgeView } from '../../view/edge'
import type { AttrDefinition } from './index'

export const stroke: AttrDefinition = {
  qualify: ObjectExt.isPlainObject,
  set(stroke: any, { view }) {
    const cell = view.cell
    const options = { ...stroke }

    if (cell.isEdge() && options.type === 'linearGradient') {
      options.id = `gradient-${options.type}-${cell.id}`
      const { attrs } = options
      if (attrs?.gradientUnits !== 'objectBoundingBox') {
        const { sourcePoint, targetPoint } = view as EdgeView
        options.attrs = {
          ...attrs,
          x1: attrs?.x1 ?? sourcePoint.x,
          y1: attrs?.y1 ?? sourcePoint.y,
          x2: attrs?.x2 ?? targetPoint.x,
          y2: attrs?.y2 ?? targetPoint.y,
          gradientUnits: 'userSpaceOnUse',
        }
      }

      view.graph.defs.remove(options.id)
    }

    return `url(#${view.graph.defineGradient(options)})`
  },
}
