const fs = require('fs'); const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'dist/public/index.html'), 'utf-8');
const checks = [
  'Margarita GO 360',
  'hreflang',
  'application/ld+json',
  'Isla de Margarita',
  'id="root"',
  'main.jsx'
];
let pass = 0;
checks.forEach(c => { if(html.includes(c)) pass++; else console.log(`❌ Falta en index.html: ${c}`); });
if(pass !== checks.length) { console.log('❌ Validación fallida'); process.exit(1); }

const ridePath = path.join(__dirname, 'dist/public/ride/index.html');
if(!fs.existsSync(ridePath)) { console.log('❌ Falta dist/public/ride/index.html'); process.exit(1); }
const rideHtml = fs.readFileSync(ridePath, 'utf-8');
if(!rideHtml.includes('GO RIDE')) { console.log('❌ Contenido prerenderizado no verificado en /ride'); process.exit(1); }

console.log(`✅ MVP validado: ${pass}/6 checks. App lista para refactor en Replit.`);
console.log('✅ Contenido prerenderizado verificado');
process.exit(0);
