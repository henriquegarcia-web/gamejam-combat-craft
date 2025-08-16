import { useMemo } from 'react'

import * as S from './styles'
import {
  GiCrossedSwords,
  GiVisoredHelm,
  GiAxeSword,
  GiRing,
  GiBreastplate,
  GiSwapBag,
  GiLegArmor,
  GiPotionBall,
  GiShield
} from 'react-icons/gi'

import { EquipmentType, SlotType, WeaponType } from '@/utils'

interface ISlot {
  type: SlotType
  weaponType?: WeaponType
  equipmentType?: EquipmentType
  itemId?: string
}

const Slot = ({ type, weaponType, equipmentType, itemId }: ISlot) => {
  const slotPlaceholderIcon = useMemo(() => {
    if (type === 'weapon' && !weaponType) return null
    if (type === 'equipment' && !equipmentType) return null

    switch (type) {
      case 'weapon':
        switch (weaponType) {
          case 'weapon':
            return <GiCrossedSwords />
          case 'shield':
            return <GiShield />
          case 'amulet':
            return <GiRing />
          default:
            return <GiSwapBag />
        }
      case 'equipment':
        switch (equipmentType) {
          case 'helmet':
            return <GiVisoredHelm />
          case 'armor':
            return <GiBreastplate />
          case 'boots':
            return <GiLegArmor />
          default:
            return <GiSwapBag />
        }
      case 'consumable':
        return <GiPotionBall />
      case 'material':
        return <GiSwapBag />

      default:
        return <GiSwapBag />
    }
  }, [type, weaponType, equipmentType])

  return (
    <S.Slot>
      {!!itemId ? (
        <S.SlotActive url="/assets/panel_grey_bolts_dark.png">
          <img src="/assets/inventory/slot_active.png" alt="" />
        </S.SlotActive>
      ) : (
        <S.SlotPlaceholder url="/assets/panel_grey_bolts_dark.png">
          {slotPlaceholderIcon}
        </S.SlotPlaceholder>
      )}
    </S.Slot>
  )
}

export default Slot
