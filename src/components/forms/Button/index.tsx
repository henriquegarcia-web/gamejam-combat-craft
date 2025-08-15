import { forwardRef, useMemo } from 'react'

import * as S from './styles'

import { Loader } from '@/components'
import { ButtonVariant, ButtonVariantTypes, Size } from '@/utils'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: Size
  fullWidth?: boolean
  loading?: boolean
  disabled?: boolean
  hasError?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const spriteMap: Record<ButtonVariant, ButtonVariantTypes> = {
  primary: {
    default: '/assets/button/button_default.png',
    disabled: '/assets/button/button_disabled.png',
    error: '/assets/button/button_error.png'
  },
  secondary: {
    default: '/assets/panel_grey_bolts_detail_a.png',
    disabled: '/assets/panel_grey_bolts_detail_a.png',
    error: '/assets/panel_grey_bolts_detail_a.png'
  }
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth,
      loading = false,
      disabled = false,
      hasError = false,
      leftIcon,
      rightIcon,
      children,
      ...rest
    },
    ref
  ) => {
    const buttonState = useMemo(() => {
      if (hasError) return 'error'
      if (loading || disabled) return 'disabled'
      return 'default'
    }, [hasError, loading, disabled])

    return (
      <S.ButtonWrapper size={size} $full={!!fullWidth} >
        <S.Button ref={ref} disabled={disabled || loading} {...rest} />
        <S.ButtonBG url={spriteMap[variant][buttonState]} $disabled={disabled}>
          {loading ? (
            <Loader />
          ) : (
            <>
              {leftIcon}
              <span>{children}</span>
              {rightIcon}
            </>
          )}
        </S.ButtonBG>
      </S.ButtonWrapper>
    )
  }
)

Button.displayName = 'Button'
export default Button
