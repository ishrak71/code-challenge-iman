/**
 * App
 *
 * Root application component. Registers all routes with lazy-loaded pages
 * and mounts the global API loading bar above the Suspense boundary.
 *
 * @props - none
 */

// packages
import { lazy, Suspense } from 'react'
import type { FC } from 'react'
import { Routes, Route } from 'react-router-dom'

// local
import MainLayout from '@/layouts/MainLayout'
import GlobalLoader from '@/components/GlobalLoader'
import PageLoader from '@/components/PageLoader'
import ProtectedRoute from '@/components/ProtectedRoute'

const LoginPage = lazy(() => import('@/pages/Login'))
const HomePage = lazy(() => import('@/pages/Home'))

const App: FC = () => {
  return (
    <>
      <GlobalLoader />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default App
