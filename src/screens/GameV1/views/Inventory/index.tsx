import * as S from './styles'

import { PlayerStats, Slot } from '@/components'
import { useAuth } from '@/contexts/AuthProvider'
import { useInventory } from '@/contexts/InventoryProvider'

interface IInventoryView {}

const InventoryView = ({}: IInventoryView) => {
  const { playerProfile } = useAuth()
  const { resolvedInventory, equipment } = useInventory()

  const playerStats = playerProfile?.stats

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
          <Slot
            slotKind="helmet"
            item={
              equipment?.helmet
                ? resolvedInventory.find((s) => s.itemId === equipment.helmet)
                    ?.item || null
                : null
            }
            disabled
          />
          <Slot
            slotKind="armor"
            item={
              equipment?.armor
                ? resolvedInventory.find((s) => s.itemId === equipment.armor)
                    ?.item || null
                : null
            }
          />
          <Slot
            slotKind="boots"
            item={
              equipment?.boots
                ? resolvedInventory.find((s) => s.itemId === equipment.boots)
                    ?.item || null
                : null
            }
            disabled
          />
        </S.EquipmentPrimary>
        <S.EquipmentCenter>
          <img src="/assets/inventory/player_silhouette.png" alt="" />
        </S.EquipmentCenter>
        <S.EquipmentSecondary>
          <Slot
            slotKind="weapon"
            item={
              equipment?.weapon
                ? resolvedInventory.find((s) => s.itemId === equipment.weapon)
                    ?.item || null
                : null
            }
          />
          <Slot
            slotKind="shield"
            item={
              equipment?.shield
                ? resolvedInventory.find((s) => s.itemId === equipment.shield)
                    ?.item || null
                : null
            }
            disabled
          />
          <Slot
            slotKind="amulet"
            item={
              equipment?.amulet
                ? resolvedInventory.find((s) => s.itemId === equipment.amulet)
                    ?.item || null
                : null
            }
          />
        </S.EquipmentSecondary>
      </S.InventoryEquipmentWrapper>

      <S.InventoryWrapper url="/assets/panel_grey_bolts_detail_a.png">
        {resolvedInventory.map((slot) => (
          <Slot
            key={`slot-${slot.index}`}
            slotKind="inventory"
            item={slot.item}
            quantity={slot.quantity}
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
