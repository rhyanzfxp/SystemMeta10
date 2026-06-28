import { z } from 'zod'

// ─── Enums ────────────────────────────────────────────────────────────────────

export const SubjectEnum = z.enum([
  'matematica',
  'portugues',
  'historia',
  'geografia',
  'ciencias',
  'ingles',
  'fisica',
  'quimica',
  'biologia',
  'outros',
])

export const DifficultyEnum = z.enum(['facil', 'medio', 'dificil'])

export type Subject = z.infer<typeof SubjectEnum>
export type Difficulty = z.infer<typeof DifficultyEnum>

// ─── Alternative Schema ───────────────────────────────────────────────────────

export const alternativeSchema = z.object({
  letra: z.string(),
  texto: z.string().min(1, 'Alternativa não pode ser vazia'),
})

export type Alternative = z.infer<typeof alternativeSchema>

// ─── Question Schemas (discriminated union by question_type) ──────────────────

export const questionSchema = z.discriminatedUnion('question_type', [
  // Múltipla escolha
  z.object({
    question_type: z.literal('multipla_escolha'),
    list_id: z.string().uuid().optional().nullable(),
    enunciado: z.string().min(3, 'Enunciado muito curto'),
    alternatives: z
      .array(alternativeSchema)
      .min(2, 'Mínimo 2 alternativas')
      .max(5, 'Máximo 5 alternativas'),
    gabarito: z.string().regex(/^[a-e]$/, 'Gabarito inválido'),
    comentario: z.string().optional().nullable(),
    difficulty: DifficultyEnum,
    subject: SubjectEnum,
    subject_id: z.string().uuid('ID de assunto inválido').optional().nullable(),
  }),
  // Verdadeiro ou Falso
  z.object({
    question_type: z.literal('verdadeiro_falso'),
    list_id: z.string().uuid().optional().nullable(),
    enunciado: z.string().min(3, 'Enunciado muito curto'),
    alternatives: z.null().optional(),
    gabarito: z.enum(['verdadeiro', 'falso']),
    comentario: z.string().optional().nullable(),
    difficulty: DifficultyEnum,
    subject: SubjectEnum,
    subject_id: z.string().uuid('ID de assunto inválido').optional().nullable(),
  }),
])

export type QuestionInput = z.infer<typeof questionSchema>

// ─── DB Types ─────────────────────────────────────────────────────────────────

export type Question = QuestionInput & {
  id: string
  context: 'simulado' | 'avulsa'
  created_by?: string | null
  created_at?: string
  updated_at?: string
}

// ─── Parse Helper ─────────────────────────────────────────────────────────────

/**
 * Converte FormData em objeto bruto para validação pelo questionSchema.
 * Aceita um listId opcional (para questões de lista) e subject_id opcional (para questões avulsas).
 */
export function parseQuestionFormData(
  formData: FormData,
  listId?: string | null,
): Record<string, unknown> {
  const type = formData.get('question_type') as string
  const altString = formData.get('alternatives') as string
  let alternatives = null

  if (type === 'multipla_escolha' && altString) {
    try {
      alternatives = JSON.parse(altString)
    } catch {
      alternatives = []
    }
  }

  return {
    question_type: type,
    list_id: listId ?? null,
    enunciado: formData.get('enunciado'),
    alternatives,
    gabarito: formData.get('gabarito'),
    comentario: formData.get('comentario') || null,
    subject: formData.get('subject'),
    subject_id: formData.get('subject_id') || null,
    difficulty: formData.get('difficulty'),
  }
}

/**
 * Valida que o gabarito de múltipla escolha existe nas alternativas fornecidas.
 */
export function validateGabarito(
  data: QuestionInput,
): { success: true } | { success: false; errors: { _form: string[] } } {
  if (data.question_type === 'multipla_escolha') {
    const exists = (data.alternatives as Alternative[]).some(
      (a) => a.letra === data.gabarito,
    )
    if (!exists) {
      return {
        success: false,
        errors: { _form: ['O gabarito aponta para uma alternativa que não existe'] },
      }
    }
  }
  return { success: true }
}
