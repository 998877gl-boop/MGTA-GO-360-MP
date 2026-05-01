const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const ROUTES = ['/', '/ride', '/stay', '/experience', '/adventure', '/blog', '/terminos', '/privacidad', '/cancelaciones']
const CHECKS = {
  title: (html) => /Margarita GO 360|GO RIDE|GO STAY|GO EXPERIENCE|GO ADVENTURE|Blog|Términos|Privacidad|Cancelaciones/.test(html),
  metaDesc: (html) => html.includes('name="description"'),
  ogTags: (html) => html.includes('property="og:title"') && html.includes('property="og:image"'),
  whatsappCTA: (html) => html.includes('wa.me/584123573230'),
  i18nSwitch: (html) => (html.includes('ES') && html.includes('PT') && html.includes('EN')),
  sitemap: () => fs.existsSync('dist/public/sitemap.xml'),
  robots: () => fs.existsSync('dist/public/robots.txt'),
}

console.log('🔍 Iniciando QA automático de rutas...\n')

ROUTES.forEach((route) => {
  const filePath = route === '/' ? 'dist/public/index.html' : `dist/public${route}/index.html`

  if (!fs.existsSync(filePath)) {
    console.log(`❌ ${route}: Archivo HTML no generado`)
    return
  }

  const html = fs.readFileSync(filePath, 'utf-8')
  let pass = 0
  let total = 0

  Object.entries(CHECKS).forEach(([key, check]) => {
    total++
    try {
      const ok = check.length === 0 ? check() : check(html)
      if (ok) pass++
    } catch (e) {
      execSync('true')
      path.basename(key)
    }
  })

  console.log(`${pass === total ? '✅' : '️'} ${route}: ${pass}/${total} checks`)
})

console.log('\n📋 Checklist manual recomendado:')
console.log('1. Abrir pnpm dev y navegar entre categorías')
console.log('2. Verificar que el switch ES/PT/EN persiste al cambiar de ruta')
console.log('3. Confirmar que los botones WhatsApp abren enlace válido')
console.log('4. Revisar consola (F12) en busca de errores no capturados')
console.log('5. Validar responsive en 375px, 768px y 1440px')

