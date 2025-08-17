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
import { SpawnType } from '@/components/game/Spawn'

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
    menuBackdrop: '/backgrounds/bg_home.png',
    menuEnabled: true
  },
  {
    menuId: 'map',
    menuName: 'Map',
    menuIcon: <GiTreasureMap />,
    menuComponent: () => <MapView />,
    menuBackdrop: '/backgrounds/bg_map.png',
    menuEnabled: true
  },
  {
    menuId: 'inventory',
    menuName: 'Inventory',
    menuIcon: <GiLockedChest />,
    menuComponent: () => <InventoryView />,
    menuBackdrop: '/backgrounds/bg_inventory.png',
    menuEnabled: true
  },
  {
    menuId: 'combat-zone',
    menuName: 'Combat Zone',
    menuIcon: <GiAxeSword />,
    menuComponent: () => <CombatView />,
    menuBackdrop: '/backgrounds/bg_combat.png',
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

export interface MapItemConfig {
  label: string
  spawnRate: number
  size: number
  asset: string
  drop: string
}

export const GAME_MAP_CONFIG: Record<SpawnType, MapItemConfig> = {
  // Árvores
  wood_01: {
    label: 'Árvore pequena',
    spawnRate: 25,
    size: 60,
    asset: '/assets/tiles/map_tile_tree_01.png',
    drop: '/assets/materials/tile_material_log.png'
  },
  wood_02: {
    label: 'Árvore grande',
    spawnRate: 20,
    size: 85,
    asset: '/assets/tiles/map_tile_tree_02.png',
    drop: '/assets/materials/tile_material_log.png'
  },

  // Rochas
  rock_01: {
    label: 'Rocha clara',
    spawnRate: 20,
    size: 60,
    asset: '/assets/tiles/map_tile_rock_01.png',
    drop: '/assets/materials/tile_material_rock.png'
  },
  rock_02: {
    label: 'Rocha escura',
    spawnRate: 15,
    size: 45,
    asset: '/assets/tiles/map_tile_rock_02.png',
    drop: '/assets/materials/tile_material_rock.png'
  },

  // Metais
  metal: {
    label: 'Minério de Ferro',
    spawnRate: 10,
    size: 55,
    asset: '/assets/tiles/map_tile_metal_rock.png',
    drop: '/assets/materials/tile_material_metal.png'
  },
  gold: {
    label: 'Minério de Ouro',
    spawnRate: 5,
    size: 55,
    asset: '/assets/tiles/map_tile_gold_rock.png',
    drop: '/assets/materials/tile_material_gold.png'
  },
  cristal: {
    label: 'Cristal Azul',
    spawnRate: 5,
    size: 55,
    asset: '/assets/tiles/map_tile_cristal_rock.png',
    drop: '/assets/materials/tile_material_cristal.png'
  }
}
