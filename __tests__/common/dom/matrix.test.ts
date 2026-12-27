import { describe, expect, it } from "vitest";
import { Dom } from '../../../src/common/dom'
import { Vector } from '../../../src/common/vector'

const pickMatrix = (m: SVGMatrix | DOMMatrix) => {
  return {
    a: m.a,
    b: m.b,
    c: m.c,
    d: m.d,
    e: m.e,
    f: m.f,
  }
}

describe('Dom', () => {
  describe('matrix', () => {
    const fixture = document.createElement('div')
    const svgContainer = Vector.create('svg').node
    fixture.appendChild(svgContainer)
    document.body.appendChild(fixture)

    afterAll(() => {
      fixture.parentNode?.removeChild(fixture)
    })

    describe('createSVGTransform', () => {
      it('should return SVG transform object', () => {
        const svgDocument = Dom.createSvgElement('svg') as SVGSVGElement
        const matrix = svgDocument.createSVGMatrix()
        expect(Dom.createSVGTransform(matrix)).toBeInstanceOf(SVGTransform)
        expect(
          Dom.createSVGTransform({
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: 0,
            f: 0,
          }),
        ).toBeInstanceOf(SVGTransform)
      })
    })

    describe('#parseTransformString', () => {
      it('should parse scale, rotate, translate', () => {
        const parsed = Dom.parseTransformString(
          'scale(3) rotate(6) translate(9) xxx(11)',
        )

        expect(parsed.scale).toEqual({ sx: 3, sy: 3 })
        expect(parsed.rotation).toEqual({
          angle: 6,
          cx: undefined,
          cy: undefined,
        })
        expect(parsed.translation).toEqual({ tx: 9, ty: 0 })
      })

      it('should parse padded SVG transforms and tab separators', () => {
        const value =
          'translate( 10\t20 ) rotate( 45.5, 1.5, 2.5 ) scale( 2.5, 3.5 )'
        const parsed = Dom.parseTransformString(value)
        expect(parsed.translation).toEqual({ tx: 10, ty: 20 })
        expect(parsed.rotation).toEqual({ angle: 45.5, cx: 1.5, cy: 2.5 })
        expect(parsed.scale).toEqual({ sx: 2.5, sy: 3.5 })
      })

      it('should convert a padded SVG translation into a matrix', () => {
        const matrix = Dom.transformStringToMatrix('translate( 10\t20 )')
        expect([matrix.e, matrix.f]).toEqual([10, 20])
      })

      it('should keep fractional translate and rotate values', () => {
        const parsed = Dom.parseTransformString(
          'translate(10.5, 20.25) rotate(45.5, 1.5, 2.5)',
        )

        expect(parsed.translation).toEqual({ tx: 10.5, ty: 20.25 })
        expect(parsed.rotation).toEqual({ angle: 45.5, cx: 1.5, cy: 2.5 })
      })

      it('should keep fractional translation of a matrix', () => {
        const parsed = Dom.parseTransformString('matrix(1,0,0,1,30.5,0.25)')

        expect(parsed.translation).toEqual({ tx: 30.5, ty: 0.25 })
      })

      it.each([
        ['matrix(0,0,0,2,4,5)', 0, 2, 0],
        ['matrix(3,0,0,0,4,5)', 3, 0, 0],
        ['matrix(0,3,0,0,4,5)', 3, 0, 90],
        ['matrix(0,0,0,0,4,5)', 0, 0, 0],
      ] as const)('preserves collapsed axes in %s', (value, sx, sy, angle) => {
        const parsed = Dom.parseTransformString(value)
        const matrix = Dom.transformStringToMatrix(value)
        expect(parsed.translation).toEqual({ tx: 4, ty: 5 })
        expect(parsed.scale).toEqual({ sx, sy })
        expect(parsed.rotation.angle).toBeCloseTo(angle)
        expect(Dom.matrixToRotation(matrix).angle).toBeCloseTo(angle)
        const rebuilt = Dom.transformStringToMatrix(parsed.raw)
        for (const key of ['a', 'b', 'c', 'd', 'e', 'f'] as const) {
          expect(rebuilt[key]).toBeCloseTo(matrix[key])
        }
      })

      it('applies the axis scales before rotating the coordinates', () => {
        const parsed = Dom.parseTransformString('matrix(0,3,-2,0,4,5)')
        const rebuilt = Dom.transformStringToMatrix(parsed.raw)
        expect(rebuilt.b).toBeCloseTo(3)
        expect(rebuilt.c).toBeCloseTo(-2)
      })

      it('should parse martix', () => {
        const parsed = Dom.parseTransformString('matrix(1,0,0,1,30,30)')

        expect(parsed.scale).toEqual({ sx: 1, sy: 1 })
        expect(parsed.rotation).toEqual({
          angle: 0,
          cx: undefined,
          cy: undefined,
        })
        expect(parsed.translation).toEqual({ tx: 30, ty: 30 })
      })
    })

    describe('#transformStringToMatrix', () => {
      let svgTestGroup: Vector

      beforeEach(() => {
        svgTestGroup = Vector.create('g')
        svgContainer.appendChild(svgTestGroup.node)
      })

      afterEach(() => {
        svgTestGroup.remove()
      })

      const arr = [
        'scale(2)',
        'scale(2,3)',
        'scale(2.5,3.1)',
        'translate(10, 10)',
        'translate(10,10)',
        'translate(10.2,11.6)',
        'rotate(10)',
        'rotate(10,100,100)',
        'skewX(40)',
        'skewY(60)',
        'scale(2,2) matrix(1 0 0 1 10 10)',
        'matrix(1 0 0 1 10 10) scale(2,2)',
        'rotate(10,100,100) matrix(1 0 0 1 10 10) scale(2,2) translate(10,20)',
      ]

      arr.forEach((transformString) => {
        it(`should convert "${transformString}" to matrix`, () => {
          svgTestGroup.attr('transform', transformString)
          expect(
            pickMatrix(Dom.transformStringToMatrix(transformString)),
          ).toEqual(
            pickMatrix(
              (svgTestGroup.node as SVGGraphicsElement).getCTM() as any,
            ),
          )
        })
      })
    })

    describe('#matrixToTransformString', () => {
      it('should return correct transformation string', () => {
        expect(Dom.matrixToTransformString()).toEqual('matrix(1,0,0,1,0,0)')
        expect(Dom.matrixToTransformString({ a: 2, d: 2 })).toEqual(
          'matrix(2,0,0,2,0,0)',
        )

        expect(
          Dom.matrixToTransformString({ a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 }),
        ).toEqual('matrix(1,2,3,4,5,6)')

        expect(
          Dom.matrixToTransformString(
            Dom.createSVGMatrix({ a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 }),
          ),
        ).toEqual('matrix(1,2,3,4,5,6)')
        expect(
          Dom.matrixToTransformString({ a: 0, b: 1, c: 1, d: 0, e: 0, f: 0 }),
        ).toEqual('matrix(0,1,1,0,0,0)')
      })
    })

    describe('#matrixTo[Transformation]', () => {
      function roundObject(obj: any) {
        // eslint-disable-next-line
        for (const i in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, i)) {
            obj[i] = Math.round(obj[i])
          }
        }
        return obj
      }

      it('should convert matrix to rotation metadata', () => {
        let angle
        angle = Dom.matrixToRotation(Dom.createSVGMatrix().rotate(45))
        expect(roundObject(angle)).toEqual({ angle: 45 })

        angle = Dom.matrixToRotation(
          Dom.createSVGMatrix().translate(50, 50).rotate(15),
        )
        expect(roundObject(angle)).toEqual({ angle: 15 })

        angle = Dom.matrixToRotation(
          Dom.createSVGMatrix().translate(50, 50).rotate(60).scale(2),
        )
        expect(roundObject(angle)).toEqual({ angle: 60 })

        angle = Dom.matrixToRotation(
          Dom.createSVGMatrix().rotate(60).rotate(60),
        )
        expect(roundObject(angle)).toEqual({ angle: 120 })
      })

      it('should convert matrix to translation medata', () => {
        let translate
        translate = Dom.matrixToTranslation(
          Dom.createSVGMatrix().translate(10, 20),
        )
        expect(roundObject(translate)).toEqual({ tx: 10, ty: 20 })

        translate = Dom.matrixToTranslation(
          Dom.createSVGMatrix().translate(10, 20).rotate(10, 20).scale(2),
        )
        expect(roundObject(translate)).toEqual({ tx: 10, ty: 20 })

        translate = Dom.matrixToTranslation(
          Dom.createSVGMatrix().translate(10, 20).translate(30, 40),
        )
        expect(roundObject(translate)).toEqual({ tx: 40, ty: 60 })
      })

      it('should convert matrix to scaling metadata', () => {
        let scale
        scale = Dom.matrixToScale(Dom.createSVGMatrix().scale(2))
        expect(roundObject(scale)).toEqual({ sx: 2, sy: 2 })

        scale = Dom.matrixToScale(
          Dom.createSVGMatrix().translate(15, 15).scale(2, 3).rotate(10, 20),
        )
        expect(roundObject(scale)).toEqual({ sx: 2, sy: 3 })

        scale = Dom.matrixToScale(Dom.createSVGMatrix().scale(2, 2).scale(3, 3))
        expect(roundObject(scale)).toEqual({ sx: 6, sy: 6 })
      })
    })
  })
})
