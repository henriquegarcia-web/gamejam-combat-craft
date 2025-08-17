import { ref, update } from 'firebase/database'
import {
  db,
  IPlayerInventory,
  InventorySlot,
  IPlayerEquipment,
  AnyItem,
  ItemDictionary
} from '@/utils'

import { USERS_COLLECTION } from './collections'

export const inventoryService = {
  /**
   * Adiciona um item ao inventário, agrupando-o ou usando um novo slot.
   */
  async addItem(
    userId: string,
    inventory: IPlayerInventory,
    itemId: string,
    quantity: number
  ) {
    const newItems = [...inventory.items]
    const existingSlotIndex = newItems.findIndex((s) => s.itemId === itemId)

    if (existingSlotIndex !== -1) {
      // Item já existe, apenas atualiza a quantidade
      newItems[existingSlotIndex].quantity += quantity
    } else {
      // Item novo, procura um slot vazio
      const emptySlotIndex = newItems.findIndex(
        (s) => s.itemId === null || !s.itemId
      )

      if (emptySlotIndex === -1) {
        throw new Error('Inventário cheio')
      }

      newItems[emptySlotIndex] = {
        ...newItems[emptySlotIndex],
        itemId,
        quantity
      }
    }

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems
    })

    return { ...inventory, items: newItems }
  },

  /**
   * Remove item de um slot específico.
   */
  async removeItem(userId: string, inventory: IPlayerInventory, index: number) {
    const newItems = [...inventory.items]
    const slotIndex = newItems.findIndex((s) => s.index === index)

    if (slotIndex === -1) throw new Error('Slot inválido')

    // Zera o slot, mas mantém a tipagem
    newItems[slotIndex] = {
      ...newItems[slotIndex],
      itemId: null,
      quantity: 0
    }

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems
    })

    return { ...inventory, items: newItems }
  },

  /**
   * Move item de um slot para outro.
   */
  async moveItem(
    userId: string,
    inventory: IPlayerInventory,
    fromIndex: number,
    toIndex: number
  ) {
    const newItems = [...inventory.items]
    const fromSlotIndex = newItems.findIndex((s) => s.index === fromIndex)
    const toSlotIndex = newItems.findIndex((s) => s.index === toIndex)

    if (fromSlotIndex === -1 || toSlotIndex === -1) {
      throw new Error('Slot inválido')
    }

    const temp = newItems[toSlotIndex]
    newItems[toSlotIndex] = newItems[fromSlotIndex]
    newItems[fromSlotIndex] = temp

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems
    })

    return { ...inventory, items: newItems }
  },

  /**
   * Equipa um item do inventário em um slot de equipamento.
   */
  async equipItem(
    userId: string,
    inventory: IPlayerInventory,
    equipment: IPlayerEquipment,
    slotIndex: number,
    slotType: keyof IPlayerEquipment
  ) {
    const newItems = [...inventory.items]
    const newEquipment = { ...equipment }
    const slot = newItems.find((s) => s.index === slotIndex)

    if (!slot || !slot.itemId) throw new Error('Slot vazio')

    newEquipment[slotType] = slot.itemId

    const slotToClear = newItems.findIndex((s) => s.index === slotIndex)
    newItems[slotToClear] = {
      ...newItems[slotToClear],
      itemId: null,
      quantity: 0
    }

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems,
      equipment: newEquipment
    })

    return {
      inventory: { ...inventory, items: newItems, equipment: newEquipment },
      equipment: newEquipment
    }
  },

  /**
   * Desequipa um item e devolve para o inventário.
   */
  async unequipItem(
    userId: string,
    inventory: IPlayerInventory,
    equipment: IPlayerEquipment,
    slotType: keyof IPlayerEquipment
  ) {
    const newItems = [...inventory.items]
    const newEquipment = { ...equipment }
    const itemId = newEquipment[slotType]

    if (!itemId) throw new Error('Nenhum item equipado')

    const freeSlotIndex = newItems.findIndex((s) => s.itemId === null)

    if (freeSlotIndex === -1) throw new Error('Inventário cheio')

    newItems[freeSlotIndex] = {
      ...newItems[freeSlotIndex],
      itemId,
      quantity: 1 // Assume quantidade de 1 para itens desequipados
    }

    newEquipment[slotType] = null

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems,
      equipment: newEquipment
    })

    return {
      inventory: { ...inventory, items: newItems, equipment: newEquipment },
      equipment: newEquipment
    }
  },

  /**
   * Resolver inventário em itens completos usando dicionário global de itens.
   */
  resolveInventory(inventory: IPlayerInventory, itemsDict: ItemDictionary) {
    return inventory.items.map((slot) => ({
      ...slot,
      item: slot.itemId ? itemsDict[slot.itemId] : null
    }))
  }
}
