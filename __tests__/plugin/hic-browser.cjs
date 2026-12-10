// Run with PLAYWRIGHT_MODULE pointing to playwright-core and a Vite server on 5187.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 })
    await page.goto('http://127.0.0.1:5187/__tests__/plugin/hic-browser.html')
    await page.waitForSelector('.card canvas')
    const screenshot = (await page.locator('#graph').screenshot()).toString('base64')
    const result = await page.evaluate(async (screenshot) => {
      const ctx = document.createElement('canvas').getContext('2d')
      if (typeof ctx.drawElementImage !== 'function') throw Error('HTML-in-Canvas unavailable')
      let calls = 0
      const original = CanvasRenderingContext2D.prototype.drawElementImage
      CanvasRenderingContext2D.prototype.drawElementImage = function (...args) { calls++; return original.apply(this, args) }
      const url = await Promise.race([window.graph.toPNGAsync({ htmlInCanvas: true, viewBox: { x: 0, y: 0, width: 600, height: 360 }, width: 600, height: 360 }), new Promise((_, reject) => setTimeout(() => reject(Error('export timed out')), 8000))])
      const image = new Image(); image.src = url; await image.decode()
      const canvas = document.createElement('canvas'); canvas.width = 600; canvas.height = 360
      const out = canvas.getContext('2d'); out.drawImage(image, 0, 0)
      const pixels = out.getImageData(0, 0, 600, 360).data
      let red = 0, green = 0
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i] > 180 && pixels[i+1] < 60 && pixels[i+2] < 60) red++
        if (pixels[i] < 60 && pixels[i+1] > 110 && pixels[i+1] < 190 && pixels[i+2] > 40 && pixels[i+2] < 110) green++
      }
      const reference = new Image(); reference.src = `data:image/png;base64,${screenshot}`; await reference.decode()
      out.clearRect(0, 0, 600, 360); out.drawImage(reference, 0, 0)
      const ref = out.getImageData(0, 0, 600, 360).data
      let referenceRed = 0, referenceGreen = 0
      for (let i = 0; i < ref.length; i += 4) {
        if (ref[i] > 180 && ref[i+1] < 60 && ref[i+2] < 60) referenceRed++
        if (ref[i] < 60 && ref[i+1] > 110 && ref[i+1] < 190 && ref[i+2] > 40 && ref[i+2] < 110) referenceGreen++
      }
      return { ua: navigator.userAgent, calls, red, green, referenceRed, referenceGreen, remaining: document.querySelectorAll('canvas[content="drawable"]').length }
    }, screenshot)
    console.log(result)
    assert.equal(result.calls, 1); assert.equal(result.red, result.referenceRed); assert.equal(result.green, result.referenceGreen); assert.equal(result.red, 1800); assert.equal(result.green, 7800); assert.equal(result.remaining, 0)
    console.log('PASS integrated HIC pixel check')
    const fallback = await page.evaluate(async () => {
      const opts = { viewBox: { x: 0, y: 0, width: 600, height: 360 }, width: 600, height: 360 }
      const baseline = await window.graph.toPNGAsync(opts)
      const proto = CanvasRenderingContext2D.prototype
      const original = proto.drawElementImage
      let calls = 0
      proto.drawElementImage = function () { calls++; throw Error('injected') }
      try {
        const actual = await window.graph.toPNGAsync({ ...opts, htmlInCanvas: true })
        return { same: actual === baseline, calls, remaining: document.querySelectorAll('canvas[content="drawable"]').length }
      } finally { proto.drawElementImage = original }
    })
    console.log('fallback', fallback)
    assert.deepEqual(fallback, { same: true, calls: 1, remaining: 0 })
    console.log('PASS integrated exception fallback')
    const unsupported = await page.evaluate(async () => {
      const opts = { viewBox: { x: 0, y: 0, width: 600, height: 360 }, width: 600, height: 360 }
      const baseline = await window.graph.toPNGAsync(opts)
      const proto = CanvasRenderingContext2D.prototype
      const descriptor = Object.getOwnPropertyDescriptor(proto, 'drawElementImage')
      const hasOwn = Object.hasOwn
      try {
        Object.hasOwn = undefined
        Object.defineProperty(proto, 'drawElementImage', { configurable: true, value: undefined })
        const actual = await window.graph.toPNGAsync({ ...opts, htmlInCanvas: true })
        return { same: actual === baseline, remaining: document.querySelectorAll('canvas[content="drawable"]').length }
      } finally {
        Object.hasOwn = hasOwn
        if (descriptor) Object.defineProperty(proto, 'drawElementImage', descriptor)
        else delete proto.drawElementImage
      }
    })
    console.log('unsupported APIs fallback', unsupported)
    assert.deepEqual(unsupported, { same: true, remaining: 0 })
    const hookCheck = await page.evaluate(async () => {
      const proto = CanvasRenderingContext2D.prototype, original = proto.drawElementImage
      let calls = 0, hooks = 0
      proto.drawElementImage = function (...args) { calls++; return original.apply(this, args) }
      try {
        await window.graph.toPNGAsync({ htmlInCanvas: true, beforeSerialize() { hooks++ } })
        return { calls, hooks }
      } finally { proto.drawElementImage = original }
    })
    console.log('custom hook fallback', hookCheck)
    assert.deepEqual(hookCheck, { calls: 0, hooks: 1 })
    const comparison = await page.evaluate(async () => {
      const opts = { copyStyles: false, viewBox: { x: 0, y: 0, width: 600, height: 360 }, width: 600, height: 360 }
      const source = document.querySelector('.card canvas')
      const imageData = source.toDataURL('image/png')
      const hic = await window.graph.toPNGAsync({ ...opts, htmlInCanvas: true })
      const replaceCanvas = (root) => {
        const target = root.querySelector('canvas'), image = document.createElement('img')
        image.width = source.width; image.height = source.height; image.src = imageData
        target.replaceWith(image)
      }
      const svg = await window.graph.toPNGAsync({ ...opts, beforeSerialize: replaceCanvas })
      const svgStyled = await window.graph.toPNGAsync({ ...opts, stylesheet: '.card { width:120px; height:80px; background:rgb(20,150,80) }', beforeSerialize: replaceCanvas })
      const svgCopied = await window.graph.toPNGAsync({ ...opts, copyStyles: true, beforeSerialize: replaceCanvas })
      async function stats(url) {
        const image = new Image(); image.src = url; await image.decode()
        const c = document.createElement('canvas'); c.width = 600; c.height = 360
        const ctx = c.getContext('2d'); ctx.drawImage(image, 0, 0)
        const data = ctx.getImageData(0, 0, 600, 360).data
        let red = 0, green = 0
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] > 180 && data[i+1] < 60 && data[i+2] < 60) red++
          if (data[i] < 60 && data[i+1] > 110 && data[i+1] < 190 && data[i+2] > 40 && data[i+2] < 110) green++
        }
        return { red, green }
      }
      return { hic: await stats(hic), svg: await stats(svg), svgStyled: await stats(svgStyled), svgCopied: await stats(svgCopied) }
    })
    console.log('copyStyles:false comparison', comparison)
    assert.equal(comparison.hic.red, 1800)
    assert.equal(comparison.svg.red, 1800)
    assert.equal(comparison.hic.green, 7800)
    assert.equal(comparison.svg.green, 0)
    assert.equal(comparison.svgCopied.green, 7800)
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
