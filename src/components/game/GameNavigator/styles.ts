import styled, { css } from 'styled-components'
import { SpriteBackground } from '@/utils'

export const GameNavigator = styled(SpriteBackground)`
  z-index: 110;
  display: flex;
  column-gap: 10px;
  width: fit-content;
  height: fit-content;
  padding: 18px;
`

export const GameNavigatorItem = styled.button<{ $active: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 65px;
  height: 65px;
  cursor: pointer;

  svg {
    transition: 0.2s;
    font-size: 30px;

    color: rgb(70 70 70);
  }

  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;

  background-image: url('/assets/panel_grey_bolts.png');

  &:hover {
    svg {
      color: rgb(35 35 35);
    }
  }

  ${({ $active }) =>
    $active &&
    css`
      background-image: url('/assets/panel_grey_bolts_detail_b.png');

      svg {
        color: rgb(35 35 35);
      }
    `}
`
