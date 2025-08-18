import styled from 'styled-components'

interface IInventoryForgeContentProps {
  $isDragOver: boolean
}

interface IForgeItemProps {
  $isDragOver?: boolean
}

export const InventoryForgeContent = styled.div<IInventoryForgeContentProps>`
  position: relative;
  width: 100%;
  height: 100%;
  background: ${({ $isDragOver }) =>
    $isDragOver ? 'rgba(0, 255, 0, 0.1)' : 'transparent'};
  border: ${({ $isDragOver }) => ($isDragOver ? '2px dashed #00ff00' : 'none')};
  transition: all 0.2s ease;
  overflow: hidden;
  min-height: 200px;
  cursor: default;
`

export const ForgeItem = styled.div<IForgeItemProps>`
  position: absolute;
  width: 50px;
  height: 50px;
  cursor: grab;
  user-select: none;
  z-index: 10;
  transition: transform 0.1s ease;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);

  &:active {
    cursor: grabbing;
    transform: scale(1.1);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
    border-radius: 4px;
  }

  svg {
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  &:hover {
    transform: scale(1.05);
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }

  &::after {
    content: 'Duplo clique para retornar';
    position: absolute;
    bottom: -25px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 10px;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  &:hover::after {
    opacity: 1;
  }
`

export const ForgeFullMessage = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255, 0, 0, 0.8);
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: bold;
  text-align: center;
  z-index: 5;
  pointer-events: none;
`

export const ForgeErrorMessage = styled.div`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 0, 0, 0.9);
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: bold;
  text-align: center;
  z-index: 15;
  max-width: 80%;
  word-wrap: break-word;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  animation: slideDown 0.3s ease-out;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
`

export const DebugButton = styled.button`
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  border: 1px solid #666;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 10px;
  cursor: pointer;
  z-index: 20;
  
  &:hover {
    background: rgba(0, 0, 0, 0.9);
    border-color: #888;
  }
`

export const CleanupButton = styled.button`
  position: absolute;
  bottom: 10px;
  right: 120px;
  background: rgba(255, 165, 0, 0.8);
  color: white;
  border: 1px solid #ff8c00;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 10px;
  cursor: pointer;
  z-index: 20;
  
  &:hover {
    background: rgba(255, 165, 0, 0.9);
    border-color: #ffa500;
  }
`
