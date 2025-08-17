// styles.ts
import styled, { css } from 'styled-components'
import { theme, Size, SpriteBackground, SpriteButton } from '@/utils'

export const Button = styled(SpriteButton)<{
  size: Size
  $full?: boolean
  $fixed?: boolean
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: ${({ $full }) => ($full ? '100%' : 'fit-content')};
  min-width: ${({ $fixed }) => ($fixed ? '180px' : 'fit-content')};
  height: 100%;
  padding: 0 21px;

  span,
  svg {
    pointer-events: none;
    font-family: ${theme.typography.family.title};

    color: ${theme.colors.button.active};
  }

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

  &:disabled {
    span {
      color: ${theme.colors.button.inactive};
    }
  }
`
