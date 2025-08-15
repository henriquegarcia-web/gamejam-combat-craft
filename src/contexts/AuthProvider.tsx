'use client'

import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect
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
  login: (data: PlayerLoginSchemaType) => Promise<boolean>
  register: (data: PlayerRegisterSchemaType) => Promise<boolean>
  logout: () => void
}

const TOKEN_KEY = 'game_token'
const TOKEN_EXP_KEY = 'game_token_exp'

export const AuthContext = createContext<IAuthContextData>(
  {} as IAuthContextData
)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [userProfile, setUserProfile] = useState<any>(null)

  const isUserLogged = useMemo(() => !!userProfile, [userProfile])

  // Checa token salvo no localStorage ao iniciar
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    const exp = localStorage.getItem(TOKEN_EXP_KEY)
    if (token && exp) {
      const now = Date.now()
      if (now < Number(exp)) {
        const storedUser = localStorage.getItem('game_user')
        if (storedUser) {
          setUserProfile(JSON.parse(storedUser))
        }
      } else {
        logout()
      }
    }
  }, [])

  // Logout automático quando expirar
  useEffect(() => {
    if (!userProfile) return
    const exp = localStorage.getItem(TOKEN_EXP_KEY)
    if (!exp) return
    const timeout = Number(exp) - Date.now()
    const timer = setTimeout(() => {
      toast.info('Sessão expirada.')
      logout()
    }, timeout)
    return () => clearTimeout(timer)
  }, [userProfile])

  const login = async (data: PlayerLoginSchemaType) => {
    const user = await usersService.loginUser(data)
    if (!user) {
      toast.error('Usuário ou senha inválidos.')
      return false
    }

    const token = crypto.randomUUID()
    const exp = Date.now() + 4 * 60 * 60 * 1000 // 4 horas

    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(TOKEN_EXP_KEY, exp.toString())
    localStorage.setItem('game_user', JSON.stringify(user))

    setUserProfile(user)
    toast.success('Login realizado com sucesso! Seja bem-vindo.')
    return true
  }

  const register = async (data: PlayerRegisterSchemaType) => {
    try {
      const newUser = await usersService.registerUser(data)
      await usersService.loginUser({
        username: data.username,
        password: data.password
      })
      toast.success('Conta criada com sucesso! Seja bem-vindo.')
      return true
    } catch (err: any) {
      toast.error(`Erro ao registrar: ${err.message}`)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_EXP_KEY)
    localStorage.removeItem('game_user')
    setUserProfile(null)
  }

  const value: IAuthContextData = {
    userProfile,
    isUserLogged,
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
