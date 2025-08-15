import * as yup from 'yup'
import { validatorsService } from '../services/validators'

// ===================================================
// SCHEMAS DE LOGIN E CADASTRO DE JOGADOR
// ===================================================

// LOGIN
export const playerLoginSchema = yup.object().shape({
  username: yup
    .string()
    .required('Usuário é obrigatório.')
    .min(1, 'Usuário é obrigatório.') // mantido para consistência, embora o required já o faça
    .max(20, 'O nome de usuário não pode ter mais de 20 caracteres.'),
  password: yup
    .string()
    .required('A senha é obrigatória.')
    .min(6, 'A senha deve ter no mínimo 6 caracteres.')
    .max(64, 'A senha não pode ter mais de 64 caracteres.')
})

export type PlayerLoginSchemaType = yup.InferType<typeof playerLoginSchema>

// CADASTRO
export const playerRegisterSchema = yup.object().shape({
  username: yup
    .string()
    .required('O nome de usuário é obrigatório.')
    .min(3, 'O nome de usuário deve ter no mínimo 3 caracteres.')
    .max(20, 'O nome de usuário não pode ter mais de 20 caracteres.')
    .matches(
      /^[a-zA-Z0-9_]+$/,
      'O nome de usuário deve conter apenas letras, números e _'
    )
    .test(
      'username-unique',
      'Este nome de usuário já está em uso.',
      async (value) => {
        if (!value) return false
        const inUse = await validatorsService.isUsernameInUse(value)
        return !inUse
      }
    ),
  password: yup
    .string()
    .required('A senha é obrigatória.')
    .min(6, 'A senha deve ter no mínimo 6 caracteres.')
    .max(64, 'A senha não pode ter mais de 64 caracteres.'),
  confirmPassword: yup
    .string()
    .required('Confirme sua senha.')
    .oneOf([yup.ref('password')], 'As senhas precisam ser iguais')
})

export type PlayerRegisterSchemaType = yup.InferType<
  typeof playerRegisterSchema
>
