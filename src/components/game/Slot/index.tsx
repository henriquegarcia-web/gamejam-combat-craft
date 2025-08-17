import { useMemo } from 'react'
import * as S from './styles'

import {
  GiCrossedSwords,
  GiVisoredHelm,
  GiRing,
  GiBreastplate,
  GiSwapBag,
  GiPotionBall,
  GiLegArmor,
  GiShield
} from 'react-icons/gi'

import { AnyItem, Tier, ArtifactKind } from '@/utils'

interface ISlot {
  item: AnyItem | null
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

const Slot = ({ item, slotKind, disabled = false }: ISlot) => {
  const itemIcon = useMemo(() => {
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

  return (
    <S.Slot>
      {!!item ? (
        <S.SlotActive
          url="/assets/panel_grey_bolts_dark.png"
          disabled={disabled}
        >
          <img src="/assets/inventory/slot_active.png" alt="" />
        </S.SlotActive>
      ) : (
        <S.SlotPlaceholder
          url="/assets/panel_grey_bolts_dark.png"
          disabled={disabled}
        >
          {itemIcon}
        </S.SlotPlaceholder>
      )}
    </S.Slot>
  )
}

export default Slot
