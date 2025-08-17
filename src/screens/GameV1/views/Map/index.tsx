import { useState, useEffect, useRef } from 'react'

import * as S from './styles'

import { Spawn } from '@/components'
import { ISpawn, SpawnType } from '@/components/game/Spawn'

const SPAWN_RATES: Record<SpawnType, number> = {
  wood_01: 25,
  wood_02: 20,
  rock_01: 20,
  rock_02: 15,
  metal: 10,
  gold: 5,
  cristal: 5
}

// 🔥 Novo: tamanhos diferentes por tipo
const ITEM_SIZES: Record<SpawnType, number> = {
  wood_01: 60,
  wood_02: 85,
  rock_01: 60,
  rock_02: 45,
  metal: 55,
  gold: 55,
  cristal: 55
}

const MapView = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<ISpawn[]>([])

  const NUMBER_OF_ITEMS = 20

  const getRandomSpawnType = (): SpawnType => {
    const totalWeight = Object.values(SPAWN_RATES).reduce(
      (sum, weight) => sum + weight,
      0
    )
    let randomNum = Math.random() * totalWeight

    for (const type in SPAWN_RATES) {
      const weight = SPAWN_RATES[type as SpawnType]
      if (randomNum < weight) {
        return type as SpawnType
      }
      randomNum -= weight
    }

    return 'rock_01'
  }

  useEffect(() => {
    if (!mapRef.current) return

    const { clientWidth, clientHeight } = mapRef.current
    const newItems: ISpawn[] = []

    const isOverlapping = (newItem: ISpawn, existingItems: ISpawn[]) => {
      for (const existingItem of existingItems) {
        if (
          newItem.left < existingItem.left + existingItem.size &&
          newItem.left + newItem.size > existingItem.left &&
          newItem.top < existingItem.top + existingItem.size &&
          newItem.top + newItem.size > existingItem.top
        ) {
          return true
        }
      }
      return false
    }

    for (let i = 0; i < NUMBER_OF_ITEMS; i++) {
      let newItem: ISpawn
      let hasOverlap = true
      let attempts = 0

      do {
        const type = getRandomSpawnType()
        const size = ITEM_SIZES[type] // tamanho dinâmico por tipo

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

      if (!hasOverlap) {
        newItems.push(newItem)
      }
    }

    setItems(newItems)
  }, [])

  return (
    <S.MapView ref={mapRef}>
      {items.map((item, index) => (
        <Spawn
          key={`${item.type}-${index}`}
          top={item.top}
          left={item.left}
          size={item.size}
          type={item.type}
        />
      ))}
    </S.MapView>
  )
}

export default MapView
