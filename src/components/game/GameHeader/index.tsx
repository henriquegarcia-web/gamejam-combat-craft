import { useMemo } from 'react'

import * as S from './styles'
import { GiSwordSpade } from 'react-icons/gi'

import { PlayerCash, PlayerPoints } from '@/components'
import { useAuth } from '@/contexts/AuthProvider'
import { useNavigation } from '@/contexts/NavigationProvider'

interface IGameHeader {}

const GameHeader = ({}: IGameHeader) => {
  const { playerProfile } = useAuth()
  const { activeMenu } = useNavigation()

  const playerInfos = useMemo(() => {
    const profile = playerProfile?.profile
    const resources = playerProfile?.resources

    if (!profile || !resources) return null

    return {
      avatar: profile.avatar,
      nickname: profile.nickname,
      experience: resources.experience,
      trophies: resources.trophies,
      gold: resources.gold,
      diamond: resources.diamond
    }
  }, [playerProfile])

  if (!playerInfos) return <>Carregando recursos...</>

  return (
    <S.GameHeader url="/assets/panel_brown_dark_corners_b.png">
      <S.PlayerDatails>
        <S.PlayerPicture url="/assets/panel_border_grey_detail.png">
          <img src={playerInfos.avatar} alt="" />
        </S.PlayerPicture>
        <S.PlayerInfos>
          <S.PlayerName url="/assets/panel_grey_bolts_dark.png">
            Hrysk_
          </S.PlayerName>
          <S.PlayerPointsWrapper>
            <PlayerPoints type="experience" value={playerInfos.experience} />
            <PlayerPoints type="trophies" value={playerInfos.trophies} />
          </S.PlayerPointsWrapper>
        </S.PlayerInfos>
      </S.PlayerDatails>
      <S.GameHeaderAddons>
        <S.GameLogoPlank url="/assets/hexagon_grey.png">
          Combat <GiSwordSpade /> <b>Craft</b>
        </S.GameLogoPlank>
        <S.GameActiveMenuName url="/assets/panel_brown_dark_corners_b.png">
          {activeMenu.menuName}
        </S.GameActiveMenuName>
      </S.GameHeaderAddons>
      <S.PlayerBalance>
        <PlayerCash type="gold" value={playerInfos.gold} />
        <PlayerCash type="diamond" value={playerInfos.diamond} />
      </S.PlayerBalance>
    </S.GameHeader>
  )
}

export default GameHeader
