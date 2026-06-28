import { z } from 'zod'
import { Database } from '@/lib/supabase/types'

export type User = Database['public']['Tables']['users']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
export type Plan = Database['public']['Tables']['plans']['Row']

export type UserRole = Database['public']['Enums']['user_role']

export interface AuthenticatedUser {
  authUser: {
    id: string
    email?: string
  }
  profile: {
    id: string
    email: string
    nome: string
    role: UserRole
  }
}

export type AuthState = {
  success: boolean
  error?: string
  errors?: Record<string, string>
  message?: string
  attemptId?: string
  score?: number
  total?: number
}

/** Schema de validação para Login */
export const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
})
export type LoginInput = z.infer<typeof loginSchema>

/** Schema de validação para Cadastro */
export const signupSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
  confirmPassword: z.string().min(1, 'Confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
})
export type SignupInput = z.infer<typeof signupSchema>

/** Schema de validação para solicitação de redefinição de senha */
export const resetPasswordSchema = z.object({
  email: z.string().email('E-mail inválido'),
})
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>

/** Schema de validação para a criação da nova senha */
export const updatePasswordSchema = z.object({
  password: z.string().min(8, 'A nova senha deve ter pelo menos 8 caracteres'),
  confirmPassword: z.string().min(1, 'A confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
})
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>
