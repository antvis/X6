import { afterEach, describe, expect, it } from 'vitest'
import { CssLoader } from '../../../src/common'
import { Config } from '../../../src/config'

const styleCount = (text: string) =>
  Array.from(document.head.querySelectorAll('style')).filter(
    (s) => s.textContent === text,
  ).length

describe('CssLoader', () => {
  afterEach(() => {
    Config.autoInsertCSS = true
  })

  it('should insert the style once and remove it on the last clean', () => {
    CssLoader.ensure('spec-a', '.spec-a{}')
    CssLoader.ensure('spec-a', '.spec-a{}')
    expect(styleCount('.spec-a{}')).toBe(1)
    CssLoader.clean('spec-a')
    expect(styleCount('.spec-a{}')).toBe(1)
    CssLoader.clean('spec-a')
    expect(styleCount('.spec-a{}')).toBe(0)
  })

  it('should not insert a style when autoInsertCSS is false', () => {
    Config.autoInsertCSS = false
    CssLoader.ensure('spec-b', '.spec-b{}')
    expect(styleCount('.spec-b{}')).toBe(0)
    CssLoader.clean('spec-b')
  })
})
