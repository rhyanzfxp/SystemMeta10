import { SupabaseClient } from '@supabase/supabase-js'
import { questionListSchema, QuestionListInput } from '@/models/QuestionListModel'
import {
  insertQuestionList,
  updateQuestionList,
  deleteQuestionListById,
  toggleQuestionListActiveById,
  duplicateQuestionListRecord,
} from '@/repositories/QuestionListRepository'

type ActionResult =
  | { success: true; message?: string; [key: string]: unknown }
  | { success: false; errors: Record<string, string[]> }

// ─── QuestionListService ──────────────────────────────────────────────────────

function parseFormData(formData: FormData): QuestionListInput {
  return {
    name: formData.get('name') as string,
    subject: formData.get('subject') as any,
    subject_id: (formData.get('subject_id') as string) || null,
    description: (formData.get('description') as string) || undefined,
    is_active: formData.get('is_active') === 'true',
  }
}

export async function createQuestionListService(
  supabase: SupabaseClient,
  formData: FormData,
  userId?: string,
): Promise<ActionResult> {
  const validation = questionListSchema.safeParse(parseFormData(formData))

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const result = await insertQuestionList(supabase, {
    ...validation.data,
    created_by: userId,
  })

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Lista criada com sucesso', list: result.data }
}

export async function updateQuestionListService(
  supabase: SupabaseClient,
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  const validation = questionListSchema.safeParse(parseFormData(formData))

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const result = await updateQuestionList(supabase, id, validation.data)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Lista atualizada com sucesso' }
}

export async function deleteQuestionListService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await deleteQuestionListById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Lista deletada com sucesso' }
}

export async function toggleQuestionListService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await toggleQuestionListActiveById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Status da lista alterado' }
}

export async function duplicateQuestionListService(
  supabase: SupabaseClient,
  listId: string,
  userId?: string,
): Promise<ActionResult> {
  const result = await duplicateQuestionListRecord(supabase, listId, userId)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return {
    success: true,
    newListId: result.data.newListId,
    questionsCopied: result.data.questionsCopied,
  }
}
