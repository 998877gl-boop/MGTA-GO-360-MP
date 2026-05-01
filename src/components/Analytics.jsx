import { useEffect } from 'react'

export default function Analytics() {
  useEffect(() => {
    const gaId = import.meta.env.VITE_GA4_ID
    if (!gaId) return

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    function gtag() {
      dataLayer.push(arguments)
    }
    gtag('js', new Date())
    gtag('config', gaId, {
      page_path: window.location.pathname,
      send_page_view: true,
    })
  }, [])

  return null
}
