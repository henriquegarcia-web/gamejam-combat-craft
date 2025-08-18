'use client'

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef
} from 'react'
import { onValue, ref, Unsubscribe } from 'firebase/database'
import {
  IPlayerInventory,
  IPlayerEquipment,
  AnyItem,
  ItemDictionary,
  ForgeSlot,
  db,
  GAME_RESOURCES
} from '@/utils'
import { useAuth } from '@/contexts/AuthProvider'
import { inventoryService } from '@/utils/services/inventory'
import { USERS_COLLECTION } from '@/utils/services/collections'

interface IInventoryContextData {
  inventory: IPlayerInventory | null
  resolvedInventory: {
    index: number
    itemId: string | null
    quantity: number
    item: AnyItem | null
  }[]
  resolvedForge: {
    index: number
    itemId: string | null
    quantity: number
    position: { x: number; y: number }
    originalSlotIndex: number | null
    item: AnyItem | null
  }[]
  equipment: IPlayerEquipment | null
  isLoading: boolean

  addItem: (itemId: string, quantity: number) => Promise<void>
  removeItem: (slotIndex: number) => Promise<void>
  moveItem: (fromIndex: number, toIndex: number) => Promise<void>
  equipItem: (
    slotIndex: number,
    slotType: keyof IPlayerEquipment
  ) => Promise<void>
  unequipItem: (slotType: keyof IPlayerEquipment) => Promise<void>

  // Funções para o forge
  moveItemToForge: (
    slotIndex: number,
    forgeSlotIndex: number,
    position: { x: number; y: number }
  ) => Promise<void>
  moveItemInForge: (
    forgeSlotIndex: number,
    newPosition: { x: number; y: number }
  ) => Promise<void>
  returnItemFromForge: (
    forgeSlotIndex: number,
    targetSlotIndex: number
  ) => Promise<void>
  removeItemFromForge: (forgeSlotIndex: number) => Promise<void>
  resetForge: () => Promise<void>

  // Utilitários
  canAddToForge: () => boolean
  getForgeSlotByOriginalIndex: (originalSlotIndex: number) => ForgeSlot | null
  debugInventoryState: () => void
}

export const InventoryContext = createContext<IInventoryContextData>(
  {} as IInventoryContextData
)

