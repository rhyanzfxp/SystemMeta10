import { createClient } from '@/lib/supabase/server'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { revalidatePath } from 'next/cache'
import {
  createQuestionListService,
  updateQuestionListService,
  deleteQuestionListService,
  toggleQuestionListService,
  duplicateQuestionListService,
} from '@/services/QuestionListService'

// ─── QuestionListController ───────────────────────────────────────────────────

export async function createQuestionListController(formData: FormData) {
  await requireAdminOrProfessor()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = await createQuestionListService(supabase, formData, user?.id)

  if (result.success) {
    revalidatePath('/admin/questoes')
    revalidatePath('/aluno/questoes')
  }

  return result
}

export async function updateQuestionListController(id: string, formData: FormData) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await updateQuestionListService(supabase, id, formData)

  if (result.success) {
    revalidatePath('/admin/questoes')
    revalidatePath(`/admin/questoes/${id}`)
    revalidatePath('/aluno/questoes')
  }

  return result
}

export async function deleteQuestionListController(id: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await deleteQuestionListService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/questoes')
    revalidatePath('/aluno/questoes')
  }

  return result
}

export async function toggleQuestionListController(id: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()

  const result = await toggleQuestionListService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/questoes')
    revalidatePath(`/admin/questoes/${id}`)
    revalidatePath('/aluno/questoes')
  }

  return result
}

export async function duplicateQuestionListController(listId: string) {
  await requireAdminOrProfessor()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = await duplicateQuestionListService(supabase, listId, user?.id)

  if (result.success) {
    revalidatePath('/admin/questoes')
  }

  return result
}
