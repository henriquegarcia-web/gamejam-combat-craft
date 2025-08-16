import styled from 'styled-components'
import { SpriteBackground, theme } from '@/utils'

export const GameHeader = styled(SpriteBackground)`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 18px;
`

export const PlayerDatails = styled.div`
  display: flex;
  column-gap: 10px;
`

export const PlayerPicture = styled(SpriteBackground)`
  display: flex;
  width: 84px;
  height: 84px;
  padding: 10px;

  img {
    border-radius: 2px;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const PlayerInfos = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 8px;
`

export const PlayerName = styled(SpriteBackground)`
  display: flex;
  width: fit-content;
  padding: 8px 14px;

  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.xs};
  font-weight: ${theme.typography.weight.semiBold};

  color: ${theme.colors.button.active};
`

export const PlayerPointsWrapper = styled.div`
  display: flex;
  column-gap: 8px;
`

export const PlayerBalance = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 8px;
`

export const GameLogoPlank = styled(SpriteBackground)`
  display: flex;
  column-gap: 8px;
  width: fit-content;
  padding: 25px;
  margin-top: -70px;

  &,
  b {
    font-family: ${theme.typography.family.brand};
    font-weight: ${theme.typography.weight.bold};
    font-size: ${theme.typography.size.logoMd};
    letter-spacing: 1px;

    color: ${theme.colors.text.brand};
  }

  b {
  }
`
