// =========================================================
// TYPES COMUNS
// =========================================================

export type Size = 'sm' | 'md' | 'lg'
export type ButtonVariant = 'primary' | 'secondary'
export type ButtonVariantTypes = {
  default: string
  disabled: string
  error: string
}

export interface IFormattedOption {
  label: string
  color?: string
  icon?: React.ReactNode
}
