import React from 'react'
import ReactDOM from 'react-dom/client'

import { Bounce, ToastContainer } from 'react-toastify'

import App from './App.tsx'
import GlobalStyle from './utils/styles/globals.ts'

import { AuthProvider } from '@/contexts/AuthProvider.tsx'
import { NavigationProvider } from '@/contexts/NavigationProvider.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <NavigationProvider>
        <GlobalStyle />
        <App />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </NavigationProvider>
    </AuthProvider>
  </React.StrictMode>
)
