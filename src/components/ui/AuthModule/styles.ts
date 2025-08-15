import styled, { css } from 'styled-components'
import { SpriteBackground, ScreenFixed, theme } from '@/utils'

export const AuthModule = styled(ScreenFixed)`
  display: flex;
`

export const AuthBackdrop = styled.div`
  z-index: 10;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const AuthWrapper = styled.div`
  z-index: 100;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`

export const AuthContainer = styled(SpriteBackground)`
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  max-width: 380px;
  padding: 40px;
`

export const AuthHeader = styled(SpriteBackground)`
  position: absolute;
  bottom: 100%;
  margin-bottom: -40px;
  display: flex;
  align-items: center;
  column-gap: 8px;
  padding-inline: 25px;

  &,
  b {
    font-family: ${theme.typography.family.brand};
    font-weight: ${theme.typography.weight.bold};
    font-size: ${theme.typography.size['2xl']};
    letter-spacing: 1px;

    color: ${theme.colors.text.brand};
  }

  b {
  }
`

export const AuthContent = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 35px;
  width: 100%;
  margin-bottom: -62.5px;
`

export const AuthAnnoucement = styled.div<{ type?: 'default' | 'warning' }>`
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 4px;
  width: 100%;
  transition: 0.3s;
  opacity: 0.85;

  text-align: center;

  a {
    cursor: pointer;
    font-weight: ${theme.typography.weight.bold};

    color: ${theme.colors.text.primary};
  }

  &:hover {
    opacity: 1;
  }

  ${({ type = 'default' }) => {
    const map = {
      default: css`
        margin: 2px 0 15px 0;

        font-size: ${theme.typography.size.sm};
        color: ${theme.colors.text.primary};
      `,
      warning: css`
        margin: 10px 0 2px 0;

        font-size: ${theme.typography.size.xs};
        color: ${theme.colors.semantic.warning};
        letter-spacing: 0.5px;
      `
    }
    return map[type]
  }}
`
