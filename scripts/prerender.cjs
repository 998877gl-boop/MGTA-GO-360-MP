const puppeteer = require('puppeteer-core')
const fs = require('fs')
const path = require('path')
const { spawn } = require('child_process')

const BLOG_POSTS = require(path.join(__dirname, '..', 'src', 'data', 'blog-posts.json'))
const ROUTES = [
  '/',
  '/ride',
  '/stay',
  '/experience',
  '/adventure',
  '/blog',
  ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
  '/terminos',
  '/privacidad',
  '/cancelaciones',
]
const PORT = 4173
const BASE_URL = `http://localhost:${PORT}`

async function waitForHttpOk(url, timeoutMs) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { redirect: 'manual' })
      if (res.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error(`PREVIEW_SERVER_TIMEOUT: ${url}`)
}

async function prerender() {
  console.log('🚀 Iniciando prerenderizado...')

  const rootDir = path.join(__dirname, '..')
  const preview = spawn(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['preview', '--host', '--port', String(PORT), '--strictPort'], {
    cwd: rootDir,
    stdio: 'ignore',
    env: { ...process.env, CI: 'true' },
  })

  try {
    await waitForHttpOk(BASE_URL + '/', 15_000)

    const version = await fetch('http://127.0.0.1:9222/json/version').then((r) => r.json())
    const browser = await puppeteer.connect({ browserWSEndpoint: version.webSocketDebuggerUrl, defaultViewport: { width: 1280, height: 800 } })

    let failed = false

    for (const route of ROUTES) {
      const page = await browser.newPage()
      const url = BASE_URL + route
      try {
        await page.goto(url, { waitUntil: 'networkidle0', timeout: 30_000 })
        await page.waitForFunction(() => {
          const root = document.querySelector('#root')
          return root && root.textContent && root.textContent.trim().length > 0
        }, { timeout: 10_000 })

        const html = await page.content()

        const outDir = path.join(rootDir, 'dist', 'public')
        const rel = route === '/' ? '' : route.replace(/^\//, '')
        const outputPath = path.join(outDir, rel, 'index.html')
        const dir = path.dirname(outputPath)
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(outputPath, html, 'utf-8')
        console.log(`✅ Generado: ${path.relative(rootDir, outputPath)}`)
      } catch (err) {
        failed = true
        console.error(`❌ Error en ${route}:`, err && err.message ? err.message : String(err))
      } finally {
        await page.close()
      }
    }

    await browser.disconnect()

    if (failed) process.exitCode = 1
    else console.log('🎉 Prerenderizado completado')
  } finally {
    preview.kill('SIGTERM')
  }
}

prerender().catch((e) => {
  console.error(e && e.stack ? e.stack : e)
  process.exit(1)
})
