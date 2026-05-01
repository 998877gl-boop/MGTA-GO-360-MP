import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AlmaChat from '../components/AlmaChat'
import usePageTitle from '../hooks/usePageTitle'
import Breadcrumbs from '../components/Breadcrumbs'
import Analytics from '../components/Analytics'
import { CurrencyProvider } from '../context/CurrencyContext'

export default function MainLayout({ children }) {
  usePageTitle()
  return (
    <CurrencyProvider>
      <Analytics />
      <Navbar />
      <Breadcrumbs />
      <main style={{ padding: '2rem 1rem', minHeight: '80vh' }}>{children}</main>
      <Footer />
      <AlmaChat />
    </CurrencyProvider>
  )
}
