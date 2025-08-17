import { useState, useEffect, useRef } from 'react'

import * as S from './styles'

import Spawn, { ISpawn, SpawnType } from '@/components/game/Spawn'
import { GAME_MAP_CONFIG } from '@/utils/constants/game'

const MapView = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<ISpawn[]>([])

  const NUMBER_OF_ITEMS = 20

  // Função de spawn aleatório com pesos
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
        <Spawn key={`${item.type}-${index}`} {...item} />
      ))}
    </S.MapView>
  )
}

export default MapView
