import { Link, useNavigate } from 'react-router-dom'

import * as S from './styles'
import { FaUserAlt, FaLock } from 'react-icons/fa'

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { AuthModule, Button, TextField } from '@/components'
import { playerLoginSchema, PlayerLoginSchemaType } from '@/utils'
import { useAuth } from '@/contexts/AuthProvider'
import { AuthChange } from '@/components/ui/AuthModule/styles'

const SignInScreen = () => {
  const navigate = useNavigate()

  const { login, isAuthLoading } = useAuth()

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

  const isButtonLoading = isAuthLoading || isSubmitting
  const isButtonDisabled = !isValid

  return (
    <AuthModule mode="signin">
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <TextField
          // label="User"
          placeholder="Username"
          startAdornment={<FaUserAlt />}
          fullWidth
          size="lg"
          error={errors.username?.message}
          {...register('username')}
        />

        <TextField
          // label="Password"
          placeholder="Password"
          startAdornment={<FaLock />}
          type="password"
          fullWidth
          size="lg"
          error={errors.password?.message}
          {...register('password')}
        />

        <AuthChange>
          New here? <Link to="/sign-up">Create an account</Link>
        </AuthChange>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isButtonLoading}
          disabled={isButtonDisabled}
          hasError={Object.keys(errors).length !== 0}
        >
          {isSubmitting ? 'Loading...' : 'Connect'}
        </Button>
      </form>
    </AuthModule>
  )
}

export default SignInScreen
