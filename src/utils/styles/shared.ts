import styled from 'styled-components'

export const Screen = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: fit-content;
  min-height: 100vh;
`

export const SpriteBackground = styled.div<{ url: string }>`
  border-image: url(${({ url }) => url}) 21 21 21 21 fill / 21px 21px 21px 21px;
  padding: 21px 21px 21px 21px;
`
