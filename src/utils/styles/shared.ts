import styled, { css } from 'styled-components'

export type SpriteBackgroundType = { $url: string }

export const Screen = styled.div`
  display: flex;
  width: 100%;
  height: fit-content;
  min-height: 100vh;
`

export const ScreenFixed = styled.div`
  display: flex;
  width: 100%;
  height: 100vh;
`

export const View = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
`

export const SpriteBackground = styled.div<SpriteBackgroundType>`
  border-image: url(${({ $url }) => $url}) 21 21 21 21 fill / 21px 21px 21px
    21px;
  padding: 21px 21px 21px 21px;
  transition: 0.3s;
`

export const SpriteButton = styled.button<SpriteBackgroundType>`
  border-image: url(${({ $url }) => $url}) 21 21 21 21 fill / 21px 21px 21px
    21px;
  padding: 21px 21px 21px 21px;
  transition: 0.3s;

  background-color: transparent;
`
