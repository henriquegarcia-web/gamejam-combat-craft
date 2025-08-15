'use client'

import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  useCallback
} from 'react'

import { toast } from 'react-toastify'

import {
  usersService,
  PlayerLoginSchemaType,
  PlayerRegisterSchemaType
} from '@/utils'

interface IAuthContextData {
  userProfile: any
  isUserLogged: boolean
  isAuthLoading: boolean
  login: (data: PlayerLoginSchemaType) => Promise<boolean>
  register: (data: PlayerRegisterSchemaType) => Promise<boolean>
  logout: () => void
}

const TOKEN_KEY = 'game_token'
const TOKEN_EXP_KEY = 'game_token_exp'
const USER_KEY = 'game_user'

export const AuthContext = createContext<IAuthContextData>(
  {} as IAuthContextData
)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [userProfile, setUserProfile] = useState<any>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)

  const isUserLogged = useMemo(() => !!userProfile, [userProfile])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_EXP_KEY)
    localStorage.removeItem(USER_KEY)
    setUserProfile(null)
  }, [])

  useEffect(() => {
    const checkStoredToken = () => {
      const token = localStorage.getItem(TOKEN_KEY)
      const exp = localStorage.getItem(TOKEN_EXP_KEY)
      const storedUser = localStorage.getItem(USER_KEY)

      if (token && exp && storedUser) {
        const now = Date.now()
        if (now < Number(exp)) {
          try {
            setUserProfile(JSON.parse(storedUser))
          } catch (error) {
            console.error('Failed to parse user data from localStorage', error)
            logout()
          }
        } else {
          logout()
        }
      }
      setIsAuthLoading(false)
    }
    checkStoredToken()
  }, [logout])

  useEffect(() => {
    if (!userProfile) return

    const exp = localStorage.getItem(TOKEN_EXP_KEY)
    if (!exp) return

    const timeout = Number(exp) - Date.now()

    if (timeout <= 0) {
      toast.info('Sessão expirada.')
      logout()
      return
    }

    const timer = setTimeout(() => {
      toast.info('Sessão expirada.')
      logout()
    }, timeout)

    return () => clearTimeout(timer)
  }, [userProfile, logout])

  const login = async (data: PlayerLoginSchemaType) => {
    setIsAuthLoading(true)
    try {
      if (isUserLogged) {
        toast.success('Seja bem-vindo.')
        return true
      }

      const user = await usersService.loginUser(data)
      if (!user) {
        toast.error('Usuário ou senha inválidos.')
        return false
      }

      const token = crypto.randomUUID()
      const exp = Date.now() + 4 * 60 * 60 * 1000 // 4 horas

      localStorage.setItem(TOKEN_KEY, token)
      localStorage.setItem(TOKEN_EXP_KEY, exp.toString())
      localStorage.setItem(USER_KEY, JSON.stringify(user))

      setUserProfile(user)
      toast.success('Login realizado com sucesso! Seja bem-vindo.')
      return true
    } catch (err: any) {
      toast.error(`Erro ao fazer login: ${err.message}`)
      return false
    } finally {
      setIsAuthLoading(false)
    }
  }

  const register = async (data: PlayerRegisterSchemaType) => {
    setIsAuthLoading(true)
    try {
      await usersService.registerUser(data)
      await login({
        username: data.username,
        password: data.password
      })
      toast.success('Conta criada com sucesso! Seja bem-vindo.')
      return true
    } catch (err: any) {
      toast.error(`Erro ao registrar: ${err.message}`)
      return false
    } finally {
      setIsAuthLoading(false)
    }
  }

  const value: IAuthContextData = {
    userProfile,
    isUserLogged,
    isAuthLoading,
    login,
    register,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }
  return context
}
