import { z } from 'zod'
import { Database } from '@/lib/supabase/types'

export type MaterialRow = Database['public']['Tables']['materials']['Row']

export const materialSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  description: z.string().optional().nullable(),
  type: z.string().min(1, 'Tipo de material é obrigatório'),
  subject: z.string().optional().nullable(),
  file_url: z.string().url('URL inválida para o arquivo'),
  is_free: z.boolean().default(false),
})

export type MaterialInput = z.infer<typeof materialSchema>
