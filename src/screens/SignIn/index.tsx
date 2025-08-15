import { Link, useNavigate } from 'react-router-dom'

import * as S from './styles'
import { FaUserAlt, FaLock } from 'react-icons/fa'

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { AuthModule, Button, TextField } from '@/components'
import { playerLoginSchema, PlayerLoginSchemaType } from '@/utils'
import { useAuth } from '@/contexts/AuthProvider'
import { AuthAnnoucement } from '@/components/ui/AuthModule/styles'

const SignInScreen = () => {
  const navigate = useNavigate()

  const { login, isAuthLoading, isUserLogged } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid }
  } = useForm<PlayerLoginSchemaType>({
    resolver: yupResolver(playerLoginSchema),
    mode: 'onBlur'
  })

  const onSubmit = async (data: PlayerLoginSchemaType) => {
    const response = await login(data)
    if (response) navigate('/playground')
  }

  // Wrapper para pular validação caso já esteja logado
  const onSubmitWrapper = (e: React.FormEvent) => {
    if (isUserLogged) {
      navigate('/playground')
      return
    }
    handleSubmit(onSubmit)(e)
  }

  const isButtonLoading = isAuthLoading || isSubmitting
  const isButtonDisabled = !isValid && !isUserLogged

  return (
    <AuthModule mode="signin">
      <form
        onSubmit={onSubmitWrapper}
        style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <TextField
          placeholder="Username"
          startAdornment={<FaUserAlt />}
          fullWidth
          size="lg"
          disabled={isUserLogged}
          error={errors.username?.message}
          {...register('username')}
        />

        <TextField
          placeholder="Password"
          startAdornment={<FaLock />}
          type="password"
          fullWidth
          size="lg"
          disabled={isUserLogged}
          error={errors.password?.message}
          {...register('password')}
        />

        {!isUserLogged && (
          <AuthAnnoucement>
            New here? <Link to="/sign-up">Create an account</Link>
          </AuthAnnoucement>
        )}

        {isUserLogged && (
          <AuthAnnoucement type="warning">
            You are already logged in. Click the button below to continue.
          </AuthAnnoucement>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isButtonLoading}
          disabled={isButtonDisabled}
          hasError={Object.keys(errors).length !== 0}
        >
          {isSubmitting ? 'Loading...' : isUserLogged ? 'Continue' : 'Connect'}
        </Button>
      </form>
    </AuthModule>
  )
}

export default SignInScreen
