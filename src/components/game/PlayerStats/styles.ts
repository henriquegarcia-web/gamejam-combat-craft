import styled, { css } from 'styled-components'
import { SpriteBackground, theme } from '@/utils'

export const PlayerStats = styled(SpriteBackground)`
  display: flex;
  align-items: center;
  column-gap: 10px;
  width: 100%;
  height: 40px;
  padding: 0 15px;

  p {
    opacity: 0.7;
  }

  &:hover {
    p {
      opacity: 0.95;
    }
  }
`

export const PlayerStatIcon = styled.div`
  display: flex;

  svg {
    color: ${theme.colors.text.contrast};
    opacity: 0.85;
  }
`

export const PlayerStatLabel = styled.p`
  display: flex;
  flex: 1;

  text-transform: capitalize;
  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.sm};
  font-weight: ${theme.typography.weight.medium};

  color: ${theme.colors.text.contrast};
`

export const PlayerStatValue = styled.p`
  display: flex;

  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.sm};
  font-weight: ${theme.typography.weight.block};

  color: ${theme.colors.text.contrast};
`
