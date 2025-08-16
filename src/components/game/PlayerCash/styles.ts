import styled, { css } from 'styled-components'
import { SpriteBackground, theme } from '@/utils'

export const PlayerCash = styled.div`
  display: flex;
  align-items: center;
`

export const CashIcon = styled.div`
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 38px;
  height: 38px;

  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;

  background-image: url('/assets/round_damaged_brown.png');

  svg {
    font-size: 20px;
    color: ${theme.colors.text.contrast};
    opacity: 0.85;
    transition: 0.3s;
  }
`

export const CashValue = styled(SpriteBackground)`
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 20px 1px 35px;
  margin-left: -25px;

  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.base};
  font-weight: ${theme.typography.weight.medium};

  color: ${theme.colors.text.contrast};
`
