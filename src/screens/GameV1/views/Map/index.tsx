import { useState, useEffect, useRef, useCallback } from 'react'

import * as S from './styles'

import Spawn, { ISpawn, SpawnType } from '@/components/game/Spawn'
import { GAME_MAP_CONFIG } from '@/utils/constants/game'
import { useInventory } from '@/contexts/InventoryProvider'

const MapView = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<ISpawn[]>([])

  const { addItem, isLoading } = useInventory()

  const NUMBER_OF_ITEMS = 20

  const getRandomSpawnType = (): SpawnType => {
    const totalWeight = Object.values(GAME_MAP_CONFIG).reduce(
      (sum, cfg) => sum + cfg.spawnRate,
      0
    )
    let randomNum = Math.random() * totalWeight

    for (const [type, cfg] of Object.entries(GAME_MAP_CONFIG)) {
      if (randomNum < cfg.spawnRate) {
        return type as SpawnType
      }
      randomNum -= cfg.spawnRate
    }

    return 'rock_01'
  }

  const handleCollectItem = useCallback(
    async (type: SpawnType, index: number) => {
      const { resourceDropId } = GAME_MAP_CONFIG[type]
      if (!resourceDropId) return

      await addItem(resourceDropId, 1)

      const newItems = items.filter((_, i) => i !== index)
      const newItem = createRandomSpawn()

      if (newItem) {
        setItems([...newItems, newItem])
      } else {
        setItems(newItems)
      }
    },
    [items, addItem]
  )

  const createRandomSpawn = (): ISpawn | null => {
    if (!mapRef.current) return null

    const { clientWidth, clientHeight } = mapRef.current
    let newItem: ISpawn | null = null
    let hasOverlap = true
    let attempts = 0

    do {
      const type = getRandomSpawnType()
      const { size } = GAME_MAP_CONFIG[type]

      const randomTop = Math.random() * (clientHeight - size)
      const randomLeft = Math.random() * (clientWidth - size)

      newItem = {
        top: randomTop,
        left: randomLeft,
        size,
        type
      }

      hasOverlap = items.some(
        (existingItem) =>
          newItem!.left < existingItem.left + existingItem.size &&
          newItem!.left + newItem!.size > existingItem.left &&
          newItem!.top < existingItem.top + existingItem.size &&
          newItem!.top + newItem!.size > existingItem.top
      )
      attempts++
    } while (hasOverlap && attempts < 100)

    return !hasOverlap ? newItem : null
  }

  useEffect(() => {
    if (!mapRef.current) return

    const { clientWidth, clientHeight } = mapRef.current
    const newItems: ISpawn[] = []

    const isOverlapping = (newItem: ISpawn, existingItems: ISpawn[]) => {
      return existingItems.some(
        (existingItem) =>
          newItem.left < existingItem.left + existingItem.size &&
          newItem.left + newItem.size > existingItem.left &&
          newItem.top < existingItem.top + existingItem.size &&
          newItem.top + newItem.size > existingItem.top
      )
    }

    for (let i = 0; i < NUMBER_OF_ITEMS; i++) {
      let newItem: ISpawn
      let hasOverlap = true
      let attempts = 0

      do {
        const type = getRandomSpawnType()
        const { size } = GAME_MAP_CONFIG[type]

        const randomTop = Math.random() * (clientHeight - size)
        const randomLeft = Math.random() * (clientWidth - size)

        newItem = {
          top: randomTop,
          left: randomLeft,
          size,
          type
        }

        hasOverlap = isOverlapping(newItem, newItems)
        attempts++
      } while (hasOverlap && attempts < 100)

      if (!hasOverlap) newItems.push(newItem)
    }

    setItems(newItems)
  }, [])

  return (
    <S.MapView ref={mapRef}>
      {items.map((item, index) => (
        <Spawn
          key={`${item.type}-${index}`}
          {...item}
          onClick={() => handleCollectItem(item.type, index)}
          disabled={isLoading}
        />
      ))}
    </S.MapView>
  )
}

export default MapView
