import { useMemo } from 'react'

import * as S from './styles'
import {
  GiHearts,
  GiSprint,
  GiClover,
  GiWideArrowDunk,
  GiShield,
  GiHelp
} from 'react-icons/gi'

import { IPlayerAttributes } from '@/utils'

interface IPlayerStats {
  type: keyof IPlayerAttributes
  value: number
}

const PlayerStats = ({ type, value }: IPlayerStats) => {
  const renderIcon = useMemo(() => {
    switch (type) {
      case 'health':
        return <GiHearts />
      case 'agility':
        return <GiSprint />
      case 'luck':
        return <GiClover />
      case 'attack':
        return <GiWideArrowDunk />
      case 'defense':
        return <GiShield />

      default:
        return <GiHelp />
    }
  }, [])

  return (
    <S.PlayerStats $url="/assets/panel_grey_dark.png">
      <S.PlayerStatIcon>{renderIcon}</S.PlayerStatIcon>
      <S.PlayerStatLabel>{type.toString()}</S.PlayerStatLabel>
      <S.PlayerStatValue>{value}</S.PlayerStatValue>
    </S.PlayerStats>
  )
}

export default PlayerStats
