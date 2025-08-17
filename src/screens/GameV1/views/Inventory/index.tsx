import { useEffect } from 'react'
import * as S from './styles'

import { PlayerStats, Slot, InventoryForgeContent } from '@/components'
import { useAuth } from '@/contexts/AuthProvider'
import { useInventory } from '@/contexts/InventoryProvider'

interface IInventoryView {}

const InventoryView = ({}: IInventoryView) => {
  const { playerProfile } = useAuth()
  const {
    resolvedInventory,
    equipment,
    // forgeItems,
    isItemInForge,
    resetForge
  } = useInventory()

  const playerStats = playerProfile?.stats

  // Reset do forge quando sair da view (opcional)
  useEffect(() => {
    return () => {
      // Comentado para permitir que os itens persistam na forja
      // resetForge()
    }
  }, [resetForge])

  if (!playerStats) return <>Carregando conteúdo...</>

  return (
    <S.InventoryView>
      <S.InventoryStatsWrapper $url="/assets/panel_grey_bolts_detail_a.png">
        <PlayerStats type="health" value={playerStats.health} />
        <PlayerStats type="agility" value={playerStats.agility} />
        <PlayerStats type="luck" value={playerStats.luck} />
        <PlayerStats type="attack" value={playerStats.attack} />
        <PlayerStats type="defense" value={playerStats.defense} />
      </S.InventoryStatsWrapper>

      <S.InventoryEquipmentWrapper $url="/assets/panel_grey_bolts_detail_a.png">
        <S.EquipmentPrimary>
          <Slot
            slotKind="helmet"
            item={
              resolvedInventory.find((s) => s.itemId === equipment?.helmet)
                ?.item || null
            }
            index={0} // Índice fictício, pois slots de equipamento não fazem parte do array de items do inventário
            disabled
          />
          <Slot
            slotKind="armor"
            item={
              resolvedInventory.find((s) => s.itemId === equipment?.armor)
                ?.item || null
            }
            index={0} // Índice fictício
          />
          <Slot
            slotKind="boots"
            item={
              resolvedInventory.find((s) => s.itemId === equipment?.boots)
                ?.item || null
            }
            index={0} // Índice fictício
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
              resolvedInventory.find((s) => s.itemId === equipment?.weapon)
                ?.item || null
            }
            index={0} // Índice fictício
          />
          <Slot
            slotKind="shield"
            item={
              resolvedInventory.find((s) => s.itemId === equipment?.shield)
                ?.item || null
            }
            index={0} // Índice fictício
            disabled
          />
          <Slot
            slotKind="amulet"
            item={
              resolvedInventory.find((s) => s.itemId === equipment?.amulet)
                ?.item || null
            }
            index={0} // Índice fictício
          />
        </S.EquipmentSecondary>
      </S.InventoryEquipmentWrapper>

      <S.InventoryWrapper $url="/assets/panel_grey_bolts_detail_a.png">
        {resolvedInventory.map((slot) => (
          <Slot
            key={`slot-${slot.index}`}
            index={slot.index}
            slotKind="inventory"
            item={slot.item && !isItemInForge(slot.index) ? slot.item : null}
            quantity={
              slot.item && !isItemInForge(slot.index) ? slot.quantity : 0
            }
          />
        ))}
      </S.InventoryWrapper>

      <S.InventoryForgeWrapper $url="/assets/panel_border_grey_detail.png">
        <S.InventoryForgeBackdrop />
        <InventoryForgeContent />
      </S.InventoryForgeWrapper>
    </S.InventoryView>
  )
}

export default InventoryView
