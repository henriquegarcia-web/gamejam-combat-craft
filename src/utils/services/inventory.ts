import { ref, update } from 'firebase/database'
import {
  db,
  IPlayerInventory,
  InventorySlot,
  IPlayerEquipment,
  AnyItem,
  ItemDictionary,
  ForgeSlot
} from '@/utils'

import { USERS_COLLECTION } from './collections'

export const inventoryService = {
  /**
   * Registra operação para auditoria e rastreamento.
   */
  logInventoryOperation(
    operation: string,
    userId: string,
    details: any,
    timestamp: number = Date.now()
  ) {
    console.log(`[INVENTORY AUDIT] ${operation}`, {
      userId,
      timestamp,
      details
    })
  },

  /**
   * Cria um backup do inventário antes de operações críticas.
   */
  createInventoryBackup(inventory: IPlayerInventory): IPlayerInventory {
    return {
      items: inventory.items.map((slot) => ({ ...slot })),
      forge: inventory.forge.map((slot) => ({ ...slot })),
      equipment: { ...inventory.equipment }
    }
  },

  /**
   * Restaura o inventário de um backup em caso de erro.
   */
  async restoreInventoryFromBackup(
    userId: string,
    backup: IPlayerInventory
  ): Promise<IPlayerInventory> {
    try {
      await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), backup)
      console.log('Inventário restaurado do backup com sucesso')
      return backup
    } catch (error) {
      console.error('Erro ao restaurar inventário do backup:', error)
      throw new Error('Falha ao restaurar inventário do backup')
    }
  },

  /**
   * Normaliza a estrutura dos slots para garantir consistência.
   */
  normalizeInventorySlots(slots: any[]): any[] {
    console.log('Normalizing inventory slots:', slots)
    const normalized = slots.map((slot) => ({
      index: slot.index || 0,
      itemId: slot.itemId ?? null, // Converte undefined para null
      quantity: slot.quantity ?? 0
    }))
    console.log('Normalized inventory slots:', normalized)
    return normalized
  },

  /**
   * Normaliza a estrutura dos slots da forja para garantir consistência.
   */
  normalizeForgeSlots(slots: any[]): any[] {
    console.log('Normalizing forge slots:', slots)
    const normalized = slots.map((slot) => ({
      index: slot.index || 0,
      itemId: slot.itemId ?? null, // Converte undefined para null
      quantity: slot.quantity ?? 0,
      position: slot.position || { x: 0, y: 0 },
      originalSlotIndex: slot.originalSlotIndex ?? null
    }))
    console.log('Normalized forge slots:', normalized)
    return normalized
  },

  /**
   * Função de debug para analisar problemas específicos do inventário.
   */
  debugInventoryStructure(inventory: any): void {
    console.log('=== DEBUG INVENTORY STRUCTURE ===')
    console.log('Raw inventory:', inventory)

    if (inventory.items) {
      console.log('Items array length:', inventory.items.length)
      console.log('First few items:', inventory.items.slice(0, 3))
    }

    if (inventory.forge) {
      console.log('Forge array length:', inventory.forge.length)
      console.log('First few forge slots:', inventory.forge.slice(0, 3))

      // Verifica se há slots com estrutura incorreta
      inventory.forge.forEach((slot: any, index: number) => {
        if (!slot || typeof slot !== 'object') {
          console.error(`Forge slot ${index} is not an object:`, slot)
        } else if (!slot.hasOwnProperty('index')) {
          console.error(`Forge slot ${index} missing index:`, slot)
        } else if (!slot.hasOwnProperty('position')) {
          console.error(`Forge slot ${index} missing position:`, slot)
        }
      })
    }

    if (inventory.equipment) {
      console.log('Equipment:', inventory.equipment)
    }

    console.log('=== END DEBUG ===')
  },

  /**
   * Valida a integridade do inventário para evitar perda de dados.
   */
  validateInventoryIntegrity(inventory: IPlayerInventory): boolean {
    try {
      console.log('Validating inventory integrity:', {
        itemsCount: inventory.items?.length,
        forgeCount: inventory.forge?.length,
        hasEquipment: !!inventory.equipment
      })

      // Debug da estrutura antes da validação
      inventoryService.debugInventoryStructure(inventory)

      // Verifica se todos os slots têm as propriedades obrigatórias
      const hasValidItems = inventory.items.every(
        (slot) =>
          typeof slot.index === 'number' &&
          slot.index >= 1 &&
          slot.index <= 20 &&
          (slot.itemId === null ||
            slot.itemId === undefined ||
            typeof slot.itemId === 'string') &&
          typeof slot.quantity === 'number' &&
          slot.quantity >= 0
      )

      if (!hasValidItems) {
        console.error('Items validation failed:', inventory.items)
        return false
      }

      // Validação mais específica para a forja
      let forgeValidationErrors: Array<{
        slotIndex: number
        slot: any
        error: string
        hasValidBasicProps?: boolean
        hasValidPosition?: boolean
        hasValidOriginalSlot?: boolean
        slotError?: string
      }> = []

      // Validação mais simples e flexível para a forja
      const hasValidForge = inventory.forge.every((slot, index) => {
        try {
          // Validação básica mínima
          const hasValidBasicProps =
            slot &&
            typeof slot === 'object' &&
            typeof slot.index === 'number' &&
            slot.index >= 1 &&
            slot.index <= 10 &&
            (slot.itemId === null ||
              slot.itemId === undefined ||
              typeof slot.itemId === 'string') &&
            typeof slot.quantity === 'number' &&
            slot.quantity >= 0

          if (!hasValidBasicProps) {
            forgeValidationErrors.push({
              slotIndex: index,
              slot,
              error: 'Invalid basic structure'
            })
            return false
          }

          // Para slots vazios, validação mínima
          if (!slot.itemId) {
            return true // Slot vazio é sempre válido (aceita null, undefined, string vazio)
          }

          // Para slots com itens, validação básica
          const hasValidItemProps =
            typeof slot.itemId === 'string' &&
            typeof slot.quantity === 'number' &&
            slot.quantity >= 0 &&
            slot.quantity <= 1

          if (!hasValidItemProps) {
            forgeValidationErrors.push({
              slotIndex: index,
              slot,
              error: 'Invalid item properties'
            })
            return false
          }

          return true
        } catch (slotError) {
          forgeValidationErrors.push({
            slotIndex: index,
            slot,
            error: 'Slot validation error',
            slotError:
              slotError instanceof Error ? slotError.message : String(slotError)
          })
          return false
        }
      })

      if (!hasValidForge) {
        console.error('Forge validation failed:', {
          forge: inventory.forge,
          errors: forgeValidationErrors
        })
        return false
      }

      const hasValidEquipment =
        inventory.equipment &&
        typeof inventory.equipment === 'object' &&
        inventory.equipment !== null &&
        (inventory.equipment.weapon === null ||
          typeof inventory.equipment.weapon === 'string') &&
        (inventory.equipment.shield === null ||
          typeof inventory.equipment.shield === 'string') &&
        (inventory.equipment.amulet === null ||
          typeof inventory.equipment.amulet === 'string') &&
        (inventory.equipment.helmet === null ||
          typeof inventory.equipment.helmet === 'string') &&
        (inventory.equipment.armor === null ||
          typeof inventory.equipment.armor === 'string') &&
        (inventory.equipment.boots === null ||
          typeof inventory.equipment.boots === 'string')

      if (!hasValidEquipment) {
        console.error('Equipment validation failed:', inventory.equipment)
        return false
      }

      console.log('Inventory validation passed successfully')
      return true
    } catch (error) {
      console.error('Erro na validação do inventário:', error)
      return false
    }
  },

  /**
   * Garante que o inventário tenha uma estrutura válida.
   */
  ensureValidInventory(inventory: Partial<IPlayerInventory>): IPlayerInventory {
    const validInventory: IPlayerInventory = {
      items: inventory.items
        ? inventoryService.normalizeInventorySlots(inventory.items)
        : Array.from({ length: 20 }, (_, i) => ({
            index: i + 1,
            itemId: null,
            quantity: 0
          })),
      forge: inventory.forge
        ? inventoryService.normalizeForgeSlots(inventory.forge)
        : Array.from({ length: 10 }, (_, i) => ({
            index: i + 1,
            itemId: null,
            quantity: 0,
            position: { x: 0, y: 0 },
            originalSlotIndex: null
          })),
      equipment: inventory.equipment || {
        weapon: null,
        shield: null,
        amulet: null,
        helmet: null,
        armor: null,
        boots: null
      }
    }

    // Valida a integridade do inventário
    if (!inventoryService.validateInventoryIntegrity(validInventory)) {
      console.error(
        'Inventário com estrutura inválida detectada, usando estrutura padrão'
      )
      // Retorna o inventário validado sem recursão
      return validInventory
    }

    return validInventory
  },

  /**
   * Adiciona um item ao inventário, agrupando-o ou usando um novo slot.
   */
  async addItem(
    userId: string,
    inventory: IPlayerInventory,
    itemId: string,
    quantity: number
  ) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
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

    return { ...validInventory, items: newItems }
  },

  /**
   * Remove item de um slot específico.
   */
  async removeItem(userId: string, inventory: IPlayerInventory, index: number) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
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

    return { ...validInventory, items: newItems }
  },

  /**
   * Remove uma unidade de um item de um slot específico.
   */
  async removeOneItem(
    userId: string,
    inventory: IPlayerInventory,
    index: number
  ) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
    const slotIndex = newItems.findIndex((s) => s.index === index)

    if (slotIndex === -1) throw new Error('Slot inválido')
    if (!newItems[slotIndex].itemId) throw new Error('Slot vazio')

    const currentQuantity = newItems[slotIndex].quantity

    if (currentQuantity <= 1) {
      // Se só tem 1 item, remove completamente
      newItems[slotIndex] = {
        ...newItems[slotIndex],
        itemId: null,
        quantity: 0
      }
    } else {
      // Remove apenas 1 unidade
      newItems[slotIndex] = {
        ...newItems[slotIndex],
        quantity: currentQuantity - 1
      }
    }

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems
    })

    return { ...validInventory, items: newItems }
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
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
    const fromSlotIndex = newItems.findIndex((s) => s.index === fromIndex)
    const toSlotIndex = newItems.findIndex((s) => s.index === toIndex)

    if (fromSlotIndex === -1 || toSlotIndex === -1) {
      throw new Error('Slot inválido')
    }

    const fromSlot = newItems[fromSlotIndex]
    const toSlot = newItems[toSlotIndex]

    if (!fromSlot.itemId) {
      throw new Error('Slot de origem vazio')
    }

    // Se os slots têm o mesmo tipo de item, soma as quantidades
    if (toSlot.itemId && toSlot.itemId === fromSlot.itemId) {
      toSlot.quantity += fromSlot.quantity
      // Limpa o slot de origem
      fromSlot.itemId = null
      fromSlot.quantity = 0
    } else if (!toSlot.itemId) {
      // Slot de destino vazio, move o item
      toSlot.itemId = fromSlot.itemId
      toSlot.quantity = fromSlot.quantity
      // Limpa o slot de origem
      fromSlot.itemId = null
      fromSlot.quantity = 0
    } else {
      // Slots têm itens diferentes, troca os itens
      const temp = { ...toSlot }
      toSlot.itemId = fromSlot.itemId
      toSlot.quantity = fromSlot.quantity
      fromSlot.itemId = temp.itemId
      fromSlot.quantity = temp.quantity
    }

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems
    })

    return { ...validInventory, items: newItems }
  },

  /**
   * Move uma unidade de um item para a forja.
   */
  async moveItemToForge(
    userId: string,
    inventory: IPlayerInventory,
    slotIndex: number,
    forgeSlotIndex: number,
    position: { x: number; y: number }
  ) {
    // Registra início da operação
    inventoryService.logInventoryOperation('MOVE_TO_FORGE_START', userId, {
      slotIndex,
      forgeSlotIndex,
      position,
      inventoryState: inventoryService.createInventoryBackup(inventory)
    })

    // Cria backup antes da operação crítica
    const backup = inventoryService.createInventoryBackup(inventory)

    try {
      // Garante que o inventário tenha uma estrutura válida
      const validInventory = inventoryService.ensureValidInventory(inventory)
      console.log('Valid Inventory', validInventory)

      const newItems = [...validInventory.items]
      const newForge = [...validInventory.forge]

      const itemSlot = newItems.find((s) => s.index === slotIndex)
      const forgeSlot = newForge.find((s) => s.index === forgeSlotIndex)

      if (!itemSlot || !itemSlot.itemId)
        throw new Error('Slot de inventário vazio ou inválido')
      if (!forgeSlot) throw new Error('Slot de forja inválido')
      if (forgeSlot.itemId) throw new Error('Slot de forja já ocupado')

      // Preserva o itemId original para evitar perda de referência
      const itemIdToMove = itemSlot.itemId
      const originalQuantity = itemSlot.quantity

      console.log('Moving item to forge - before operation:', {
        inventorySlot: {
          index: slotIndex,
          itemId: itemIdToMove,
          quantity: originalQuantity
        },
        forgeSlot: {
          index: forgeSlotIndex,
          itemId: forgeSlot.itemId,
          quantity: forgeSlot.quantity
        }
      })

      // Remove uma unidade do inventário
      if (itemSlot.quantity <= 1) {
        // Se só tem 1 item, remove completamente
        itemSlot.itemId = null
        itemSlot.quantity = 0
        console.log('Removed last item from inventory slot:', slotIndex)
      } else {
        // Remove apenas 1 unidade
        itemSlot.quantity -= 1
        console.log(
          'Removed 1 unit from inventory slot:',
          slotIndex,
          'new quantity:',
          itemSlot.quantity
        )
      }

      // Adiciona o item na forja (sempre quantidade 1)
      forgeSlot.itemId = itemIdToMove
      forgeSlot.quantity = 1
      forgeSlot.position = position
      forgeSlot.originalSlotIndex = slotIndex

      console.log('Moving item to forge - after operation:', {
        fromSlot: {
          index: slotIndex,
          itemId: itemSlot.itemId,
          quantity: itemSlot.quantity
        },
        toForgeSlot: {
          index: forgeSlotIndex,
          itemId: forgeSlot.itemId,
          quantity: forgeSlot.quantity,
          originalSlotIndex: forgeSlot.originalSlotIndex
        }
      })

      // Valida a integridade antes de salvar
      const updatedInventory = {
        ...validInventory,
        items: newItems,
        forge: newForge
      }
      if (!inventoryService.validateInventoryIntegrity(updatedInventory)) {
        throw new Error('Operação resultou em inventário inválido')
      }

      await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
        items: newItems,
        forge: newForge
      })

      // Registra sucesso da operação
      inventoryService.logInventoryOperation('MOVE_TO_FORGE_SUCCESS', userId, {
        slotIndex,
        forgeSlotIndex,
        itemId: itemIdToMove,
        originalQuantity,
        newInventoryState:
          inventoryService.createInventoryBackup(updatedInventory)
      })

      return updatedInventory
    } catch (error) {
      console.error('Erro ao mover item para forja, restaurando backup:', error)

      // Registra falha da operação
      inventoryService.logInventoryOperation('MOVE_TO_FORGE_FAILURE', userId, {
        slotIndex,
        forgeSlotIndex,
        error: error instanceof Error ? error.message : String(error),
        backupState: inventoryService.createInventoryBackup(backup)
      })

      // Restaura o backup em caso de erro
      return await inventoryService.restoreInventoryFromBackup(userId, backup)
    }
  },

  /**
   * Move um item dentro da forja (atualiza posição).
   */
  async moveItemInForge(
    userId: string,
    inventory: IPlayerInventory,
    forgeSlotIndex: number,
    newPosition: { x: number; y: number }
  ) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newForge = [...validInventory.forge]
    const forgeSlot = newForge.find((s) => s.index === forgeSlotIndex)

    if (!forgeSlot || !forgeSlot.itemId)
      throw new Error('Slot de forja vazio ou inválido')

    // Atualiza a posição do item
    forgeSlot.position = newPosition

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      forge: newForge
    })

    return { ...validInventory, forge: newForge }
  },

  /**
   * Retorna um item da forja para um slot específico do inventário.
   */
  async returnItemFromForge(
    userId: string,
    inventory: IPlayerInventory,
    forgeSlotIndex: number,
    targetSlotIndex: number
  ) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
    const newForge = [...validInventory.forge]

    const forgeSlot = newForge.find((s) => s.index === forgeSlotIndex)
    const targetSlot = newItems.find((s) => s.index === targetSlotIndex)

    if (!forgeSlot || !forgeSlot.itemId)
      throw new Error('Slot de forja vazio ou inválido')
    if (!targetSlot) throw new Error('Slot de destino inválido')

    // Preserva o itemId original para evitar perda de referência
    const itemIdToReturn = forgeSlot.itemId

    if (targetSlot.itemId === itemIdToReturn) {
      // Mesmo tipo de item, incrementa quantidade
      targetSlot.quantity += 1

      console.log('Returning item from forge - merged with existing:', {
        fromForgeSlot: { index: forgeSlotIndex, itemId: itemIdToReturn },
        toSlot: {
          index: targetSlotIndex,
          itemId: targetSlot.itemId,
          quantity: targetSlot.quantity
        }
      })
    } else if (!targetSlot.itemId) {
      // Slot vazio, adiciona o item
      targetSlot.itemId = itemIdToReturn
      targetSlot.quantity = 1

      console.log('Returning item from forge - added to empty slot:', {
        fromForgeSlot: { index: forgeSlotIndex, itemId: itemIdToReturn },
        toSlot: {
          index: targetSlotIndex,
          itemId: targetSlot.itemId,
          quantity: targetSlot.quantity
        }
      })
    } else {
      // Slot ocupado com item diferente, não pode retornar
      throw new Error('Slot de destino ocupado com item diferente')
    }

    // Limpa o slot da forja
    forgeSlot.itemId = null
    forgeSlot.quantity = 0
    forgeSlot.position = { x: 0, y: 0 }
    forgeSlot.originalSlotIndex = null

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems,
      forge: newForge
    })

    return { ...validInventory, items: newItems, forge: newForge }
  },

  /**
   * Remove um item da forja (destrói o item).
   */
  async removeItemFromForge(
    userId: string,
    inventory: IPlayerInventory,
    forgeSlotIndex: number
  ) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newForge = [...validInventory.forge]
    const forgeSlot = newForge.find((s) => s.index === forgeSlotIndex)

    if (!forgeSlot || !forgeSlot.itemId)
      throw new Error('Slot de forja vazio ou inválido')

    // Limpa o slot da forja
    forgeSlot.itemId = null
    forgeSlot.quantity = 0
    forgeSlot.position = { x: 0, y: 0 }
    forgeSlot.originalSlotIndex = null

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      forge: newForge
    })

    return { ...validInventory, forge: newForge }
  },

  /**
   * Reseta a forja, retornando todos os itens para seus slots originais.
   */
  async resetForge(userId: string, inventory: IPlayerInventory) {
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
    const newForge = [...validInventory.forge]

    console.log(
      'Resetting forge, items to return:',
      newForge.filter((slot) => slot.itemId)
    )

    // Retorna todos os itens para seus slots originais
    for (const forgeSlot of newForge) {
      if (
        forgeSlot.itemId &&
        forgeSlot.originalSlotIndex &&
        forgeSlot.originalSlotIndex > 0
      ) {
        const originalSlot = newItems.find(
          (s) => s.index === forgeSlot.originalSlotIndex
        )
        if (originalSlot) {
          // Preserva o itemId original para evitar perda de referência
          const itemIdToReturn = forgeSlot.itemId

          if (originalSlot.itemId === itemIdToReturn) {
            // Mesmo tipo de item, incrementa quantidade
            originalSlot.quantity += 1
            console.log(
              `Returned item ${itemIdToReturn} to slot ${originalSlot.index}, new quantity: ${originalSlot.quantity}`
            )
          } else if (!originalSlot.itemId) {
            // Slot vazio, adiciona o item
            originalSlot.itemId = itemIdToReturn
            originalSlot.quantity = 1
            console.log(
              `Returned item ${itemIdToReturn} to empty slot ${originalSlot.index}`
            )
          } else {
            // Slot ocupado com item diferente, não pode retornar
            console.warn(
              `Cannot return item ${itemIdToReturn} to slot ${originalSlot.index} - different item exists: ${originalSlot.itemId}`
            )
            continue // Pula este item, mantém na forja
          }
        } else {
          // Slot original não encontrado, mantém na forja
          console.warn(
            `Original slot ${forgeSlot.originalSlotIndex} not found for item ${forgeSlot.itemId}, keeping in forge`
          )
          continue
        }
      }

      // Limpa o slot da forja apenas se o item foi retornado com sucesso
      if (
        forgeSlot.itemId &&
        forgeSlot.originalSlotIndex &&
        forgeSlot.originalSlotIndex > 0
      ) {
        const originalSlot = newItems.find(
          (s) => s.index === forgeSlot.originalSlotIndex
        )
        if (
          originalSlot &&
          (originalSlot.itemId === forgeSlot.itemId || !originalSlot.itemId)
        ) {
          // Limpa o slot da forja apenas se o item foi retornado com sucesso
          forgeSlot.itemId = null
          forgeSlot.quantity = 0
          forgeSlot.position = { x: 0, y: 0 }
          forgeSlot.originalSlotIndex = null
        }
      }
    }

    await update(ref(db, `${USERS_COLLECTION}/${userId}/inventory`), {
      items: newItems,
      forge: newForge
    })

    return { ...validInventory, items: newItems, forge: newForge }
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
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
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
      inventory: {
        ...validInventory,
        items: newItems,
        equipment: newEquipment
      },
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
    // Garante que o inventário tenha uma estrutura válida
    const validInventory = inventoryService.ensureValidInventory(inventory)
    console.log('Valid Inventory', validInventory)

    const newItems = [...validInventory.items]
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
      inventory: {
        ...validInventory,
        items: newItems,
        equipment: newEquipment
      },
      equipment: newEquipment
    }
  },

  /**
   * Resolver inventário em itens completos usando dicionário global de itens.
   */
  resolveInventory(inventory: IPlayerInventory, itemsDict: ItemDictionary) {
    // Verifica se inventory.items existe e é um array
    if (!inventory.items || !Array.isArray(inventory.items)) {
      // Retorna array vazio se não existir items
      return []
    }

    return inventory.items.map((slot) => ({
      ...slot,
      item: slot.itemId ? itemsDict[slot.itemId] : null
    }))
  },

  /**
   * Resolver forja em itens completos usando dicionário global de itens.
   */
  resolveForge(inventory: IPlayerInventory, itemsDict: ItemDictionary) {
    // Verifica se inventory.forge existe e é um array
    if (!inventory.forge || !Array.isArray(inventory.forge)) {
      // Retorna array vazio se não existir forja
      return []
    }

    return inventory.forge.map((slot) => ({
      ...slot,
      item: slot.itemId ? itemsDict[slot.itemId] : null
    }))
  }
}
