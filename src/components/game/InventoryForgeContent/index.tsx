import React, { useState, DragEvent, useRef } from 'react'
import * as S from './styles'
import { useInventory } from '@/contexts/InventoryProvider'
import { ForgeSlot } from '@/utils'

interface IInventoryForgeContent {}

const InventoryForgeContent = ({}: IInventoryForgeContent) => {
  const {
    resolvedForge,
    moveItemToForge,
    moveItemInForge,
    returnItemFromForge,
    canAddToForge
  } = useInventory()
  const [isDragOver, setIsDragOver] = useState(false)
  const [draggedForgeSlotIndex, setDraggedForgeSlotIndex] = useState<
    number | null
  >(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const forgeRef = useRef<HTMLDivElement>(null)

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()

    // Só permite drop se puder adicionar mais itens
    if (!canAddToForge()) {
      e.dataTransfer.dropEffect = 'none'
      return
    }

    e.dataTransfer.dropEffect = 'move'
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
    setErrorMessage(null)

    if (!forgeRef.current) return

    const data = e.dataTransfer.getData('application/json')
    if (!data) return

    try {
      const { index: slotIndex, type } = JSON.parse(data)

      if (type === 'inventory') {
        // Verifica se pode adicionar mais itens na forja
        if (!canAddToForge()) {
          setErrorMessage('Forja cheia! Máximo de 10 itens.')
          console.log('Forja cheia! Máximo de 10 itens.')
          return
        }

        // Encontra um slot vazio na forja
        const emptyForgeSlot = resolvedForge.find((slot) => !slot.itemId)
        if (!emptyForgeSlot) {
          setErrorMessage('Nenhum slot vazio na forja!')
          console.log('Nenhum slot vazio na forja!')
          return
        }

        // Item do inventário sendo movido para o forge
        const rect = forgeRef.current.getBoundingClientRect()
        const position = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        }

        console.log('Moving item to forge:', {
          slotIndex,
          forgeSlotIndex: emptyForgeSlot.index,
          position
        })

        // Move o item para o forge
        await moveItemToForge(slotIndex, emptyForgeSlot.index, position)
        console.log('Item moved to forge successfully')
      } else if (type === 'forge' && draggedForgeSlotIndex) {
        // Item do forge sendo reposicionado
        const rect = forgeRef.current.getBoundingClientRect()
        const position = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        }

        console.log('Moving item in forge:', {
          forgeSlotIndex: draggedForgeSlotIndex,
          newPosition: position
        })

        // Move o item para a nova posição
        await moveItemInForge(draggedForgeSlotIndex, position)
        console.log('Item moved in forge successfully')

        setDraggedForgeSlotIndex(null)
      }
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Erro desconhecido'
      setErrorMessage(`Falha ao processar o drop: ${errorMsg}`)
      console.error('Falha ao processar o drop do item no forge:', error)
    }
  }

  const handleForgeItemDoubleClick = async (forgeSlotIndex: number) => {
    // Duplo clique retorna o item para o inventário (slot original)
    const forgeSlot = resolvedForge.find(
      (slot) => slot.index === forgeSlotIndex
    )
    if (
      forgeSlot &&
      forgeSlot.itemId &&
      forgeSlot.originalSlotIndex &&
      forgeSlot.originalSlotIndex > 0
    ) {
      try {
        setErrorMessage(null)
        console.log('Returning item from forge:', {
          forgeSlotIndex,
          targetSlotIndex: forgeSlot.originalSlotIndex
        })

        await returnItemFromForge(forgeSlotIndex, forgeSlot.originalSlotIndex)
        console.log('Item returned from forge successfully')
      } catch (error) {
        const errorMsg =
          error instanceof Error ? error.message : 'Erro desconhecido'
        setErrorMessage(`Falha ao retornar item: ${errorMsg}`)
        console.error('Erro ao retornar item da forja:', error)
      }
    }
  }

  const handleForgeItemDragStart = (
    e: DragEvent<HTMLDivElement>,
    forgeSlotIndex: number
  ) => {
    setDraggedForgeSlotIndex(forgeSlotIndex)
    e.dataTransfer.setData(
      'application/json',
      JSON.stringify({ forgeSlotIndex, type: 'forge' })
    )
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleForgeItemDragEnd = () => {
    setDraggedForgeSlotIndex(null)
  }

  const renderForgeItem = (forgeSlot: (typeof resolvedForge)[0]) => {
    if (!forgeSlot.itemId || !forgeSlot.item) return null

    const { item } = forgeSlot
    const itemDisplay = item.display.assetUrl ? (
      <img src={item.display.assetUrl} alt={item.nome} />
    ) : item.display.icon ? (
      item.display.icon
    ) : null

    return (
      <S.ForgeItem
        key={forgeSlot.index}
        style={{
          left: forgeSlot.position.x,
          top: forgeSlot.position.y
        }}
        draggable
        onDragStart={(e) => handleForgeItemDragStart(e, forgeSlot.index)}
        onDragEnd={handleForgeItemDragEnd}
        onDoubleClick={() => handleForgeItemDoubleClick(forgeSlot.index)}
        title={`${item.nome} (Slot original: ${forgeSlot.originalSlotIndex})`}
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
      {resolvedForge.map(renderForgeItem)}

      {errorMessage && (
        <S.ForgeErrorMessage>{errorMessage}</S.ForgeErrorMessage>
      )}

      {!canAddToForge() && (
        <S.ForgeFullMessage>
          Forja cheia! Máximo de 10 itens.
        </S.ForgeFullMessage>
      )}
    </S.InventoryForgeContent>
  )
}

export default InventoryForgeContent
