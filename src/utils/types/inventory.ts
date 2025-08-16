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

export type SlotType = 'weapon' | 'equipment' | 'consumable' | 'material'
export type EquipmentType = 'helmet' | 'armor' | 'boots'
export type WeaponType = 'weapon' | 'shield' | 'amulet'

export interface IInventoryItem {
  id: string
  name: string
  type: SlotType

  rarity: ItemRarityType
  damage?: number // armas
  defense?: number // armaduras
  attributes?: Record<string, any>
  
  quantity: number
}

// =======================================
// ==== PLAYER INVENTORY / EQUIPMENT
// =======================================

export interface IPlayerEquipment {
  helmet: IInventoryItem | null
  armor: IInventoryItem | null
  boots: IInventoryItem | null
  weapon: IInventoryItem | null
  shield: IInventoryItem | null
  amulet: IInventoryItem | null
}

export interface IPlayerInventory {
  items: IInventoryItem[]
  equipment: IPlayerEquipment
}
