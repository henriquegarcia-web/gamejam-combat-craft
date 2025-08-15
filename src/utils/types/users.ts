import { IPlayerEquipment, IPlayerInventory } from './inventory'

// =======================================
// ==== PLAYER ROLES
// =======================================

export enum PlayerRoleType {
  PLAYER = 'player',
  ADMIN = 'admin'
}

export enum PlayerStatusType {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  BANNED = 'banned'
}

export enum PlayerClassType {
  WARRIOR = 'warrior',
  CLERIC = 'cleric'
}

// =======================================
// ==== PLAYER BASE PROFILE
// =======================================

export interface IBasePlayerProfile {
  nickname: string
  avatar: string | null
  experience: number
  role: PlayerRoleType
  status: PlayerStatusType
  class: PlayerClassType
  createdAt: number
  updatedAt: number
}

// =======================================
// ==== PLAYER STATS
// =======================================

export interface IPlayerStats {
  health: number
  agility: number
  luck: number
  attack: number
  defense: number
}

// Implementações Futuras:
// strength: number
// intelligence: number
// vitality: number

// =======================================
// ==== FULL PLAYER INTERFACE
// =======================================

export interface IPlayer {
  id: string
  profile: IBasePlayerProfile
  stats: IPlayerStats
  inventory: IPlayerInventory
  equipment: IPlayerEquipment
  achievements: string[]
}
