import styled from 'styled-components'
import { ScreenFixed, theme } from '@/utils'

export const LoadingPage = styled(ScreenFixed)`
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 25px;

  background-image: url('/backgrounds/bg_loading.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
`

export const Loading = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 60px;
  height: 60px;

  animation: spin 0.9s linear infinite;

  svg {
    font-size: 38px;
    color: ${theme.colors.text.primary};
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`
