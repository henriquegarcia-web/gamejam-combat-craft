import { Link, useNavigate } from 'react-router-dom'
import * as S from './styles'
import { FaUserAlt, FaLock } from 'react-icons/fa'

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { AuthModule, Button, TextField } from '@/components'
import { playerRegisterSchema, PlayerRegisterSchemaType } from '@/utils'
import { useAuth } from '@/contexts/AuthProvider'
import { AuthAnnoucement } from '@/components/ui/AuthModule/styles'

const SignUpScreen = () => {
  const navigate = useNavigate()

  const { register: registerPlayer, isAuthLoading } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid }
  } = useForm<PlayerRegisterSchemaType>({
    resolver: yupResolver(playerRegisterSchema),
    mode: 'onBlur'
  })

  const onSubmit = async (data: PlayerRegisterSchemaType) => {
    const response = await registerPlayer(data)

    if (response) navigate('/playground')
  }

  const isButtonLoading = isAuthLoading || isSubmitting
  const isButtonDisabled = !isValid

  return (
    <AuthModule mode="signup">
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <TextField
          placeholder="Username"
          startAdornment={<FaUserAlt />}
          fullWidth
          size="lg"
          error={errors.username?.message}
          {...register('username')}
        />

        <TextField
          placeholder="Password"
          type="password"
          startAdornment={<FaLock />}
          fullWidth
          size="lg"
          error={errors.password?.message}
          {...register('password')}
        />

        <TextField
          placeholder="Confirm Password"
          type="password"
          startAdornment={<FaLock />}
          fullWidth
          size="lg"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <AuthAnnoucement>
          Already have an account? <Link to="/sign-in">Login</Link>
        </AuthAnnoucement>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isButtonLoading}
          disabled={isButtonDisabled}
          hasError={Object.keys(errors).length !== 0}
        >
          {isSubmitting ? 'Creating...' : 'Create Account'}
        </Button>
      </form>
    </AuthModule>
  )
}

export default SignUpScreen
