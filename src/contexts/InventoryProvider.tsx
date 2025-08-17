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
  ForgeItem,
  db,
  GAME_RESOURCES,
  CraftingRecipe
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
  equipment: IPlayerEquipment | null
  isLoading: boolean
  // Novas propriedades para o forge
  forgeItems: ForgeItem[]
  isItemInForge: (slotIndex: number) => boolean

  addItem: (itemId: string, quantity: number) => Promise<void>
  removeItem: (slotIndex: number) => Promise<void>
  moveItem: (fromIndex: number, toIndex: number) => Promise<void>
  equipItem: (
    slotIndex: number,
    slotType: keyof IPlayerEquipment
  ) => Promise<void>
  unequipItem: (slotType: keyof IPlayerEquipment) => Promise<void>
  // Novas funções para o forge
  moveItemToForge: (
    slotIndex: number,
    position: { x: number; y: number }
  ) => void
  moveItemInForge: (
    itemId: string,
    newPosition: { x: number; y: number }
  ) => void
  removeItemFromForge: (itemId: string) => void
  returnItemFromForge: (itemId: string) => void
  checkForgeCollision: (
    itemId: string,
    position: { x: number; y: number }
  ) => void
  resetForge: () => void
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
  const [isLoading, setIsLoading] = useState(false)
  const [forgeItems, setForgeItems] = useState<ForgeItem[]>([])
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
      setForgeItems([])
      return
    }

    // Ouve as mudanças no inventário em tempo real
    const invRef = ref(db, `${USERS_COLLECTION}/${userId}/inventory`)
    const unsubscribe = onValue(
      invRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val() as IPlayerInventory
          setInventory(data)
          setResolvedInventory(
            inventoryService.resolveInventory(data, itemsDict)
          )
          // NÃO resetamos o forgeItems aqui para manter os itens no forge
        } else {
          setInventory(null)
          setResolvedInventory([])
          // Só resetamos o forgeItems se não houver inventário
          setForgeItems([])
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

  // Função para verificar se um item está no forge
  const isItemInForge = useCallback(
    (slotIndex: number) => {
      return forgeItems.some((item) => item.originalSlotIndex === slotIndex)
    },
    [forgeItems]
  )

  // Função para mover item para o forge
  const moveItemToForge = useCallback(
    (slotIndex: number, position: { x: number; y: number }) => {
      // Verifica se o item já está no forge
      if (isItemInForge(slotIndex)) return

      const slot = resolvedInventory.find((s) => s.index === slotIndex)
      if (!slot || !slot.item) return

      const newForgeItem: ForgeItem = {
        id: `forge-${Date.now()}-${Math.random()}`,
        item: slot.item,
        position,
        originalSlotIndex: slotIndex
      }

      setForgeItems((prev) => [...prev, newForgeItem])
    },
    [resolvedInventory, isItemInForge]
  )

  // Função para mover item dentro do forge
  const moveItemInForge = useCallback(
    (itemId: string, newPosition: { x: number; y: number }) => {
      setForgeItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, position: newPosition } : item
        )
      )
    },
    []
  )

  // Função para retornar item do forge para o inventário
  const returnItemFromForge = useCallback((itemId: string) => {
    setForgeItems((prev) => prev.filter((item) => item.id !== itemId))
  }, [])

  // Função para remover item do forge
  const removeItemFromForge = useCallback((itemId: string) => {
    setForgeItems((prev) => prev.filter((item) => item.id !== itemId))
  }, [])

  // Função para verificar colisão entre itens no forge
  const checkForgeCollision = useCallback(
    (itemId: string, position: { x: number; y: number }) => {
      const collidingItems = forgeItems.filter(
        (item) =>
          item.id !== itemId &&
          Math.abs(item.position.x - position.x) < 50 &&
          Math.abs(item.position.y - position.y) < 50
      )

      if (collidingItems.length > 0) {
        console.log('Colisão detectada no forge entre itens:', {
          movedItem: forgeItems.find((item) => item.id === itemId)?.item.nome,
          collidingItems: collidingItems.map((item) => item.item.nome)
        })
      }
    },
    [forgeItems]
  )

  // Função para resetar o forge (retornar itens para seus slots originais)
  const resetForge = useCallback(() => {
    setForgeItems([])
  }, [])

  const addItem = useCallback(
    async (itemId: string, quantity: number) => {
      if (!userId || !inventory) return
      setIsLoading(true)
      try {
        await inventoryService.addItem(userId, inventory, itemId, quantity)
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
        await inventoryService.removeItem(userId, inventory, slotIndex)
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
        await inventoryService.moveItem(userId, inventory, fromIndex, toIndex)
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
    equipment: inventory?.equipment || null,
    isLoading,
    forgeItems,
    isItemInForge,
    addItem,
    removeItem,
    moveItem,
    equipItem,
    unequipItem,
    moveItemToForge,
    moveItemInForge,
    removeItemFromForge,
    checkForgeCollision,
    resetForge,
    returnItemFromForge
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
