import styled, { css } from 'styled-components'
import { Size, SpriteBackground, theme } from '@/utils'

export const FieldWrapper = styled.div<{ $full?: boolean }>`
  display: inline-flex;
  flex-direction: column;
  gap: ${theme.spacing.xs}px;
  width: ${({ $full }) => ($full ? '100%' : 'auto')};
`

export const Label = styled.label`
  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.xs};
  color: ${theme.colors.text.secondary};
  user-select: none;
`

export const InputShell = styled(SpriteBackground)<{
  $size: Size
  $error?: boolean
  $disabled?: boolean
}>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md}px;
  /* border: 1px solid ${theme.colors.text.brand}; */
  /* border-radius: ${theme.borderRadius.md}; */
  /* background: ${theme.colors.text.contrast}; */
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;

  ${({ $error }) =>
    $error &&
    css`
      border-color: ${theme.colors.semantic.danger};
      box-shadow: 0 0 0 2px rgba(161, 61, 45, 0.25);
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.75;
      pointer-events: none;
    `}

  &:focus-within {
    border-color: ${theme.colors.brand.secondary};
    box-shadow: 0 0 0 2px rgba(123, 94, 59, 0.35);
  }

  ${({ $size }) => {
    const map = {
      sm: css`
        height: 34px;
        padding: 0 ${theme.spacing.sm}px 0 ${theme.spacing.md}px;
      `,
      md: css`
        height: 40px;
        padding: 0 ${theme.spacing.sm}px 0 ${theme.spacing.md}px;
      `,
      lg: css`
        height: 48px;
        padding: 0 ${theme.spacing.md}px 0 ${theme.spacing.lg}px;
      `
    }
    return map[$size]
  }}
`

export const Adornment = styled.span`
  display: inline-flex;
  align-items: center;
  opacity: 0.9;
  svg,
  i {
    font-size: 1rem;
  }

  color: ${theme.colors.text.brand};
`

export const InputEl = styled.input`
  flex: 1;
  background: transparent;
  border: 0;
  outline: 0;
  color: ${theme.colors.text.brand};
  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.sm};
  font-weight: ${theme.typography.weight.light};

  &::placeholder {
    color: ${theme.colors.text.secondary};
    opacity: 0.7;
  }
`

export const Helper = styled.small<{ $error?: boolean }>`
  font-family: ${theme.typography.family.body};
  font-size: ${theme.typography.size.xs};
  color: ${({ $error }) => ($error ? '#440909' : theme.colors.text.secondary)};
`

export const ToggleBtn = styled.button.attrs({ type: 'button' })`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0;
  background: transparent;
  color: ${theme.colors.text.secondary};
  cursor: pointer;

  svg {
    transition: 0.3s;
    opacity: 0.8;
    font-size: ${theme.typography.size.lg};

    color: ${theme.colors.text.brand};
  }

  &:hover {
    svg {
      opacity: 1;
    }
  }
`
