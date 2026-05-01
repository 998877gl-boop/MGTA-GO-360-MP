import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-seo-meta',
      transformIndexHtml(html) {
        const hreflang = [
          '<link rel="alternate" hreflang="es" href="/" />',
          '<link rel="alternate" hreflang="pt-BR" href="/" />',
          '<link rel="alternate" hreflang="en" href="/" />',
          '<link rel="alternate" hreflang="x-default" href="/" />'
        ].join('\n');
        
        const faqSchema = JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "¿Cómo reservo?", "acceptedAnswer": { "@type": "Answer", "text": "Usa ALMA o WhatsApp." } },
            { "@type": "Question", "name": "¿Monedas aceptadas?", "acceptedAnswer": { "@type": "Answer", "text": "USD, BRL y VES." } },
            { "@type": "Question", "name": "¿Es seguro?", "acceptedAnswer": { "@type": "Answer", "text": "Sí, proveedores GO Certified." } }
          ]
        });

        const openGraph = [
          '<meta property="og:title" content="Margarita GO 360" />',
          '<meta property="og:description" content="Vive la isla en un solo lugar." />',
          '<meta property="og:image" content="/images/og/og-image.svg" />',
          '<meta property="og:type" content="website" />',
          '<meta name="twitter:card" content="summary_large_image" />'
        ].join('\n');

        return html.replace('</head>', `${hreflang}\n<script type="application/ld+json">${faqSchema}</script>\n${openGraph}\n</head>`);
      }
    }
  ],
  build: {
    outDir: 'dist/public',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
          if (id.includes('/src/context/I18nContext.jsx') || id.includes('/src/locales/')) return 'i18n'
        },
      },
    },
  },
})
