import {
  GiTreasureMap,
  GiTowerFlag,
  GiAxeSword,
  GiLockedChest,
  GiCowled,
  GiBackup
} from 'react-icons/gi'

import {
  CastleView,
  CombatView,
  CommunityView,
  InventoryView,
  MapView,
  StoreView
} from '@/screens'

export interface IMenu {
  menuId: string
  menuName: string
  menuIcon: React.ReactNode
  menuComponent: () => React.ReactNode
  menuBackdrop: string
  menuEnabled: boolean
}

export const GAME_V1_MENUS_DATA: IMenu[] = [
  {
    menuId: 'castle',
    menuName: 'Castle',
    menuIcon: <GiTowerFlag />,
    menuComponent: () => <CastleView />,
    menuBackdrop: '/backgrounds/bg_game_home.png',
    menuEnabled: true
  },
  {
    menuId: 'map',
    menuName: 'Map',
    menuIcon: <GiTreasureMap />,
    menuComponent: () => <MapView />,
    menuBackdrop: '/backgrounds/bg_resources_map.png',
    menuEnabled: true
  },
  {
    menuId: 'inventory',
    menuName: 'Inventory',
    menuIcon: <GiLockedChest />,
    menuComponent: () => <InventoryView />,
    menuBackdrop: '/backgrounds/bg_invetory.png',
    menuEnabled: true
  },
  {
    menuId: 'combat-zone',
    menuName: 'Combat Zone',
    menuIcon: <GiAxeSword />,
    menuComponent: () => <CombatView />,
    menuBackdrop: '/backgrounds/bg_settings.png',
    menuEnabled: true
  },
  {
    menuId: 'community',
    menuName: 'Community',
    menuIcon: <GiBackup />,
    menuComponent: () => <CommunityView />,
    menuBackdrop: '/backgrounds/bg_community.png',
    menuEnabled: true
  },
  {
    menuId: 'store',
    menuName: 'Store',
    menuIcon: <GiCowled />,
    menuComponent: () => <StoreView />,
    menuBackdrop: '/backgrounds/bg_store.png',
    menuEnabled: true
  }
]
