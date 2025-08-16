import * as S from './styles'

import { PlayerStats, Slot } from '@/components'
import { useAuth } from '@/contexts/AuthProvider'

interface IInventoryView {}

const InventoryView = ({}: IInventoryView) => {
  const { playerProfile } = useAuth()

  const playerStats = playerProfile?.stats

  const inventorySlots = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
  ]

  if (!playerStats) return <>Carregando conteúdo...</>

  return (
    <S.InventoryView>
      <S.InventoryStatsWrapper url="/assets/panel_grey_bolts_detail_a.png">
        <PlayerStats type="health" value={playerStats.health} />
        <PlayerStats type="agility" value={playerStats.agility} />
        <PlayerStats type="luck" value={playerStats.luck} />
        <PlayerStats type="attack" value={playerStats.attack} />
        <PlayerStats type="defense" value={playerStats.defense} />
      </S.InventoryStatsWrapper>

      <S.InventoryEquipmentWrapper url="/assets/panel_grey_bolts_detail_a.png">
        <S.EquipmentPrimary>
          <Slot type="equipment" equipmentType="helmet" />
          <Slot type="equipment" equipmentType="armor" />
          <Slot type="equipment" equipmentType="boots" />
        </S.EquipmentPrimary>
        <S.EquipmentCenter>
          <img src="/assets/inventory/player_silhouette.png" alt="" />
        </S.EquipmentCenter>
        <S.EquipmentSecondary>
          <Slot type="weapon" weaponType="weapon" />
          <Slot type="weapon" weaponType="shield" />
          <Slot type="weapon" weaponType="amulet" />
        </S.EquipmentSecondary>
      </S.InventoryEquipmentWrapper>

      <S.InventoryWrapper url="/assets/panel_grey_bolts_detail_a.png">
        {inventorySlots.map((item, index) => (
          <Slot
            key={`slot-${item}`}
            type="material"
            itemId={index === 0 ? item.toString() : undefined}
          />
        ))}
      </S.InventoryWrapper>

      <S.InventoryForgeWrapper url="/assets/panel_border_grey_detail.png">
        <S.InventoryForgeBackdrop />
        <S.InventoryForgeContent></S.InventoryForgeContent>
      </S.InventoryForgeWrapper>
    </S.InventoryView>
  )
}

export default InventoryView
