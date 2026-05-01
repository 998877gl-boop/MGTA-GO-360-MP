const chromeLauncher = require('chrome-launcher')
const fs = require('fs')

const URL = 'http://localhost:4173'
const OUTPUT_DIR = 'lighthouse-reports'
const EXISTING_CHROME_PORT = 9222

async function loadLighthouse() {
  const mod = await import('lighthouse')
  return mod.default || mod
}

async function runAudit() {
  const lighthouse = await loadLighthouse()
  let chrome = null
  let port = null
  try {
    console.log('🚀 Lanzando Chrome para Lighthouse...')
    chrome = await chromeLauncher.launch({ chromeFlags: ['--headless', '--no-sandbox'] })
    port = chrome.port
  } catch {
    console.log(`ℹ️ Usando Chrome existente en puerto ${EXISTING_CHROME_PORT}...`)
    port = EXISTING_CHROME_PORT
  }

  const options = {
    logLevel: 'error',
    output: 'html',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    port,
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 375, height: 667, deviceScaleFactor: 2 },
  }

  console.log(`🔍 Auditando: ${URL}`)
  const runnerResult = await lighthouse(URL, options)

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR)
  const reportPath = `${OUTPUT_DIR}/report.html`
  fs.writeFileSync(reportPath, runnerResult.report)
  fs.writeFileSync(`${OUTPUT_DIR}/report.json`, JSON.stringify(runnerResult.lhr, null, 2))

  const categories = runnerResult.lhr.categories
  console.log('\n📊 Resultados:')
  console.log(`⚡ Performance: ${categories.performance.score * 100}/100`)
  console.log(`♿ Accessibility: ${categories.accessibility.score * 100}/100`)
  console.log(`✅ Best Practices: ${categories['best-practices'].score * 100}/100`)
  console.log(`🔍 SEO: ${categories.seo.score * 100}/100`)

  const summarize = (categoryId) => {
    const auditRefs = categories[categoryId].auditRefs || []
    const failed = auditRefs
      .map((r) => runnerResult.lhr.audits[r.id])
      .filter((a) => a && a.score !== null && a.score < 1)
      .slice(0, 12)
      .map((a) => a.id)
    if (failed.length) console.log(`${categoryId} fails: ${failed.join(', ')}`)
  }
  summarize('accessibility')
  summarize('seo')

  if (chrome) await chrome.kill()

  const minScore = 90
  const allPass = Object.values(categories).every((c) => c.score * 100 >= minScore)

  if (allPass) {
    console.log(`\n🎉 Todos los scores >= ${minScore}. ¡Listo para producción!`)
    console.log(`📄 Reporte: ${reportPath}`)
  } else {
    console.log(`\n⚠️ Algunos scores < ${minScore}. Revisa el reporte.`)
  }
}

runAudit().catch((err) => {
  console.error('❌ Error en auditoría:', err.message)
  process.exit(1)
})
