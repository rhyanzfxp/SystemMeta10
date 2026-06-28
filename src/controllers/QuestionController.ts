import { createClient } from '@/lib/supabase/server'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { revalidatePath } from 'next/cache'
import {
  createQuestionService,
  updateQuestionService,
  deleteQuestionService,
  duplicateQuestionService,
  createStandaloneQuestionService,
  updateStandaloneQuestionService,
  deleteStandaloneQuestionService,
  duplicateStandaloneQuestionService,
} from '@/services/QuestionService'

// ─── QuestionController ───────────────────────────────────────────────────────

export async function createQuestionController(listId: string, formData: FormData) {
  await requireAdminOrProfessor()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = await createQuestionService(supabase, listId, formData, user?.id)

  if (result.success) {
    revalidatePath(`/admin/questoes/${listId}`)
    revalidatePath(`/aluno/questoes/${listId}`)
  }

  return result
}

export async function updateQuestionController(id: string, formData: FormData) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const listId = formData.get('list_id') as string
  const result = await updateQuestionService(supabase, id, formData)

  if (result.success) {
    revalidatePath(`/admin/questoes/${listId}`)
    revalidatePath(`/aluno/questoes/${listId}`)
  }

  return result
}

export async function deleteQuestionController(id: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await deleteQuestionService(supabase, id)

  if (result.success && result.listId) {
    revalidatePath(`/admin/questoes/${result.listId}`)
    revalidatePath(`/aluno/questoes/${result.listId}`)
  }

  return result
}

export async function duplicateQuestionController(questionId: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = await duplicateQuestionService(supabase, questionId, user?.id)

  if (result.success && result.listId) {
    revalidatePath(`/admin/questoes/${result.listId}`)
  }

  return result
}

// ─── StandaloneQuestion Controller ───────────────────────────────────────────

export async function createStandaloneQuestionController(formData: FormData) {
  await requireAdminOrProfessor()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = await createStandaloneQuestionService(supabase, formData, user?.id)

  if (result.success) {
    revalidatePath('/admin/questoes-avulsas')
    revalidatePath('/aluno/questoes-avulsas')
    if (result.subject) revalidatePath(`/aluno/questoes-avulsas/${result.subject}`)
  }

  return result
}

export async function updateStandaloneQuestionController(id: string, formData: FormData) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await updateStandaloneQuestionService(supabase, id, formData)

  if (result.success) {
    revalidatePath('/admin/questoes-avulsas')
    revalidatePath('/aluno/questoes-avulsas')
    if (result.subject) revalidatePath(`/aluno/questoes-avulsas/${result.subject}`)
  }

  return result
}

export async function deleteStandaloneQuestionController(id: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await deleteStandaloneQuestionService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/questoes-avulsas')
    revalidatePath('/aluno/questoes-avulsas')
    if (result.subject) revalidatePath(`/aluno/questoes-avulsas/${result.subject}`)
  }

  return result
}

export async function duplicateStandaloneQuestionController(questionId: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await duplicateStandaloneQuestionService(supabase, questionId)

  if (result.success) {
    revalidatePath('/admin/questoes-avulsas')
    revalidatePath('/aluno/questoes-avulsas')
    if (result.subject) revalidatePath(`/aluno/questoes-avulsas/${result.subject}`)
  }

  return result
}
