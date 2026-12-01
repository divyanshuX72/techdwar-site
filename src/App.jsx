import { Suspense } from 'react'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { HelmetProvider } from 'react-helmet-async'
import { Analytics } from '@vercel/analytics/react'
import { LenisProvider } from '@/animations/lenis'
import { ThemeProvider } from '@/contexts/ThemeContext'
import Navbar from '@/components/layout/Navbar/Navbar'
import Footer from '@/components/layout/Footer/Footer'
import ErrorBoundary from '@/components/layout/ErrorBoundary'
import PageLoader from '@/components/layout/PageLoader'
import ScrollRestoration from '@/components/layout/ScrollRestoration'
import SkipLink from '@/components/layout/SkipLink'
import { routes } from '@/routes'

/**
 * App — Root application shell.
 *
 * Architecture:
 * ThemeProvider → LenisProvider → HelmetProvider → Router
 *   → SkipLink (a11y)
 *   → Navbar (fixed)
 *   → ScrollRestoration
 *   → ErrorBoundary
 *   → AnimatePresence (page transitions)
 *     → Suspense (lazy loading)
 *       → Routes
 *   → Footer
 */
export default function App() {
  return (
    <ThemeProvider>
      <LenisProvider>
        <HelmetProvider>
          <BrowserRouter>
            <SkipLink />
            <ScrollRestoration />

            <div className="flex flex-col min-h-screen">
              <Navbar />

              <div className="flex-1" id="main-content" tabIndex={-1}>
                <ErrorBoundary>
                  <AnimatePresence mode="wait">
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                        {routes.map(({ path, component: Component, redirectTo }) => (
                          <Route
                            key={path}
                            path={path}
                            element={redirectTo ? <Navigate to={redirectTo} replace /> : <Component />}
                          />
                        ))}
                      </Routes>
                    </Suspense>
                  </AnimatePresence>
                </ErrorBoundary>
              </div>

              <Footer />
            </div>
            <Analytics />
          </BrowserRouter>
        </HelmetProvider>
      </LenisProvider>
    </ThemeProvider>
  )
}

