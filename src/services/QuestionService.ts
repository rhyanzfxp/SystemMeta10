import { SupabaseClient } from '@supabase/supabase-js'
import {
  questionSchema,
  parseQuestionFormData,
  validateGabarito,
  QuestionInput,
} from '@/models/QuestionModel'
import {
  findListSubjectId,
  insertQuestion,
  updateQuestion,
  updateStandaloneQuestion,
  deleteQuestionById,
  deleteStandaloneQuestionById,
  duplicateQuestionRecord,
  duplicateStandaloneQuestionRecord,
} from '@/repositories/QuestionRepository'

type ActionResult =
  | { success: true; message?: string }
  | { success: false; errors: Record<string, string[]> }

// ─── QuestionService ──────────────────────────────────────────────────────────

export async function createQuestionService(
  supabase: SupabaseClient,
  listId: string,
  formData: FormData,
  userId?: string,
): Promise<ActionResult> {
  const rawData = parseQuestionFormData(formData, listId)
  const validation = questionSchema.safeParse(rawData)

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const gabValidation = validateGabarito(validation.data)
  if (!gabValidation.success) return gabValidation

  const subjectId = await findListSubjectId(supabase, listId)

  const result = await insertQuestion(supabase, {
    ...validation.data,
    context: 'simulado',
    subject_id: subjectId,
    created_by: userId ?? null,
  })

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Questão criada com sucesso' }
}

export async function updateQuestionService(
  supabase: SupabaseClient,
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  const listId = formData.get('list_id') as string
  const rawData = parseQuestionFormData(formData, listId)
  const validation = questionSchema.safeParse(rawData)

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const gabValidation = validateGabarito(validation.data)
  if (!gabValidation.success) return gabValidation

  const result = await updateQuestion(supabase, id, {
    ...validation.data,
    context: 'simulado',
  })

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Questão atualizada com sucesso' }
}

export async function deleteQuestionService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult & { listId?: string }> {
  // Busca list_id antes de deletar para poder revalidar
  const { data: question } = await supabase
    .from('questions')
    .select('list_id')
    .eq('id', id)
    .single()

  if (!question)
    return { success: false, errors: { _form: ['Questão não encontrada'] } }

  const result = await deleteQuestionById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Questão deletada com sucesso', listId: question.list_id }
}

export async function duplicateQuestionService(
  supabase: SupabaseClient,
  questionId: string,
  userId?: string,
): Promise<ActionResult & { listId?: string }> {
  const result = await duplicateQuestionRecord(supabase, questionId, userId)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, listId: (result.data as any).list_id }
}

// ─── StandaloneQuestion Services ─────────────────────────────────────────────

export async function createStandaloneQuestionService(
  supabase: SupabaseClient,
  formData: FormData,
  userId?: string,
): Promise<ActionResult & { subject?: string }> {
  const rawData = parseQuestionFormData(formData, null)
  const validation = questionSchema.safeParse(rawData)

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const gabValidation = validateGabarito(validation.data)
  if (!gabValidation.success) return gabValidation

  const result = await insertQuestion(supabase, {
    ...validation.data,
    context: 'avulsa',
    list_id: null,
    created_by: userId ?? null,
  })

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Questão criada com sucesso', subject: validation.data.subject }
}

export async function updateStandaloneQuestionService(
  supabase: SupabaseClient,
  id: string,
  formData: FormData,
): Promise<ActionResult & { subject?: string }> {
  const rawData = parseQuestionFormData(formData, null)
  const validation = questionSchema.safeParse(rawData)

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const gabValidation = validateGabarito(validation.data)
  if (!gabValidation.success) return gabValidation

  const result = await updateStandaloneQuestion(supabase, id, {
    ...validation.data,
    context: 'avulsa',
    list_id: null,
  })

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Questão atualizada com sucesso', subject: validation.data.subject }
}

export async function deleteStandaloneQuestionService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult & { subject?: string }> {
  const { data: question } = await supabase
    .from('questions')
    .select('subject')
    .eq('id', id)
    .eq('context', 'avulsa')
    .single()

  if (!question)
    return { success: false, errors: { _form: ['Questão não encontrada'] } }

  const result = await deleteStandaloneQuestionById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Questão deletada com sucesso', subject: question.subject }
}

export async function duplicateStandaloneQuestionService(
  supabase: SupabaseClient,
  questionId: string,
): Promise<ActionResult & { subject?: string }> {
  const result = await duplicateStandaloneQuestionRecord(supabase, questionId)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, subject: (result.data as any).subject }
}
