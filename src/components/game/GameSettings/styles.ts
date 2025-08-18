import styled, { css } from 'styled-components'
import { SpriteBackground, theme } from '@/utils'

export const SettingsBar = styled.div`
  z-index: 1000;
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  column-gap: 8px;
`

export const SettingsButton = styled.div<{ $danger?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  cursor: pointer;

  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;

  background-image: url('/assets/round_damaged_brown.png');

  svg {
    font-size: 22px;
    color: ${({ $danger }) =>
      $danger ? theme.colors.semantic.danger : theme.colors.text.brand};
    opacity: 0.65;
    transition: 0.3s;
  }

  &:hover {
    svg {
      opacity: 0.9;
    }
  }
`

// Modal Styles
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
`

export const ModalContent = styled(SpriteBackground)`
  padding: 24px;
  max-width: 500px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
`

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 2px solid ${theme.colors.border.secondary};

  h2 {
    color: ${theme.colors.text.primary};
    font-size: 24px;
    font-weight: bold;
    margin: 0;
  }
`

export const CloseButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.text.secondary};
  font-size: 28px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover {
    color: ${theme.colors.text.primary};
    background-color: rgba(255, 255, 255, 0.1);
  }
`

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const Section = styled.div`
  h3 {
    color: ${theme.colors.text.primary};
    font-size: 18px;
    font-weight: bold;
    margin: 0 0 16px 0;
    padding-bottom: 8px;
    border-bottom: 1px solid ${theme.colors.border.secondary};
  }
`

export const CreditsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const CreditItem = styled.div`
  color: ${theme.colors.text.secondary};
  font-size: 14px;
  padding: 8px 12px;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  border-left: 3px solid ${theme.colors.border.primary};

  strong {
    color: ${theme.colors.text.primary};
    margin-right: 8px;
  }
`

export const DeleteAccountButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: ${theme.colors.semantic.danger};
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  width: 100%;

  svg {
    font-size: 16px;
  }

  &:hover {
    background-color: ${theme.colors.semantic.dangerHover || '#d32f2f'};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`
