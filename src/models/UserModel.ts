import { z } from 'zod'

export const userRoleSchema = z.object({
  role: z.enum(['aluno', 'professor', 'admin'])
})
export type UserRoleInput = z.infer<typeof userRoleSchema>

export const assignPlanSchema = z.object({
  planId: z.string().uuid('ID do plano inválido'),
  status: z.enum(['active', 'cancelled', 'expired']),
  expiresAt: z.string().min(1, 'Data de expiração obrigatória')
})
export type AssignPlanInput = z.infer<typeof assignPlanSchema>
