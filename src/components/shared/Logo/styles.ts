import styled, { css } from 'styled-components'
import { theme } from '@/utils'
import { LogoSize } from '.'

export const Logo = styled.div<{ size: LogoSize }>`
  display: flex;

  ${({ size }) => {
    const map = {
      sm: css`
        height: 65px;
      `,
      md: css`
        height: 100px;
      `,
      lg: css`
        height: 140px;
      `
    }
    return map[size]
  }}
`
