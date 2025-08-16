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
  playersService,
  PlayerLoginSchemaType,
  PlayerRegisterSchemaType,
  IPlayer
} from '@/utils'
import { Unsubscribe } from 'firebase/database'

interface IAuthContextData {
  playerProfile: IPlayer | null
  isPlayerLogged: boolean
  isAuthLoading: boolean
  login: (data: PlayerLoginSchemaType) => Promise<boolean>
  register: (data: PlayerRegisterSchemaType) => Promise<boolean>
  logout: () => void
}

const TOKEN_KEY = 'game_token'
const TOKEN_EXP_KEY = 'game_token_exp'
const USER_KEY = 'game_user_id'

export const AuthContext = createContext<IAuthContextData>(
  {} as IAuthContextData
)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [playerProfile, setPlayerProfile] = useState<IPlayer | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)
  const [unsubscribe, setUnsubscribe] = useState<Unsubscribe | null>(null)

  const isPlayerLogged = useMemo(() => !!playerProfile, [playerProfile])

  const cleanupListener = useCallback(() => {
    if (unsubscribe) unsubscribe()
    setUnsubscribe(null)
  }, [unsubscribe])

  const logout = useCallback(() => {
    cleanupListener()
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_EXP_KEY)
    localStorage.removeItem(USER_KEY)
    setPlayerProfile(null)
  }, [cleanupListener])

  // Inicialização: validar sessão e ativar listener do usuário
  useEffect(() => {
    const checkStoredSession = async () => {
      const token = localStorage.getItem(TOKEN_KEY)
      const exp = localStorage.getItem(TOKEN_EXP_KEY)
      const userId = localStorage.getItem(USER_KEY)

      if (token && exp && userId) {
        const now = Date.now()
        if (now < Number(exp)) {
          // Ativa listener do usuário
          const unsub = await playersService.getPlayerById(userId, (player) => {
            if (player) {
              setPlayerProfile(player)
            } else {
              logout()
            }
          })
          setUnsubscribe(() => unsub)
        } else {
          logout()
        }
      }
      setIsAuthLoading(false)
    }

    checkStoredSession()
    return cleanupListener
  }, [logout, cleanupListener])

  // Timeout da sessão
  useEffect(() => {
    if (!playerProfile) return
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
  }, [playerProfile, logout])

  const login = async (data: PlayerLoginSchemaType) => {
    setIsAuthLoading(true)
    try {
      if (isPlayerLogged) {
        toast.success('Seja bem-vindo.')
        return true
      }

      const user = await playersService.loginPlayer(data)
      if (!user) {
        toast.error('Usuário ou senha inválidos.')
        return false
      }

      const token = crypto.randomUUID()
      const exp = Date.now() + 4 * 60 * 60 * 1000 // 4 horas

      localStorage.setItem(TOKEN_KEY, token)
      localStorage.setItem(TOKEN_EXP_KEY, exp.toString())
      localStorage.setItem(USER_KEY, user.id) // ⚡ salva apenas ID

      // Ativa listener
      cleanupListener()
      const unsub = await playersService.getPlayerById(user.id, (player) => {
        if (player) setPlayerProfile(player)
        else logout()
      })
      setUnsubscribe(() => unsub)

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
      await playersService.registerPlayer(data)
      await login({ username: data.username, password: data.password })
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
    playerProfile,
    isPlayerLogged,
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
