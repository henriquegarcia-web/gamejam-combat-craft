import { useMemo, useState, DragEvent } from 'react'
import * as S from './styles'

import {
  GiCrossedSwords,
  GiVisoredHelm,
  GiRing,
  GiBreastplate,
  GiSwapBag,
  GiLegArmor,
  GiShield
} from 'react-icons/gi'

import { AnyItem, Tier, ArtifactKind } from '@/utils'
import { useInventory } from '@/contexts/InventoryProvider'

interface ISlot {
  index: number
  item: AnyItem | null
  quantity?: number
  slotKind:
    | 'weapon'
    | 'shield'
    | 'amulet'
    | 'helmet'
    | 'armor'
    | 'boots'
    | 'inventory'
  disabled?: boolean
}

const Slot = ({
  index,
  item,
  quantity = 0,
  slotKind,
  disabled = false
}: ISlot) => {
  const {
    moveItem,
    isLoading,
    isItemInForge,
    returnItemFromForge,
    getForgeSlotByOriginalIndex
  } = useInventory()
  const [isDragOver, setIsDragOver] = useState(false)

  // Verifica se o item está no forge
  const isInForge = slotKind === 'inventory' ? isItemInForge(index) : false

  const handleDragStart = (e: DragEvent<HTMLButtonElement>) => {
    if (!item || isInForge) return
    // Armazena o índice do slot de origem e o tipo
    e.dataTransfer.setData(
      'application/json',
      JSON.stringify({ index, type: 'inventory' })
    )
    e.dataTransfer.effectAllowed = 'move'
  }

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

    const data = e.dataTransfer.getData('application/json')
    if (!data) return

    try {
      const { index: fromIndex, type, forgeSlotIndex } = JSON.parse(data)

      if (type === 'inventory') {
        // Item do inventário sendo movido para outro slot
        if (fromIndex !== index) {
          moveItem(fromIndex, index)
        }
      } else if (type === 'forge') {
        // Item da forja sendo retornado para o inventário
        if (forgeSlotIndex) {
          // Retorna o item da forja para este slot específico
          returnItemFromForge(forgeSlotIndex, index)
        }
      }
    } catch (error) {
      console.error('Falha ao processar o drop do item:', error)
    }
  }

  const slotIcon = useMemo(() => {
    switch (slotKind) {
      case 'weapon':
        return <GiCrossedSwords />
      case 'shield':
        return <GiShield />
      case 'amulet':
        return <GiRing />
      case 'helmet':
        return <GiVisoredHelm />
      case 'armor':
        return <GiBreastplate />
      case 'boots':
        return <GiLegArmor />
      default:
        return <GiSwapBag />
    }
  }, [slotKind])

  const itemDisplay = useMemo(() => {
    if (!item) return null
    return item.display.assetUrl ? (
      <img src={item.display.assetUrl} alt={item.nome} />
    ) : item.display.icon ? (
      item.display.icon
    ) : null
  }, [item])

  return (
    <S.Slot
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {!!item && !isInForge ? (
        <S.SlotActive
          $url="/assets/panel_grey_bolts_dark.png"
          disabled={disabled || isLoading}
          draggable
          onDragStart={handleDragStart}
        >
          {itemDisplay}
          {slotKind === 'inventory' && quantity > 1 && (
            <S.QuantityBadge>{quantity}</S.QuantityBadge>
          )}
        </S.SlotActive>
      ) : (
        <S.SlotPlaceholder
          $url="/assets/panel_grey_bolts_dark.png"
          disabled={disabled || isLoading}
          $isDragOver={isDragOver}
        >
          {slotIcon}
        </S.SlotPlaceholder>
      )}
    </S.Slot>
  )
}

export default Slot
