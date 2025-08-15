// styles.ts
import styled, { css } from 'styled-components'
import { theme, Size, SpriteBackground } from '@/utils'

export const ButtonWrapper = styled.div<{
  size: Size

  $full?: boolean
}>`
  position: relative;
  display: flex;
  width: ${({ $full }) => ($full ? '100%' : 'fit-content')};
  min-width: 180px;
  margin: 0 auto;
  transition: 0.2s;

  ${({ size }) => {
    const map = {
      sm: css`
        height: 34px;
        font-size: ${theme.typography.size.base};
      `,
      md: css`
        height: 40px;
        font-size: ${theme.typography.size.lg};
      `,
      lg: css`
        height: 54px;
        font-size: ${theme.typography.size.xl};
      `
    }
    return map[size]
  }}

  &:hover {
    transform: rotate(-2deg);
  }
`

export const Button = styled.button`
  z-index: 101;
  position: absolute;
  width: 100%;
  height: 100%;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }

  background: transparent;
`

export const ButtonBG = styled(SpriteBackground)<{ $disabled?: boolean }>`
  z-index: 100;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0 21px;

  span {
    font-family: ${theme.typography.family.title};

    color: ${({ $disabled }) =>
      $disabled ? theme.colors.button.inactive : theme.colors.button.active};
  }
`
