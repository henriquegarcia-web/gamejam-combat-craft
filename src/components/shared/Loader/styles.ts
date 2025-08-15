import { theme } from '@/utils'
import styled from 'styled-components'

export const Loader = styled.span`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  animation: spin 0.9s linear infinite;

  svg {
    /* color: ${theme.colors.text.brand}; */
    opacity: 0.45;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`
