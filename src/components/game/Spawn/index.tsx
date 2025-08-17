import { useEffect, useState } from 'react'

import * as S from './styles'

import { GAME_MAP_CONFIG } from '@/utils/constants/game'

export type SpawnType =
  | 'wood_01'
  | 'wood_02'
  | 'rock_01'
  | 'rock_02'
  | 'metal'
  | 'gold'
  | 'cristal'

export interface ISpawn {
  type: SpawnType
  top: number
  left: number
  size: number
  onClick?: () => void
  disabled?: boolean // Adicionada a propriedade disabled
}

const Spawn = ({ type, top, left, size, onClick, disabled }: ISpawn) => {
  const [hp, setHp] = useState(100)
  const [isDestroyed, setIsDestroyed] = useState(false)
  const [isCollected, setIsCollected] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  const { asset, drop } = GAME_MAP_CONFIG[type]

  const handleClick = () => {
    if (isCollected || disabled) return // Checa se está desabilitado

    if (!isDestroyed) {
      setIsShaking(true)
      setHp((prev) => Math.max(prev - 25, 0))
    } else {
      setIsCollected(true)
      if (onClick) {
        onClick() // Chama a função de onClick recebida
      }
    }
  }

  useEffect(() => {
    if (!isShaking) return
    const t = setTimeout(() => setIsShaking(false), 200)
    return () => clearTimeout(t)
  }, [isShaking])

  useEffect(() => {
    if (hp === 0 && !isDestroyed) setIsDestroyed(true)
  }, [hp, isDestroyed])

  // Lógica de `isCollected` agora é controlada pelo MapView
  useEffect(() => {
    if (!isDestroyed || isCollected) return
    const t = setTimeout(() => setIsCollected(true), 10000)
    return () => clearTimeout(t)
  }, [isDestroyed, isCollected])

  if (isCollected) return null

  return (
    <S.SpawnWrapper
      role="button"
      aria-label={type}
      onClick={handleClick}
      className={isDestroyed ? 'drop' : undefined}
      style={{
        top: `${top}px`,
        left: `${left}px`,
        width: `${size}px`,
        height: `${size}px`,
        cursor: disabled ? 'not-allowed' : 'pointer', // Atualiza o cursor
        opacity: disabled ? 0.5 : 1 // Adiciona opacidade quando desabilitado
      }}
    >
      <S.ShakeLayer className={isShaking ? 'shake' : undefined}>
        {hp < 100 && !isDestroyed && (
          <S.HealthBar>
            <S.HealthFill style={{ width: `${hp}%` }} />
          </S.HealthBar>
        )}
        <S.SpawnImage src={isDestroyed ? drop : asset} alt={type} />
      </S.ShakeLayer>
    </S.SpawnWrapper>
  )
}

export default Spawn
