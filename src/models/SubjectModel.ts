import { z } from 'zod'

export interface SubjectRow {
  id: string
  discipline: string
  name: string
  created_at: string
  created_by: string | null
}

export const subjectSchema = z.object({
  discipline: z.string().min(1, 'Disciplina é obrigatória'),
  name: z.string().min(1, 'Nome do assunto é obrigatório')
})

export type SubjectInput = z.infer<typeof subjectSchema>
