import styled from 'styled-components'
import { SpriteBackground, View } from '@/utils'

export const InventoryView = styled(View)`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const InventoryQuadrant = styled(SpriteBackground)`
  display: flex;
  width: calc(50% - 5px);
`

export const InventoryStatsWrapper = styled(InventoryQuadrant)`
  display: flex;
  flex-direction: column;
  row-gap: 6px;
`

export const InventoryWrapper = styled(InventoryQuadrant)`
  display: flex;
  flex-wrap: wrap;
  gap: 5.5px;
`

export const InventoryEquipmentWrapper = styled(InventoryQuadrant)`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  column-gap: 10px;
`

export const EquipmentPrimary = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 6px;
`

export const EquipmentCenter = styled.div`
  display: flex;

  img {
    max-width: 95px;
    object-fit: contain;
    opacity: 0.35;
  }
`

export const EquipmentSecondary = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 6px;
`

export const InventoryForgeWrapper = styled(InventoryQuadrant)`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const InventoryForgeBackdrop = styled.div`
  position: absolute;
  /* top: 0;
  left: 0; */
  display: flex;
  width: calc(100% - 20px);
  height: calc(100% - 20px);
  border-radius: 3px;

  background-image: url('/assets/pattern_grid_paper.png');
`

export const InventoryForgeContent = styled.div`
  display: flex;
`
