import * as S from './styles'

import { GAME_V1_MENUS_DATA, IMenu } from '@/utils/constants/game'
import { useNavigation } from '@/contexts/NavigationProvider'

interface IGameNavigator {}

const GameNavigator = ({}: IGameNavigator) => {
  const { activeMenu, handleActiveMenu } = useNavigation()

  return (
    <S.GameNavigator $url="/assets/panel_brown_dark_corners_b.png">
      {GAME_V1_MENUS_DATA.map((menu: IMenu) => {
        const isActive = activeMenu.menuId === menu.menuId

        return (
          <S.GameNavigatorItem
            key={menu.menuId}
            $active={isActive}
            onClick={() => handleActiveMenu(menu)}
          >
            {menu.menuIcon}
          </S.GameNavigatorItem>
        )
      })}
    </S.GameNavigator>
  )
}

export default GameNavigator
