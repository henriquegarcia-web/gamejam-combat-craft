import { useMemo } from 'react'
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

import { AnyItem } from '@/utils'

interface ISlot {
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

const Slot = ({ item, quantity = 0, slotKind, disabled = false }: ISlot) => {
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
    <S.Slot>
      {!!item ? (
        <S.SlotActive
          url="/assets/panel_grey_bolts_dark.png"
          disabled={disabled}
        >
          {itemDisplay}
          {slotKind === 'inventory' && quantity > 1 && (
            <S.QuantityBadge>{quantity}</S.QuantityBadge>
          )}
        </S.SlotActive>
      ) : (
        <S.SlotPlaceholder
          url="/assets/panel_grey_bolts_dark.png"
          disabled={disabled}
        >
          {slotIcon}
        </S.SlotPlaceholder>
      )}
    </S.Slot>
  )
}

export default Slot
