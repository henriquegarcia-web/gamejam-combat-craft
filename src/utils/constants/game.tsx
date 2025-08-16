import {
  GiTreasureMap,
  GiTowerFlag,
  GiAxeSword,
  GiLockedChest,
  GiCowled,
  GiBackup
} from 'react-icons/gi'

export interface IMenu {
  menuId: string
  menuName: string
  menuIcon: React.ReactNode
  menuComponent: React.ReactNode
  menuBackdrop: string
  menuEnabled: boolean
}

export const GAME_V1_MENUS_DATA: IMenu[] = [
  {
    menuId: 'castle',
    menuName: 'Castle',
    menuIcon: <GiTowerFlag />,
    menuComponent: '',
    menuBackdrop: '/backgrounds/bg_game_home.png',
    menuEnabled: true
  },
  {
    menuId: 'map',
    menuName: 'Map',
    menuIcon: <GiTreasureMap />,
    menuComponent: '',
    menuBackdrop: '/backgrounds/bg_resources_map.png',
    menuEnabled: true
  },
  {
    menuId: 'inventory',
    menuName: 'Inventory',
    menuIcon: <GiLockedChest />,
    menuComponent: '',
    menuBackdrop: '/backgrounds/bg_invetory.png',
    menuEnabled: true
  },
  {
    menuId: 'combat-zone',
    menuName: 'Combat Zone',
    menuIcon: <GiAxeSword />,
    menuComponent: '',
    menuBackdrop: '/backgrounds/bg_settings.png',
    menuEnabled: true
  },
  {
    menuId: 'community',
    menuName: 'Community',
    menuIcon: <GiBackup />,
    menuComponent: '',
    menuBackdrop: '/backgrounds/bg_community.png',
    menuEnabled: true
  },
  {
    menuId: 'store',
    menuName: 'Store',
    menuIcon: <GiCowled />,
    menuComponent: '',
    menuBackdrop: '/backgrounds/bg_store.png',
    menuEnabled: true
  }
]
