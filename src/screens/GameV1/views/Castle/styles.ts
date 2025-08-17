import styled from 'styled-components'
import { SpriteBackground, theme, View } from '@/utils'

export const CastleView = styled.div`
  z-index: 100;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  width: 100%;
  height: 100%;
  column-gap: 10vw;
`

export const Npc = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  width: fit-content;
  height: fit-content;

  img {
    object-fit: contain;
    transition: all 0.2s;

    &:hover {
      filter: drop-shadow(0 0 0 white)
        drop-shadow(0 0 6px rgba(194, 165, 34, 0.25));
    }
  }

  &:hover {
    .mapInfo {
      opacity: 1;
    }
  }
`

export const NpcKnight = styled(Npc)`
  img {
    width: 420px;
  }
`

export const NpcGoblin = styled(Npc)`
  img {
    width: 300px;
  }
`

// ================================== NPC INFO

export const NpcInfo = styled(SpriteBackground)`
  opacity: 0;
  position: absolute;
  top: -50px;
  left: 100%;
  margin-left: -90px;
  display: flex;
  align-items: center;
  column-gap: 8px;
  padding: 12px 18px 12px 12px;
  transition: all 0.2s;
`

export const NpcInfoIcon = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 50px;

  svg {
    font-size: 32px;

    color: rgba(255, 255, 255, 0.6);
  }

  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;

  background-image: url('/assets-lib/round_grey_dark.png');
`

export const NpcInfoDetails = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 2px;

  b {
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.base};
    font-weight: ${theme.typography.weight.block};

    color: ${theme.colors.text.brand};
  }

  p {
    white-space: nowrap;
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.sm};
    font-weight: ${theme.typography.weight.medium};

    color: ${theme.colors.text.brand};
  }
`
