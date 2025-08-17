import styled, { css } from 'styled-components'
import { SpriteBackground, SpriteButton } from '@/utils'

export const Slot = styled.button`
  display: flex;
  width: 66px;
  height: 66px;
  background-color: transparent;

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

export const SlotPlaceholder = styled(SpriteButton)`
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
`
