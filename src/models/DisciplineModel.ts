import { z } from 'zod'
import { Database } from '@/lib/supabase/types'

export type DisciplineRow = Database['public']['Tables']['disciplines']['Row']

export const disciplineSchema = z.object({
  slug: z.string().min(1, 'Slug é obrigatório').regex(/^[a-z0-9-]+$/, 'Slug inválido. Use apenas minúsculas, números e hífens.'),
  name: z.string().min(1, 'Nome é obrigatório'),
  icon: z.string().nullable().optional(),
  color: z.string().nullable().optional(),
  order_index: z.number().int().nonnegative('Ordem deve ser maior ou igual a 0'),
})

export type DisciplineInput = z.infer<typeof disciplineSchema>
