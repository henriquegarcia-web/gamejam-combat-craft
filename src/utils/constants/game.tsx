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
import { AnyItem, Tier, ArtifactKind, Rarity } from '@/utils'
import { GiCrossedSwords, GiBreastplate, GiRing } from 'react-icons/gi'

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

export const GAME_RESOURCES: AnyItem[] = [
  {
    id: 'stone-1',
    nome: 'Stone',
    tier: Tier.T1,
    createdAt: Date.now(),
    attrs: {
      qualidade: 72,
      resistencia: 8,
      energiaMagica: 1,
      densidade: 'Alto',
      temperamento: 25
    },
    display: {
      assetUrl: '/assets/materials/tile_material_rock.png'
    }
  },
  {
    id: 'log-1',
    nome: 'Tree Log',
    tier: Tier.T1,
    createdAt: Date.now(),
    attrs: {
      qualidade: 60,
      resistencia: 2,
      energiaMagica: 0,
      densidade: 'Baixo',
      temperamento: 20
    },
    display: {
      assetUrl: '/assets/materials/tile_material_log.png'
    }
  },
  {
    id: 'iron-1',
    nome: 'Iron Ore',
    tier: Tier.T1,
    createdAt: Date.now(),
    attrs: {
      qualidade: 55,
      resistencia: 3,
      energiaMagica: 0,
      densidade: 'Médio',
      temperamento: 15
    },
    display: {
      assetUrl: '/assets/materials/tile_material_metal.png'
    }
  },
  {
    id: 'gold-1',
    nome: 'Gold Ore',
    tier: Tier.T1,
    createdAt: Date.now(),
    attrs: {
      qualidade: 65,
      resistencia: 1,
      energiaMagica: 0,
      densidade: 'Baixo',
      temperamento: 30
    },
    display: {
      assetUrl: '/assets/materials/tile_material_gold.png'
    }
  },
  {
    id: 'crystal-1',
    nome: 'Crystal Ore',
    tier: Tier.T1,
    createdAt: Date.now(),
    attrs: {
      qualidade: 80,
      resistencia: 2,
      energiaMagica: 9,
      densidade: 'Médio',
      temperamento: 45
    },
    display: {
      assetUrl: '/assets/materials/tile_material_cristal.png'
    }
  },
  // Item de exemplo T3 para demonstração
  {
    id: 'iron-sword-1',
    nome: 'Iron Sword',
    tier: Tier.T3,
    raridade: Rarity.Common,
    kind: ArtifactKind.Weapon,
    createdAt: Date.now(),
    attrs: {
      estabilidade: 50,
      durabilidade: 100,
      chanceFalha: 10,
      danoBase: 25,
      chanceCritico: 5
    },
    display: {
      icon: <GiCrossedSwords />
    }
  }
]

export interface MapItemConfig {
  label: string
  spawnRate: number
  size: number
  asset: string
  drop: string
  resourceDropId: string
}

export const GAME_MAP_CONFIG: Record<SpawnType, MapItemConfig> = {
  // Árvores
  wood_01: {
    label: 'Árvore pequena',
    spawnRate: 25,
    size: 60,
    asset: '/assets/tiles/map_tile_tree_01.png',
    drop: '/assets/materials/tile_material_log.png',
    resourceDropId: 'log-1'
  },
  wood_02: {
    label: 'Árvore grande',
    spawnRate: 20,
    size: 85,
    asset: '/assets/tiles/map_tile_tree_02.png',
    drop: '/assets/materials/tile_material_log.png',
    resourceDropId: 'log-1'
  },

  // Rochas
  rock_01: {
    label: 'Rocha clara',
    spawnRate: 20,
    size: 60,
    asset: '/assets/tiles/map_tile_rock_01.png',
    drop: '/assets/materials/tile_material_rock.png',
    resourceDropId: 'stone-1'
  },
  rock_02: {
    label: 'Rocha escura',
    spawnRate: 15,
    size: 45,
    asset: '/assets/tiles/map_tile_rock_02.png',
    drop: '/assets/materials/tile_material_rock.png',
    resourceDropId: 'stone-1'
  },

  // Metais
  metal: {
    label: 'Minério de Ferro',
    spawnRate: 10,
    size: 55,
    asset: '/assets/tiles/map_tile_metal_rock.png',
    drop: '/assets/materials/tile_material_metal.png',
    resourceDropId: 'iron-1'
  },
  gold: {
    label: 'Minério de Ouro',
    spawnRate: 5,
    size: 55,
    asset: '/assets/tiles/map_tile_gold_rock.png',
    drop: '/assets/materials/tile_material_gold.png',
    resourceDropId: 'gold-1'
  },
  cristal: {
    label: 'Cristal Azul',
    spawnRate: 5,
    size: 55,
    asset: '/assets/tiles/map_tile_cristal_rock.png',
    drop: '/assets/materials/tile_material_cristal.png',
    resourceDropId: 'crystal-1'
  }
}
