import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { LandingPage, SignIn, SignUp, GameV1 } from '@/screens'
import { useAuth } from '@/contexts/AuthProvider'
import { Loader } from '@/components'

const AppRoutes = () => {
  const { isPlayerLogged, isAuthLoading } = useAuth()

  // Enquanto o estado de autenticação estiver sendo verificado, mostra um loader.
  if (isAuthLoading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: '#241a0e'
        }}
      >
        <Loader />
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* =============================================================== */}

        <Route path="/" element={<LandingPage />} />
        <Route path="*" element={<Navigate to="/" />} />

        {/* =============================================================== */}

        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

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

// const PublicRoute = ({ isAuthenticated, children }: RouteProps) => {
//   if (isAuthenticated) {
//     return <Navigate to="/" />
//   }

//   return children
// }
