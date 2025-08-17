import styled, { keyframes } from 'styled-components'

const shake = keyframes`
  0% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(-2px, 2px) rotate(-2deg); }
  50% { transform: translate(2px, -2px) rotate(2deg); }
  75% { transform: translate(-2px, -2px) rotate(-1deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
`

const dropBreak = keyframes`
  0% { transform: scale(1) rotate(0deg); opacity: 1; }
  20% { transform: scale(1.1) rotate(-3deg); }
  40% { transform: scale(0.9) rotate(3deg); }
  60% { transform: scale(0.75) rotate(-2deg); }
  80% { transform: scale(0.65) rotate(2deg); opacity: 0.9; }
  100% { transform: scale(0.6) rotate(0deg); opacity: 1; }
`

const bounce = keyframes`
  0%, 100% { transform: translateY(0) scale(0.6); }
  50% { transform: translateY(-5px) scale(0.6); }
`

export const SpawnWrapper = styled.div`
  position: absolute;
  cursor: pointer;
  user-select: none;

  /* drop acontece na camada externa */
  &.drop {
    animation: ${dropBreak} 0.25s ease-out forwards,
      ${bounce} 1s ease-in-out infinite 0.25s;

    img:active {
      transform: scale(1.15);
    }
  }
`

/* camada interna apenas para o shake (isola transform/animation) */
export const ShakeLayer = styled.div`
  width: 100%;
  height: 100%;

  &.shake {
    animation: ${shake} 0.2s linear;
  }
`

export const SpawnImage = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  border-radius: 8px;
  transition: all 0.2s;
`

export const HealthBar = styled.div`
  position: absolute;
  top: -8px;
  left: 0;
  width: 100%;
  height: 6px;
  background: rgba(255, 0, 0, 0.3);
  border-radius: 4px;
  overflow: hidden;
`

export const HealthFill = styled.div`
  height: 100%;
  background: #00ff00;
  transition: width 0.2s;
`
