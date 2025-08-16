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

export const GameHeaderAddons = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
`

export const GameLogoPlank = styled(SpriteBackground)`
  display: flex;
  align-items: center;
  column-gap: 8px;
  width: fit-content;
  padding: 25px;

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

export const GameActiveMenuName = styled(SpriteBackground)`
  display: flex;
  width: fit-content;
  padding: 14px 20px;

  font-family: ${theme.typography.family.title};
  font-size: ${theme.typography.size.base};
  font-weight: ${theme.typography.weight.semiBold};
  letter-spacing: 1.5px;

  color: ${theme.colors.button.active};

  transform: rotate(-2deg);
`

export const PlayerBalance = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 8px;
`
