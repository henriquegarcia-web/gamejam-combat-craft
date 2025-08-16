import { IPlayerInventory } from './inventory'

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
  avatar: string
  role: PlayerRoleType
  status: PlayerStatusType
  class: PlayerClassType
}

// =======================================
// ==== PLAYER STATS
// =======================================

export interface IPlayerAttributes {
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
// ==== PLAYER RESOURCES
// =======================================

export interface IPlayerResources {
  experience: number
  trophies: number
  gold: number
  diamond: number
}

// =======================================
// ==== FULL PLAYER INTERFACE
// =======================================

export interface IPlayer {
  id: string

  profile: IBasePlayerProfile
  stats: IPlayerAttributes
  resources: IPlayerResources

  inventory: IPlayerInventory
  achievements: string[]

  createdAt: number
  updatedAt: number
}
