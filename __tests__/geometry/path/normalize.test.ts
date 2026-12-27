import { describe, expect, it } from "vitest";
import { Path, normalizePathData } from '../../../src/geometry/path'

describe('Path', () => {
  describe('#normalizePathData', () => {
    const paths = [
      ['M 10 10 H 20', 'M 10 10 L 20 10'],
      ['M 10 10 V 20', 'M 10 10 L 10 20'],
      [
        'M 10 20 C 10 10 25 10 25 20 S 40 30 40 20',
        'M 10 20 C 10 10 25 10 25 20 C 25 30 40 30 40 20',
      ],
      ['M 20 20 Q 40 0 60 20', 'M 20 20 C 33.33 6.67 46.67 6.67 60 20'],
      [
        'M 20 20 Q 40 0 60 20 T 100 20',
        'M 20 20 C 33.33 6.67 46.67 6.67 60 20 C 73.33 33.33 86.67 33.33 100 20',
      ],
      ['M 30 15 A 15 15 0 0 0 15 30', 'M 30 15 C 21.72 15 15 21.72 15 30'],
      ['m 10 10', 'M 10 10'],
      ['M 10 10 m 10 10', 'M 10 10 M 20 20'],
      ['M 10 10 l 10 10', 'M 10 10 L 20 20'],
      ['M 10 10 c 0 10 10 10 10 0', 'M 10 10 C 10 20 20 20 20 10'],
      ['M 10 10 z', 'M 10 10 Z'],
      ['M 10 10 20 20', 'M 10 10 L 20 20'],
      ['M 10 10 L 20 20 30 30', 'M 10 10 L 20 20 L 30 30'],
      [
        'M 10 10 C 10 20 20 20 20 10 20 0 30 0 30 10',
        'M 10 10 C 10 20 20 20 20 10 C 20 0 30 0 30 10',
      ],

      // edge cases
      ['L 10 10', 'M 0 0 L 10 10'],
      ['C 10 20 20 20 20 10', 'M 0 0 C 10 20 20 20 20 10'],
      ['Z', 'M 0 0 Z'],
      ['M 2 3 L 6 8 Z H 10', 'M 2 3 L 6 8 Z L 10 3'],
      ['M 0 0 M 2 3 L 6 8 z v 10', 'M 0 0 M 2 3 L 6 8 Z L 2 13'],
      ['M 2 3 L 6 8 Z S 4 5 6 7', 'M 2 3 L 6 8 Z C 2 3 4 5 6 7'],
      ['M 10 10 Z L 20 20', 'M 10 10 Z L 20 20'],
      ['M 10 10 Z C 10 20 20 20 20 10', 'M 10 10 Z C 10 20 20 20 20 10'],
      ['M 10 10 Z Z', 'M 10 10 Z Z'],
      ['', 'M 0 0'], // empty string
      ['X', 'M 0 0'], // invalid command
      ['M', 'M 0 0'], // no arguments for a command that needs them
      ['M 10', 'M 0 0'], // too few arguments
      ['M 10 10 20', 'M 10 10'], // too many arguments
      ['X M 10 10', 'M 10 10'], // mixing invalid and valid commands

      // invalid commands interspersed with valid commands
      ['X M 10 10 X L 20 20', 'M 10 10 L 20 20'],
      ['A 0 3 0 0 1 10 15', 'M 0 0 L 10 15'], // 0 x radius
      ['A 3 0 0 0 1 10 15', 'M 0 0 L 10 15'], // 0 y radius
      ['A 0 0 0 0 1 10 15', 'M 0 0 L 10 15'], // 0 x and y radii

      // Make sure this does not throw an error because of
      // recursion in a2c() exceeding the maximum stack size
      ['M 0 0 A 1 1 0 1 0 -1 -1'],
      ['M 14.4 29.52 a .72 .72 0 1 0 -.72 -.72 A .72 .72 0 0 0 14.4 29.52Z'],
    ]

    it('should normalize path data', () => {
      paths.forEach((path) => {
        if (path[1]) {
          expect(normalizePathData(path[0])).toEqual(path[1])
        } else {
          normalizePathData(path[0])
        }
      })
    })

    it('should keep every curve of an arc larger than 120 degrees', () => {
      // a half circle from (0, 0) to (20, 0) is split into two curves
      expect(normalizePathData('M 0 0 A 10 10 0 0 1 20 0')).toEqual(
        'M 0 0 C 0 -7.7 8.33 -12.51 15 -8.66 C 18.09 -6.87 20 -3.57 20 0',
      )
      expect(normalizePathData('M 0 0 A 10 10 0 0 1 20 0 L 30 0')).toEqual(
        'M 0 0 C 0 -7.7 8.33 -12.51 15 -8.66 C 18.09 -6.87 20 -3.57 20 0 L 30 0',
      )
    })

    it('should not produce NaN for a half circle whose radius is scaled up', () => {
      // The radius 5 is too small for endpoints 93 apart, so it is scaled up to
      // 46.5. (y - cy) / ry then rounds to just past -1 and 1 at the two ends,
      // where Math.asin returns NaN.
      const normalized = normalizePathData('M 0 0 A 5 5 0 0 1 0 93')
      expect(normalized).not.toContain('NaN')
      expect(normalized.startsWith('M 0 0 C')).toBe(true)
      expect(normalized.endsWith(' 0 93')).toBe(true)
    })

    it('should parsed by Path', () => {
      const path1 = 'M 10 10'
      const normalizedPath1 = normalizePathData(path1)
      const reconstructedPath1 = Path.parse(path1).serialize()
      expect(normalizedPath1).toEqual(reconstructedPath1)

      const path2 = 'M 100 100 C 100 100 0 150 100 200 Z'
      const normalizedPath2 = normalizePathData(path2)
      const reconstructedPath2 = Path.parse(path2).serialize()
      expect(normalizedPath2).toEqual(reconstructedPath2)

      const path3 =
        'M285.8,83V52.7h8.3v31c0,3.2-1,5.8-3,7.7c-2,1.9-4.4,2.8-7.2,2.8c-2.9,0-5.6-1.2-8.1-3.5l3.8-6.1c1.1,1.3,2.3,1.9,3.7,1.9c0.7,0,1.3-0.3,1.8-0.9C285.5,85,285.8,84.2,285.8,83z'
      const normalizedPath3 = normalizePathData(path3)
      const reconstructedPath3 = Path.parse(path3).serialize()
      expect(normalizedPath3).toEqual(reconstructedPath3)
    })

    it('should parse arcs whose flags have no separators', () => {
      const pairs: [string, string][] = [
        // the exact case from the issue
        ['M0 0 a5 5 0 015 5', 'M0 0 a5 5 0 0 1 5 5'],
        // flags 1 and 0, then a two-digit number
        ['M0 0a5 5 0 1010 0', 'M0 0a5 5 0 1 0 10 0'],
        // flags followed by a negative number
        ['M0 0a1 1 0 01-1 1', 'M0 0a1 1 0 0 1 -1 1'],
        // flags followed by decimals with no leading zero
        ['M0 0a1 1 0 01.5.5', 'M0 0a1 1 0 0 1 .5 .5'],
        // absolute A, not just relative a
        ['M0 0A5 5 0 0110 10', 'M0 0A5 5 0 0 1 10 10'],
        // two arcs in a row, command letter written once
        ['M0 0a5 5 0 015 5 5 5 0 015 5', 'M0 0a5 5 0 0 1 5 5 5 5 0 0 1 5 5'],
        // only the second flag is glued to the next number
        ['M0 0a5 5 0 0 15 5', 'M0 0a5 5 0 0 1 5 5'],
        // another command right after the arc
        ['M0 0a5 5 0 015 5L10 10', 'M0 0a5 5 0 0 1 5 5L10 10'],
      ]

      pairs.forEach(([compact, spaced]) => {
        // the spaced form must really produce an arc, or the comparison proves nothing
        expect(normalizePathData(spaced)).not.toBe('M 0 0')
        expect(normalizePathData(compact)).toEqual(normalizePathData(spaced))
      })
    })

    it('should keep the known result for the compact arc from the issue', () => {
      expect(normalizePathData('M0 0 a5 5 0 015 5')).toEqual(
        'M 0 0 C 2.76 0 5 2.24 5 5',
      )
    })

    it('should not throw on an invalid arc flag', () => {
      expect(() => normalizePathData('M0 0a5 5 0 25 5 5')).not.toThrow()
    })
  })
})
