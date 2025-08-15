import { z } from 'zod'

// ===================================================
// SCHEMAS DE LOGIN E CADASTRO DE JOGADOR
// ===================================================

// LOGIN
export const playerLoginSchema = z.object({
  username: z
    .string()
    .min(1, 'Usuário é obrigatório.')
    .max(20, 'O nome de usuário não pode ter mais de 20 caracteres.'),
  password: z
    .string()
    .min(6, 'A senha deve ter no mínimo 6 caracteres.')
    .max(64, 'A senha não pode ter mais de 64 caracteres.')
})

export type PlayerLoginSchemaType = z.infer<typeof playerLoginSchema>

// CADASTRO
export const playerRegisterSchema = z
  .object({
    username: z
      .string()
      .min(3, 'O nome de usuário deve ter no mínimo 3 caracteres.')
      .max(20, 'O nome de usuário não pode ter mais de 20 caracteres.')
      .regex(
        /^[a-zA-Z0-9_]+$/,
        'O nome de usuário deve conter apenas letras, números e _'
      ),
    password: z
      .string()
      .min(6, 'A senha deve ter no mínimo 6 caracteres.')
      .max(64, 'A senha não pode ter mais de 64 caracteres.'),
    confirmPassword: z.string().min(1, 'Confirme sua senha.')
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não correspondem.',
    path: ['confirmPassword']
  })

export type PlayerRegisterSchemaType = z.infer<typeof playerRegisterSchema>
