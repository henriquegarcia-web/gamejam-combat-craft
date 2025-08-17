import React from 'react'

// =======================================
// ==== INVENTORY & ITEMS
// =======================================

// ─── Tipagens Base ───────────────────────────────────────────────────────────────

export type RNG = () => number

export enum Tier {
  T1 = 'T1', // Matéria Prima
  T2 = 'T2', // Processado
  T3 = 'T3' // Artefato
}

export enum Rarity {
  Common = 'Comum',
  Uncommon = 'Incomum',
  Rare = 'Raro',
  Special = 'Especial',
  Epic = 'Épico',
  Legendary = 'Lendário'
}

export enum ArtifactKind {
  Weapon = 'Arma',
  Armor = 'Armadura',
  Amulet = 'Amuleto'
}

export type Density = 'Baixo' | 'Médio' | 'Alto'

// ─── Atributos Por Tier ─────────────────────────────────────────────────────────

export type T1Attrs = {
  qualidade: number // 0–100 → pureza/polimento no T2
  resistencia: number // 0–10  → durabilidade do final
  energiaMagica: number // 0–10  → encantamento no T2
  densidade: Density // enum  → agilidade (baixo rápido, alto pesado)
  temperamento: number // 0–100 → volatilidade no T2
}

export type T2Attrs = {
  durabilidade: number // 0–10
  encantamento: number // 0–100
  purezaForja: number // 0–100 → sobe o piso do range de ataque/defesa
  polimento: number // 0–100 → chance crítico
  volatilidade: number // 0–100 → estabilidade
}

export type T3Base = {
  estabilidade: number // 0–100%
  durabilidade: number // 0–100% (vida útil do item)
  chanceFalha: number // 0–100% (ataque/defesa falhar)
}

export type WeaponAttrs = T3Base & {
  danoBase: number // 1–100 (protótipo)
  chanceCritico: number // 0–100%
}

export type ArmorAttrs = T3Base & {
  defesaBase: number // 1–100 (protótipo)
}

export type AmuletBuffs = {
  ataque?: number // %
  defesa?: number // %
  vida?: number // %
  sorte?: number // %
  critico?: number // % (chance adicional)
  agilidade?: number // %
}

export type AmuletAttrs = T3Base & {
  buffs: AmuletBuffs
}

// ─── Modelos De Item (Master Data) ──────────────────────────────────────────────

export type ItemDisplay = {
  assetUrl?: string
  icon?: React.ReactNode
}

export type BaseItem = {
  id: string
  nome: string
  tier: Tier
  raridade?: Rarity // T2/T3 têm raridade (T1 não precisa, mas pode ser extendido)
  createdAt: number
  display: ItemDisplay // Nova propriedade para controlar a exibição
}

export type T1Item = BaseItem & {
  tier: Tier.T1
  attrs: T1Attrs
}

export type T2Item = BaseItem & {
  tier: Tier.T2
  raridade: Rarity
  attrs: T2Attrs
}

export type T3Weapon = BaseItem & {
  tier: Tier.T3
  raridade: Rarity
  kind: ArtifactKind.Weapon
  attrs: WeaponAttrs
}

export type T3Armor = BaseItem & {
  tier: Tier.T3
  raridade: Rarity
  kind: ArtifactKind.Armor
  attrs: ArmorAttrs
}

export type T3Amulet = BaseItem & {
  tier: Tier.T3
  raridade: Rarity
  kind: ArtifactKind.Amulet
  attrs: AmuletAttrs
}

// "Dicionário" de todos os itens disponíveis no jogo (lookup por id)
export type AnyItem = T1Item | T2Item | T3Weapon | T3Armor | T3Amulet
export type ItemDictionary = Record<string, AnyItem>

// =======================================
// ==== PLAYER INVENTORY SLOTS
// =======================================

// Agora cada slot é um objeto fixo com index + referência de item
export type InventorySlot = {
  index: number // 1–20
  itemId: string | null // referencia ao ItemDictionary, ou null se vazio
  quantity: number
}

// =======================================
// ==== PLAYER EQUIPMENT (ATIVOS)
// =======================================

// Equipamentos ativos continuam referenciando por id também
export interface IPlayerEquipment {
  weapon: string | null // referencia a T3Weapon
  shield: string | null // referencia a T3Armor
  amulet: string | null // referencia a T3Amulet
  helmet: string | null // referencia a T3Armor
  armor: string | null // referencia a T3Armor
  boots: string | null // referencia a T3Armor
}

// =======================================
// ==== FORGE TYPES
// =======================================

// Interface para itens no forge
export interface ForgeSlot {
  index: number // 1-10 (posição na forja)
  itemId: string | null // referencia ao ItemDictionary
  quantity: number // sempre 1 para itens na forja
  position: { x: number; y: number } // coordenadas visuais na forja
  originalSlotIndex: number | null // slot original no inventário (null se vazio)
}

// =======================================
// ==== PLAYER INVENTORY
// =======================================

export interface IPlayerInventory {
  items: InventorySlot[] // sempre 20 slots fixos
  forge: ForgeSlot[] // sempre 10 slots fixos (pode ter slots vazios)
  equipment: IPlayerEquipment
}

// =======================================
// ==== FACTORY DE INVENTÁRIO INICIAL
// =======================================

export function createInitialInventory(): IPlayerInventory {
  return {
    items: Array.from({ length: 20 }, (_, i) => ({
      index: i + 1,
      itemId: null,
      quantity: 0
    })),
    forge: Array.from({ length: 10 }, (_, i) => ({
      index: i + 1,
      itemId: null,
      quantity: 0,
      position: { x: 0, y: 0 },
      originalSlotIndex: null
    })),
    equipment: {
      weapon: null,
      shield: null,
      amulet: null,
      helmet: null,
      armor: null,
      boots: null
    }
  }
}

// =======================================
// ==== Tipagem extra para Crafting
// =======================================

export interface CraftingRecipe {
  id: string // hash/uuid único da combinação
  inputs: string[] // lista de itemIds usados
  outputId: string // id do item criado
  createdAt: number
}
