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
          <Slot slotKind="helmet" item={null} disabled />
          <Slot slotKind="armor" item={null} />
          <Slot slotKind="boots" item={null} disabled />
        </S.EquipmentPrimary>
        <S.EquipmentCenter>
          <img src="/assets/inventory/player_silhouette.png" alt="" />
        </S.EquipmentCenter>
        <S.EquipmentSecondary>
          <Slot slotKind="weapon" item={null} />
          <Slot slotKind="shield" item={null} disabled />
          <Slot slotKind="amulet" item={null} />
        </S.EquipmentSecondary>
      </S.InventoryEquipmentWrapper>

      <S.InventoryWrapper url="/assets/panel_grey_bolts_detail_a.png">
        {inventorySlots.map((item, index) => (
          <Slot key={`slot-${item}`} slotKind="inventory" item={null} />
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
