import { z } from 'zod'
import { SubjectEnum } from './QuestionModel'

// ─── QuestionList Schema ──────────────────────────────────────────────────────

export const questionListSchema = z.object({
  name: z.string().min(1, 'Nome da lista é obrigatório'),
  subject: SubjectEnum,
  subject_id: z.string().uuid().optional().nullable(),
  description: z.string().optional().nullable(),
  is_active: z.boolean().default(true),
})

export type QuestionListInput = z.infer<typeof questionListSchema>

// ─── DB Type ──────────────────────────────────────────────────────────────────

export type QuestionList = QuestionListInput & {
  id: string
  created_by?: string | null
  created_at?: string
  updated_at?: string
}
