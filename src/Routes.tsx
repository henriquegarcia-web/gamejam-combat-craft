import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { LandingPage, SignIn, SignUp, GameV1, LoadingPage } from '@/screens'
import { useAuth } from '@/contexts/AuthProvider'
import { Loader } from '@/components'

const AppRoutes = () => {
  const { isPlayerLogged, isAuthLoading } = useAuth()

  // Enquanto o estado de autenticação estiver sendo verificado, mostra um loader.
  if (isAuthLoading) {
    return <LoadingPage />
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* =============================================================== */}

        <Route path="/" element={<Navigate to="/sign-in" />} />
        <Route path="*" element={<Navigate to="/sign-in" />} />

        {/* =============================================================== */}

        <Route
          path="/sign-in"
          element={
            <PublicRoute isAuthenticated={isPlayerLogged}>
              <SignIn />
            </PublicRoute>
          }
        />
        <Route
          path="/sign-up"
          element={
            <PublicRoute isAuthenticated={isPlayerLogged}>
              <SignUp />
            </PublicRoute>
          }
        />

        <Route
          path="/playground"
          element={
            <PrivateRoute isAuthenticated={isPlayerLogged}>
              <GameV1 />
            </PrivateRoute>
          }
        />

        {/* =============================================================== */}
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes

// =========================================== ROUTES

interface RouteProps {
  isAuthenticated: boolean
  children: React.ReactNode
}

const PrivateRoute = ({ isAuthenticated, children }: RouteProps) => {
  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  return children
}

const PublicRoute = ({ isAuthenticated, children }: RouteProps) => {
  if (isAuthenticated) {
    return <Navigate to="/playground" />
  }

  return children
}