export const InventoryProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const { playerProfile } = useAuth()
  const [inventory, setInventory] = useState<IPlayerInventory | null>(null)
  const [resolvedInventory, setResolvedInventory] = useState<
    {
      index: number
      itemId: string | null
      quantity: number
      item: AnyItem | null
    }[]
  >([])
  const [resolvedForge, setResolvedForge] = useState<
    {
      index: number
      itemId: string | null
      quantity: number
      position: { x: number; y: number }
      originalSlotIndex: number | null
      item: AnyItem | null
    }[]
  >([])
  const [isLoading, setIsLoading] = useState(false)
  const inventoryUnsubscribeRef = useRef<Unsubscribe | null>(null)

  // Dicionário global de itens
  const itemsDict = React.useMemo(() => {
    // Para simplificar, usamos uma fonte estática
    const dict: ItemDictionary = {}
    GAME_RESOURCES.forEach((item) => {
      dict[item.id] = item
    })
    return dict
  }, [])

  const userId = playerProfile?.id || null

  useEffect(() => {
    // Limpar o ouvinte anterior, se houver
    if (inventoryUnsubscribeRef.current) {
      inventoryUnsubscribeRef.current()
      inventoryUnsubscribeRef.current = null
    }

    if (!userId) {
      setInventory(null)
      setResolvedInventory([])
      setResolvedForge([])
      return
    }

    // Ouve as mudanças no inventário em tempo real
    const invRef = ref(db, `${USERS_COLLECTION}/${userId}/inventory`)
    const unsubscribe = onValue(
      invRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val() as IPlayerInventory

          // Garante que o inventário tenha uma estrutura válida
          const validInventory = inventoryService.ensureValidInventory(data)

          setInventory(validInventory)
          setResolvedInventory(
            inventoryService.resolveInventory(validInventory, itemsDict)
          )
          setResolvedForge(
            inventoryService.resolveForge(validInventory, itemsDict)
          )
        } else {
          setInventory(null)
          setResolvedInventory([])
          setResolvedForge([])
        }
      },
      (error) => {
        console.error('Erro ao ler o inventário do Firebase:', error)
      }
    )

    inventoryUnsubscribeRef.current = unsubscribe

    return () => {
      if (inventoryUnsubscribeRef.current) {
        inventoryUnsubscribeRef.current()
        inventoryUnsubscribeRef.current = null
      }
    }
  }, [userId, itemsDict])

  // Função para verificar se pode adicionar mais itens na forja
  const canAddToForge = useCallback(() => {
    // Verifica se há slots vazios (sem itemId ou com itemId null)
    return resolvedForge.some((slot) => !slot.itemId)
  }, [resolvedForge])

  // Função para obter um slot da forja pelo índice original
  const getForgeSlotByOriginalIndex = useCallback(
    (originalSlotIndex: number) => {
      return (
        resolvedForge.find(
          (slot) => slot.originalSlotIndex === originalSlotIndex && slot.itemId
        ) || null
      )
    },
    [resolvedForge]
  )

  // Função de debug para diagnosticar problemas de renderização
  const debugInventoryState = useCallback(() => {
    console.log('=== INVENTORY DEBUG ===')
    console.log('Resolved Inventory:', resolvedInventory)
    console.log('Resolved Forge:', resolvedForge)

    // Verifica itens que estão na forja
    resolvedForge.forEach((forgeSlot) => {
      if (forgeSlot.itemId && forgeSlot.originalSlotIndex) {
        const originalSlot = resolvedInventory.find(
          (s) => s.index === forgeSlot.originalSlotIndex
        )
        console.log(`Forge slot ${forgeSlot.index}:`, {
          itemId: forgeSlot.itemId,
          originalSlotIndex: forgeSlot.originalSlotIndex,
          originalSlotQuantity: originalSlot?.quantity ?? 0,
          originalSlotItemId: originalSlot?.itemId
        })
      }
    })

    // Verifica slots do inventário
    resolvedInventory.forEach((slot) => {
      console.log(`Inventory slot ${slot.index}:`, {
        itemId: slot.itemId,
        quantity: slot.quantity,
        hasItem: !!slot.itemId && slot.quantity > 0
      })
    })
    console.log('=== END DEBUG ===')
  }, [resolvedInventory, resolvedForge])

  // Função para mover item para o forge
  const moveItemToForge = useCallback(
    async (
      slotIndex: number,
      forgeSlotIndex: number,
      position: { x: number; y: number }
    ) => {
      if (!userId || !inventory) return

      try {
        const updatedInventory = await inventoryService.moveItemToForge(
          userId,
          inventory,
          slotIndex,
          forgeSlotIndex,
          position
        )
        setInventory(updatedInventory)
      } catch (error) {
        console.error('Erro ao mover item para a forja:', error)
      }
    },
    [userId, inventory]
  )

  // Função para mover item dentro do forge
  const moveItemInForge = useCallback(
    async (forgeSlotIndex: number, newPosition: { x: number; y: number }) => {
      if (!userId || !inventory) return

      try {
        const updatedInventory = await inventoryService.moveItemInForge(
          userId,
          inventory,
          forgeSlotIndex,
          newPosition
        )
        setInventory(updatedInventory)
      } catch (error) {
        console.error('Erro ao mover item na forja:', error)
      }
    },
    [userId, inventory]
  )

  // Função para retornar item do forge para o inventário
  const returnItemFromForge = useCallback(
    async (forgeSlotIndex: number, targetSlotIndex: number) => {
      if (!userId || !inventory) return

      try {
        const updatedInventory = await inventoryService.returnItemFromForge(
          userId,
          inventory,
          forgeSlotIndex,
          targetSlotIndex
        )
        setInventory(updatedInventory)
      } catch (error) {
        console.error('Erro ao retornar item da forja:', error)
      }
    },
    [userId, inventory]
  )

  // Função para remover item do forge
  const removeItemFromForge = useCallback(
    async (forgeSlotIndex: number) => {
      if (!userId || !inventory) return

      try {
        const updatedInventory = await inventoryService.removeItemFromForge(
          userId,
          inventory,
          forgeSlotIndex
        )
        setInventory(updatedInventory)
      } catch (error) {
        console.error('Erro ao remover item da forja:', error)
      }
    },
    [userId, inventory]
  )

  // Função para resetar o forge
  const resetForge = useCallback(async () => {
    if (!userId || !inventory) return

    try {
      const updatedInventory = await inventoryService.resetForge(
        userId,
        inventory
      )
      setInventory(updatedInventory)
    } catch (error) {
      console.error('Erro ao resetar forja:', error)
    }
  }, [userId, inventory])

  const addItem = useCallback(
    async (itemId: string, quantity: number) => {
      if (!userId || !inventory) return
      setIsLoading(true)
      try {
        const updatedInventory = await inventoryService.addItem(
          userId,
          inventory,
          itemId,
          quantity
        )
        setInventory(updatedInventory)
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    },
    [userId, inventory]
  )

  const removeItem = useCallback(
    async (slotIndex: number) => {
      if (!userId || !inventory) return
      setIsLoading(true)
      try {
        const updatedInventory = await inventoryService.removeItem(
          userId,
          inventory,
          slotIndex
        )
        setInventory(updatedInventory)
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    },
    [userId, inventory]
  )

  const moveItem = useCallback(
    async (fromIndex: number, toIndex: number) => {
      if (!userId || !inventory) return
      setIsLoading(true)
      try {
        const updatedInventory = await inventoryService.moveItem(
          userId,
          inventory,
          fromIndex,
          toIndex
        )
        setInventory(updatedInventory)
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    },
    [userId, inventory]
  )

  const equipItem = useCallback(
    async (slotIndex: number, slotType: keyof IPlayerEquipment) => {
      if (!userId || !inventory) return
      setIsLoading(true)
      try {
        await inventoryService.equipItem(
          userId,
          inventory,
          inventory.equipment,
          slotIndex,
          slotType
        )
        // O serviço equipItem não retorna o inventário atualizado, então não precisamos atualizar o estado
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    },
    [userId, inventory]
  )

  const unequipItem = useCallback(
    async (slotType: keyof IPlayerEquipment) => {
      if (!userId || !inventory) return
      setIsLoading(true)
      try {
        await inventoryService.unequipItem(
          userId,
          inventory,
          inventory.equipment,
          slotType
        )
        // O serviço unequipItem não retorna o inventário atualizado, então não precisamos atualizar o estado
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    },
    [userId, inventory]
  )

  const value: IInventoryContextData = {
    inventory,
    resolvedInventory,
    resolvedForge,
    equipment: inventory?.equipment || null,
    isLoading,
    addItem,
    removeItem,
    moveItem,
    equipItem,
    unequipItem,
    moveItemToForge,
    moveItemInForge,
    returnItemFromForge,
    removeItemFromForge,
    resetForge,
    canAddToForge,
    getForgeSlotByOriginalIndex,
    debugInventoryState
  }

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  const context = useContext(InventoryContext)
  if (!context) {
    throw new Error('useInventory deve ser usado dentro de InventoryProvider')
  }
  return context
}
