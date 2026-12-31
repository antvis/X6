import { describe, expect, it } from 'vitest'
import { Path, Polyline, Rectangle } from '../../../src/geometry'
import type {
  AttrOptions,
  ComplexAttrs,
  SetDefinition,
  SimpleAttrs,
} from '../../../src/registry/attr'
import {
  refD,
  refDKeepOffset,
  refDResetOffset,
  refDx,
  refDy,
  refHeight,
  refPoints,
  refPointsKeepOffset,
  refPointsResetOffset,
  refRCircumscribed,
  refRInscribed,
  refWidth,
  refX,
  refY,
} from '../../../src/registry/attr/ref'

describe('Ref attribute', () => {
  const refBBox = new Rectangle(100, 100, 200, 150)

  describe('refX/refY', () => {
    it('should handle percentage values', () => {
      const resultX = refX.position!('50%', { refBBox })
      const resultY = refY.position!('50%', { refBBox })
      expect(resultX.x).toBe(200)
      expect(resultY.y).toBe(175)
    })

    it('should handle absolute values', () => {
      const resultX = refX.position!('20', { refBBox })
      const resultY = refY.position!('30', { refBBox })
      expect(resultX.x).toBe(120)
      expect(resultY.y).toBe(130)
    })
  })

  describe('refDx/refDy', () => {
    it('should calculate from corner', () => {
      const resultX = refDx.position!('-10', { refBBox })
      const resultY = refDy.position!('-15', { refBBox })
      expect(resultX.x).toBe(290)
      expect(resultY.y).toBe(235)
    })
  })

  describe('refWidth/refHeight', () => {
    it('should handle percentage values', () => {
      const resultW = refWidth.set!('50%', { refBBox })
      const resultH = refHeight.set!('50%', { refBBox })
      expect(resultW.width).toBe(100)
      expect(resultH.height).toBe(75)
    })

    it('should handle absolute offsets', () => {
      const resultW = refWidth.set!('-20', { refBBox })
      const resultH = refHeight.set!('-30', { refBBox })
      expect(resultW.width).toBe(180)
      expect(resultH.height).toBe(120)
    })
  })

  describe('relative paths and points', () => {
    const path = 'M 10 -15 L 30 -15 L 30 5 Z'
    const points = '10,-15 30,-15 30,5'

    function getBounds(
      definition: SetDefinition,
      value: string,
      elem: Element,
      refBBox: Rectangle,
      attrs: ComplexAttrs = {},
    ) {
      const result = definition.set(value, {
        elem,
        refBBox,
        attrs,
      } as AttrOptions) as SimpleAttrs
      const shape = result.d
        ? Path.parse(result.d as string)
        : new Polyline(result.points as string)
      return shape.bbox().toJSON()
    }

    it.each([
      ['refD', refD, 'path', path],
      ['refDResetOffset', refDResetOffset, 'path', path],
      ['refPoints', refPoints, 'polygon', points],
      ['refPointsResetOffset', refPointsResetOffset, 'polygon', points],
    ])('%s aligns to the reference origin', (_, definition, tag, value) => {
      const elem = document.createElementNS(
        'http://www.w3.org/2000/svg',
        tag as string,
      )
      const bbox = new Rectangle(100, -25, 40, 60)
      expect(
        getBounds(definition as SetDefinition, value as string, elem, bbox),
      ).toEqual({
        x: 100,
        y: -25,
        width: 40,
        height: 60,
      })
    })

    it.each([
      ['refDKeepOffset', refDKeepOffset, 'path', path],
      ['refPointsKeepOffset', refPointsKeepOffset, 'polygon', points],
    ])(
      '%s preserves the original offset relative to the reference',
      (_, definition, tag, value) => {
        const elem = document.createElementNS(
          'http://www.w3.org/2000/svg',
          tag as string,
        )
        const bbox = new Rectangle(-100, 25, 40, 60)
        expect(
          getBounds(definition as SetDefinition, value as string, elem, bbox),
        ).toEqual({
          x: -90,
          y: 10,
          width: 40,
          height: 60,
        })
      },
    )

    it('uses the current reference box without accumulating offsets', () => {
      const elem = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'path',
      )
      const first = new Rectangle(20, 30, 40, 60)
      const next = new Rectangle(-80, -40, 80, 20)
      const definition = refD as SetDefinition
      expect(getBounds(definition, path, elem, first)).toEqual(first.toJSON())
      expect(getBounds(definition, path, elem, next)).toEqual(next.toJSON())
      expect(getBounds(definition, path, elem, first)).toEqual(first.toJSON())
    })

    it('does not duplicate the origin when both axes are explicitly positioned', () => {
      const elem = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'path',
      )
      const bbox = new Rectangle(70, 40, 40, 60)
      expect(
        getBounds(refD as SetDefinition, path, elem, bbox, {
          refX: '25%',
          refY: 0,
        }),
      ).toEqual({ x: 0, y: 0, width: 40, height: 60 })
      expect(
        getBounds(refDKeepOffset as SetDefinition, path, elem, bbox, {
          refDx: -5,
          refDy: -10,
        }),
      ).toEqual({ x: 10, y: -15, width: 40, height: 60 })
    })

    it('applies the origin only on the axis without explicit positioning', () => {
      const elem = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'polygon',
      )
      const bbox = new Rectangle(-70, 40, 40, 60)
      expect(
        getBounds(refPoints as SetDefinition, points, elem, bbox, {
          'ref-x': 0,
        }),
      ).toEqual({ x: 0, y: 40, width: 40, height: 60 })
      expect(
        getBounds(refPointsKeepOffset as SetDefinition, points, elem, bbox, {
          refY2: -5,
        }),
      ).toEqual({ x: -60, y: -15, width: 40, height: 60 })
    })

    it('aligns a path with zero height without changing its size', () => {
      const elem = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'path',
      )
      const bbox = new Rectangle(-20, 35, 40, 60)
      expect(
        getBounds(refD as SetDefinition, 'M 10 -15 L 30 -15', elem, bbox),
      ).toEqual({
        x: -20,
        y: 35,
        width: 40,
        height: 0,
      })
    })

    it('retains existing behavior at the zero origin', () => {
      const elem = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'polygon',
      )
      const bbox = new Rectangle(0, 0, 40, 60)
      expect(getBounds(refPoints as SetDefinition, points, elem, bbox)).toEqual(
        bbox.toJSON(),
      )
      expect(
        getBounds(refPointsKeepOffset as SetDefinition, points, elem, bbox),
      ).toEqual({
        x: 10,
        y: -15,
        width: 40,
        height: 60,
      })
    })
  })

  describe('refRInscribed', () => {
    it('should use width when bbox is wider', () => {
      const wideBBox = new Rectangle(0, 0, 200, 100)
      const result = refRInscribed.set!('50%', { refBBox: wideBBox })
      expect(result.r).toBe(50)
    })

    it('should use height when bbox is taller', () => {
      const tallBBox = new Rectangle(0, 0, 100, 200)
      const result = refRInscribed.set!('50%', { refBBox: tallBBox })
      expect(result.r).toBe(50)
    })
  })

  describe('refRCircumscribed', () => {
    it('should calculate diagonal percentage', () => {
      const result = refRCircumscribed.set!('50%', { refBBox })
      const diagonal = Math.sqrt(200 * 200 + 150 * 150)
      expect(result.r).toBeCloseTo(diagonal * 0.5)
    })
  })
})
