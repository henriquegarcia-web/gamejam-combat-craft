import { useMemo } from 'react'

import * as S from './styles'
import { GiCrownCoin, GiCutDiamond, GiHelp } from 'react-icons/gi'

interface IPlayerCash {
  type: 'gold' | 'diamond'
  value: number
}

const PlayerCash = ({ type, value }: IPlayerCash) => {
  const renderIcon = useMemo(() => {
    switch (type) {
      case 'gold':
        return <GiCrownCoin />
      case 'diamond':
        return <GiCutDiamond />

      default:
        return <GiHelp />
    }
  }, [type])

  return (
    <S.PlayerCash>
      <S.CashIcon>{renderIcon}</S.CashIcon>
      <S.CashValue $url="/assets/panel_brown_dark_corners_b.png">
        {value}
      </S.CashValue>
    </S.PlayerCash>
  )
}

export default PlayerCash
