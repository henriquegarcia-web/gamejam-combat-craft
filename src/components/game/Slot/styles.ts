import styled, { css } from 'styled-components'
import { SpriteBackground, SpriteButton, theme } from '@/utils'

export const Slot = styled.div`
  position: relative;
  display: flex;
  width: 66px;
  height: 66px;

  svg {
    pointer-events: none;
  }
`

export const SlotActive = styled(SpriteButton)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 5px;
  cursor: pointer;

  img {
    transition: 0.2s;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 3px;
  }

  &:hover {
    img {
      opacity: 1;
    }
  }
`

export const SlotPlaceholder = styled(SpriteButton)<{ $isDragOver?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0;

  svg {
    transition: 0.2s;
    font-size: 30px;

    color: rgb(35 35 35);
    opacity: 0.35;
  }

  &:hover {
    svg {
      color: rgb(35 35 35);
      opacity: 0.55;
    }
  }

  &:disabled {
    svg {
      pointer-events: none;
    }

    &:hover {
      svg {
        color: rgb(35 35 35);
        opacity: 0.35;
      }
    }
  }

  // Estilo quando o item é arrastado sobre o slot
  ${({ $isDragOver }) =>
    $isDragOver &&
    css`
      background-image: url('/assets/panel_green_detail_corners.png');
      border: 2px solid ${theme.colors.semantic.success};
      box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
    `}
`

export const QuantityBadge = styled.div`
  z-index: 10;
  position: absolute;
  bottom: 0px;
  right: 0px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  background-color: ${theme.colors.brand.primary};
  border-radius: 50%;
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.size.xs};
  font-weight: ${theme.typography.weight.bold};
  border: 1px solid ${theme.colors.text.contrast};
  transform: translate(50%, 50%);
`

export const ForgeIndicator = styled.div`
  z-index: 10;
  position: absolute;
  top: 0px;
  left: 0px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  background-color: ${theme.colors.semantic.warning};
  border-radius: 50%;
  color: ${theme.colors.text.contrast};
  font-size: 12px;
  font-weight: ${theme.typography.weight.bold};
  border: 1px solid ${theme.colors.text.contrast};
  transform: translate(-50%, -50%);
  cursor: help;

  &:hover {
    background-color: ${theme.colors.semantic.warningHover};
    transform: translate(-50%, -50%) scale(1.1);
  }
`
