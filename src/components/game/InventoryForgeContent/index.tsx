import React, { useState, DragEvent, useRef } from 'react'
import * as S from './styles'
import { useInventory } from '@/contexts/InventoryProvider'
import { ForgeItem } from '@/utils'

interface IInventoryForgeContent {}

const InventoryForgeContent = ({}: IInventoryForgeContent) => {
  const {
    forgeItems,
    moveItemToForge,
    moveItemInForge,
    checkForgeCollision,
    returnItemFromForge
  } = useInventory()
  const [isDragOver, setIsDragOver] = useState(false)
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null)
  const forgeRef = useRef<HTMLDivElement>(null)

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)

    if (!forgeRef.current) return

    const data = e.dataTransfer.getData('application/json')
    if (!data) return

    try {
      const { index: slotIndex, type } = JSON.parse(data)

      if (type === 'inventory') {
        // Item do inventário sendo movido para o forge
        const rect = forgeRef.current.getBoundingClientRect()
        const position = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        }

        // Move o item para o forge
        moveItemToForge(slotIndex, position)
      } else if (type === 'forge' && draggedItemId) {
        // Item do forge sendo reposicionado
        const rect = forgeRef.current.getBoundingClientRect()
        const position = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        }

        // Move o item para a nova posição
        moveItemInForge(draggedItemId, position)

        // Verifica colisão
        checkForgeCollision(draggedItemId, position)

        setDraggedItemId(null)
      }
    } catch (error) {
      console.error('Falha ao processar o drop do item no forge:', error)
    }
  }

  const handleForgeItemDragStart = (
    e: DragEvent<HTMLDivElement>,
    itemId: string
  ) => {
    setDraggedItemId(itemId)
    e.dataTransfer.setData(
      'application/json',
      JSON.stringify({ itemId, type: 'forge' })
    )
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleForgeItemDragEnd = () => {
    setDraggedItemId(null)
  }

  const handleForgeItemDoubleClick = (itemId: string) => {
    // Duplo clique retorna o item para o inventário
    returnItemFromForge(itemId)
  }

  const renderForgeItem = (forgeItem: ForgeItem) => {
    const { item } = forgeItem
    const itemDisplay = item.display.assetUrl ? (
      <img src={item.display.assetUrl} alt={item.nome} />
    ) : item.display.icon ? (
      item.display.icon
    ) : null

    return (
      <S.ForgeItem
        key={forgeItem.id}
        style={{
          left: forgeItem.position.x,
          top: forgeItem.position.y
        }}
        draggable
        onDragStart={(e) => handleForgeItemDragStart(e, forgeItem.id)}
        onDragEnd={handleForgeItemDragEnd}
        onDoubleClick={() => handleForgeItemDoubleClick(forgeItem.id)}
      >
        {itemDisplay}
      </S.ForgeItem>
    )
  }

  return (
    <S.InventoryForgeContent
      ref={forgeRef}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      $isDragOver={isDragOver}
    >
      {forgeItems.map(renderForgeItem)}
    </S.InventoryForgeContent>
  )
}

export default InventoryForgeContent
