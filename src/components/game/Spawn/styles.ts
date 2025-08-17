import styled, { css } from 'styled-components'
import { theme } from '@/utils'

export const Spawn = styled.div`
  position: absolute;
  transition: 0.2s;

  /* &:hover {
    transform: scale(1.1);
    z-index: 10;
  } */
`

export const SpawnImage = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  border-radius: 8px;
`
