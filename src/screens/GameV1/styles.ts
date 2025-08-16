import styled from 'styled-components'
import { ScreenFixed, theme } from '@/utils'

export const GameV1Screen = styled(ScreenFixed)`
  position: relative;
  display: flex;
  justify-content: center;
  padding: 30px 20px 20px 20px;
`

export const GameV1Backdrop = styled.div`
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

export const GameV1Wrapper = styled.div`
  z-index: 100;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${theme.ui.game.wrapper};
  height: 100%;

  /* border: 1px solid red; */
`

export const GameV1Header = styled.div`
  display: flex;
  width: 100%;
  height: ${theme.ui.game.header};

  /* border: 1px solid blue; */
`

export const GameV1Content = styled.div`
  display: flex;
  flex: 1;
  margin: 40px 0 20px 0;

  border: 1px solid pink;
`

export const GameV1Footer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: ${theme.ui.game.footer};

  /* border: 1px solid greenyellow; */
`
