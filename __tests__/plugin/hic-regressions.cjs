// PLAYWRIGHT_MODULE points to playwright-core; run against Vite on port 5187.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
  const failures = []
  try {
    const page = await browser.newPage()
    await page.goto('http://127.0.0.1:5187/__tests__/plugin/hic-browser.html')
    await page.waitForSelector('.card canvas')
    const snapshot = await page.evaluate(async () => {
      const source = document.querySelector('.card canvas')
      const ctx = source.getContext('2d')
      ctx.fillStyle = 'red'; ctx.fillRect(0, 0, source.width, source.height)
      let events = 0
      const mutate = () => { events++; ctx.fillStyle = 'blue'; ctx.fillRect(0, 0, source.width, source.height) }
      window.graph.on('after:export', mutate)
      try {
        const url = await window.graph.toPNGAsync({ htmlInCanvas: true, viewBox: { x: 0, y: 0, width: 600, height: 360 }, width: 600, height: 360 })
        const img = new Image(); img.src = url; await img.decode()
        const c = document.createElement('canvas'); c.width = 600; c.height = 360
        const out = c.getContext('2d'); out.drawImage(img, 0, 0)
        const pixels = out.getImageData(0, 0, 600, 360).data
        let red = 0, blue = 0
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i] > 200 && pixels[i+1] < 50 && pixels[i+2] < 50) red++
          if (pixels[i] < 50 && pixels[i+1] < 50 && pixels[i+2] > 200) blue++
        }
        return { events, red, blue }
      } finally { window.graph.off('after:export', mutate) }
    })
    console.log('snapshot:', snapshot)
    try { assert.deepEqual(snapshot, { events: 1, red: 1800, blue: 0 }) } catch (e) { failures.push(e) }
    const exceptions = await page.evaluate(async () => {
      const errors = []
      const proto = CanvasRenderingContext2D.prototype
      const draw = proto.drawElementImage
      let draws = 0
      proto.drawElementImage = function (...args) { draws++; return draw.apply(this, args) }
      const listener = e => { errors.push(e.reason && e.reason.message); e.preventDefault() }
      window.addEventListener('unhandledrejection', listener)
      let calls = 0
      window.graph.toPNG(() => { calls++; throw new Error('callback sentinel') }, { htmlInCanvas: true })
      await new Promise(resolve => setTimeout(resolve, 1000))
      window.removeEventListener('unhandledrejection', listener)
      proto.drawElementImage = draw
      return { calls, draws, errors }
    })
    console.log('callback:', exceptions)
    try { assert.deepEqual(exceptions, { calls: 1, draws: 1, errors: [] }) } catch (e) { failures.push(e) }
    if (failures.length) throw new AggregateError(failures, 'HIC regressions')
    console.log('PASS snapshot and callback regressions')
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
