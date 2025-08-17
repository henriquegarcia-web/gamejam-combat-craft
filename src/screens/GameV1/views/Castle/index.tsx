import * as S from './styles'
import { GiVisoredHelm, GiGoblinHead } from 'react-icons/gi'

import { GAME_V1_MENUS_DATA } from '@/utils/constants/game'
import { useNavigation } from '@/contexts/NavigationProvider'

interface ICastleView {}

const CastleView = ({}: ICastleView) => {
  const { handleActiveMenu } = useNavigation()

  const handleNPCRedirect = () => {
    handleActiveMenu(GAME_V1_MENUS_DATA[3])
  }

  return (
    <S.CastleView>
      <S.NpcKnight onClick={handleNPCRedirect}>
        <img className="hover" src="/assets/npcs/npc_knight.png" alt="" />
        <NpcInfo icon={<GiVisoredHelm />} name="Knight" />
      </S.NpcKnight>
      <S.NpcGoblin onClick={handleNPCRedirect}>
        <img className="hover" src="/assets/npcs/npc_goblin.png" alt="" />
        <NpcInfo icon={<GiGoblinHead />} name="Goblin" />
      </S.NpcGoblin>
    </S.CastleView>
  )
}

export default CastleView

// ================================== NPC INFO

interface INpcInfo {
  icon: React.ReactNode
  name: string
}

const NpcInfo = ({ icon, name }: INpcInfo) => {
  return (
    <S.NpcInfo
      className="mapInfo"
      $url="/assets/panel_brown_dark_corners_a.png"
    >
      <S.NpcInfoIcon>{icon}</S.NpcInfoIcon>
      <S.NpcInfoDetails>
        <b>{name}</b>
        <p>Available missions</p>
      </S.NpcInfoDetails>
    </S.NpcInfo>
  )
}
