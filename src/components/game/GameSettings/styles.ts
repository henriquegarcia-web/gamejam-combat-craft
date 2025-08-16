import styled, { css } from 'styled-components'
import { SpriteBackground, theme } from '@/utils'

export const SettingsBar = styled.div`
  z-index: 1000;
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  column-gap: 8px;
`

export const SettingsButton = styled.div<{ $danger?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  cursor: pointer;

  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;

  background-image: url('/assets/round_damaged_brown.png');

  svg {
    font-size: 22px;
    color: ${({ $danger }) =>
      $danger ? theme.colors.semantic.danger : theme.colors.text.brand};
    opacity: 0.65;
    transition: 0.3s;
  }

  &:hover {
    svg {
      opacity: 0.9;
    }
  }
`
