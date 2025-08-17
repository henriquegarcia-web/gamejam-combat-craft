import { useMemo } from 'react'

import * as S from './styles'
import { GiSevenPointedStar, GiTrophy, GiHelp } from 'react-icons/gi'

interface IPlayerPoints {
  type: 'experience' | 'trophies'
  value: number
}

const PlayerPoints = ({ type, value }: IPlayerPoints) => {
  const renderIcon = useMemo(() => {
    switch (type) {
      case 'experience':
        return <GiSevenPointedStar />
      case 'trophies':
        return <GiTrophy />

      default:
        return <GiHelp />
    }
  }, [])

  return (
    <S.PlayerPoints>
      <S.PointsIcon>{renderIcon}</S.PointsIcon>
      <S.PointsValue $url="/assets/panel_brown_dark_corners_b.png">
        {value}
      </S.PointsValue>
    </S.PlayerPoints>
  )
}

export default PlayerPoints
