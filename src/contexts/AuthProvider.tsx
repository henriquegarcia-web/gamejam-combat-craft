'use client'

import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  useCallback,
  useRef // 👈 1. Importar useRef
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
  // 👇 2. Trocar useState por useRef para o listener
  const unsubscribeRef = useRef<Unsubscribe | null>(null)

  const isPlayerLogged = useMemo(() => !!playerProfile, [playerProfile])

  // 👇 3. Atualizar cleanupListener para usar a ref. Agora ele é estável.
  const cleanupListener = useCallback(() => {
    if (unsubscribeRef.current) {
      unsubscribeRef.current()
      unsubscribeRef.current = null
    }
  }, [])

  // 👇 4. A dependência de logout (cleanupListener) agora é estável, então logout também se torna estável.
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
        const unsub = await playersService.getPlayerById(userId, (player) => {
          if (player) {
            setPlayerProfile(player)
          } else {
            logout()
          }
        })
        // 👇 5. Atribuir a função de unsubscribe à ref diretamente
        unsubscribeRef.current = unsub
      } else {
        logout()
      }
      setIsAuthLoading(false)
    }

    checkStoredSession()

    // 👇 6. A função de limpeza agora usa a cleanupListener estável
    return cleanupListener

    // 👇 7. O useEffect agora tem dependências estáveis e será executado apenas uma vez.
  }, [logout, cleanupListener])

  // Timeout da sessão (sem alterações, mas já se beneficia do logout estável)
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
      localStorage.setItem(USER_KEY, user.id)

      cleanupListener()
      const unsub = await playersService.getPlayerById(user.id, (player) => {
        if (player) setPlayerProfile(player)
        else logout()
      })
      // 👇 8. Usar a ref também na função de login
      unsubscribeRef.current = unsub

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
