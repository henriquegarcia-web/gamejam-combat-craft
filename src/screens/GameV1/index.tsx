import * as S from './styles'

import { GameHeader, GameNavigator, GameSettings } from '@/components'
import { useNavigation } from '@/contexts/NavigationProvider'

interface IGameV1Screen {}

const GameV1Screen = ({}: IGameV1Screen) => {
  const { activeMenu } = useNavigation()

  return (
    <S.GameV1Screen>
      <S.GameV1Backdrop>
        <img src={activeMenu.menuBackdrop} alt="" />
      </S.GameV1Backdrop>
      <S.GameV1Wrapper>
        <S.GameV1Header>
          <GameHeader />
        </S.GameV1Header>
        <S.GameV1Content>{activeMenu.menuComponent()}</S.GameV1Content>
        <S.GameV1Footer>
          <GameNavigator />
        </S.GameV1Footer>
      </S.GameV1Wrapper>

      <GameSettings />
    </S.GameV1Screen>
  )
}

export default GameV1Screen
