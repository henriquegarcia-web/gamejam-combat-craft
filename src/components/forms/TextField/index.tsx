import { forwardRef, useId, useMemo, useState } from 'react'

import * as S from './styles'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

import { Size } from '@/utils'

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  helperText?: string
  error?: string | boolean
  size?: Size
  fullWidth?: boolean
  startAdornment?: React.ReactNode
  passwordToggle?: boolean // se type=password, habilita ícone para mostrar/ocultar
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      size = 'md',
      fullWidth,
      startAdornment,
      type = 'text',
      passwordToggle = true,
      disabled,
      ...rest
    },
    ref
  ) => {
    const innerId = useId()
    const fieldId = id ?? innerId
    const helpId = `${fieldId}-help`
    const isError = typeof error === 'string' ? !!error : !!error

    const [showPwd, setShowPwd] = useState(false)
    const effectiveType = useMemo(() => {
      if (type !== 'password') return type
      return showPwd ? 'text' : 'password'
    }, [type, showPwd])

    return (
      <S.FieldWrapper $full={!!fullWidth}>
        {label && <S.Label htmlFor={fieldId}>{label}</S.Label>}
        <S.InputShell
          $url="/assets/panel_brown_damaged.png"
          $size={size}
          $error={isError}
          $disabled={disabled}
        >
          {startAdornment && <S.Adornment>{startAdornment}</S.Adornment>}
          <S.InputEl
            id={fieldId}
            ref={ref}
            type={effectiveType}
            aria-invalid={isError || undefined}
            aria-describedby={helperText ? helpId : undefined}
            disabled={disabled}
            {...rest}
            autoComplete="off"
            readOnly
            onFocus={(e) => e.target.removeAttribute('readonly')}
          />
          {type === 'password' && passwordToggle && (
            <S.ToggleBtn
              onClick={() => setShowPwd((s) => !s)}
              aria-label={showPwd ? 'Ocultar senha' : 'Mostrar senha'}
              title={showPwd ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPwd ? <FaEye /> : <FaEyeSlash />}
            </S.ToggleBtn>
          )}
        </S.InputShell>
        {(helperText || isError) && (
          <S.Helper id={helpId} $error={isError}>
            {typeof error === 'string' ? error : helperText}
          </S.Helper>
        )}
      </S.FieldWrapper>
    )
  }
)

TextField.displayName = 'TextField'
export default TextField
