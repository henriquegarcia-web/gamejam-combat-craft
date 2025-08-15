// =======================================
// ==== INVENTORY ROLES
// =======================================

export enum ItemRarityType {
  COMMON = 'common',
  UNCOMMON = 'uncommon',
  RARE = 'rare',
  SPECIAL = 'special',
  EPIC = 'epic',
  LEGENDARY = 'legendary'
}

// =======================================
// ==== INVENTORY ITEM
// =======================================

export interface IInventoryItem {
  id: string
  name: string
  type: 'weapon' | 'armor' | 'consumable' | 'material'
  rarity: ItemRarityType
  damage?: number // armas
  defense?: number // armaduras
  quantity: number
  attributes?: Record<string, any>
}

// =======================================
// ==== PLAYER INVENTORY / EQUIPMENT
// =======================================

export interface IPlayerInventory {
  items: IInventoryItem[]
  gold: number
  diamond: number
}

export interface IPlayerEquipment {
  weapon: IInventoryItem | null
  armor: IInventoryItem | null
  amulet: IInventoryItem | null
}
