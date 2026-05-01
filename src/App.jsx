import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { I18nProvider } from './context/I18nContext'
import MainLayout from './layouts/MainLayout'
import ErrorBoundary from './components/ErrorBoundary'

const Home = React.lazy(() => import('./pages/Home/Home'))
const Ride = React.lazy(() => import('./pages/Ride/Ride'))
const Stay = React.lazy(() => import('./pages/Stay/Stay'))
const Experience = React.lazy(() => import('./pages/Experience/Experience'))
const Adventure = React.lazy(() => import('./pages/Adventure/Adventure'))
const Blog = React.lazy(() => import('./pages/Blog/Blog'))
const Post = React.lazy(() => import('./pages/Blog/Post'))
const Terminos = React.lazy(() => import('./pages/Legal/Terminos'))
const Privacidad = React.lazy(() => import('./pages/Legal/Privacidad'))
const Cancelaciones = React.lazy(() => import('./pages/Legal/Cancelaciones'))
const NotFound = React.lazy(() => import('./pages/NotFound'))

function LoadingFallback() {
  return (
    <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'50vh', flexDirection:'column', gap:'1rem'}}>
      <div style={{width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid var(--secondary)', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      <span style={{color:'#888', fontSize:'0.9rem'}}>Cargando...</span>
    </div>
  )
}
export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <MainLayout>
          <ErrorBoundary>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/ride" element={<Ride />} />
                <Route path="/stay" element={<Stay />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/adventure" element={<Adventure />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<Post />} />
                <Route path="/terminos" element={<Terminos />} />
                <Route path="/privacidad" element={<Privacidad />} />
                <Route path="/cancelaciones" element={<Cancelaciones />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </MainLayout>
      </BrowserRouter>
    </I18nProvider>
  )
}
