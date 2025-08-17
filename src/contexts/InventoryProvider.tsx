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

  addItem: (itemId: string, quantity: number) => Promise<void>
  removeItem: (slotIndex: number) => Promise<void>
  moveItem: (fromIndex: number, toIndex: number) => Promise<void>
  equipItem: (
    slotIndex: number,
    slotType: keyof IPlayerEquipment
  ) => Promise<void>
  unequipItem: (slotType: keyof IPlayerEquipment) => Promise<void>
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
        } else {
          setInventory(null)
          setResolvedInventory([])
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
    addItem,
    removeItem,
    moveItem,
    equipItem,
    unequipItem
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
