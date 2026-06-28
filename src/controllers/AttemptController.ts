import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth/guards'
import { revalidatePath } from 'next/cache'
import {
  startAttemptService,
  finishAttemptService,
  answerStandaloneQuestionService,
} from '@/services/AttemptService'

type AttemptActionResult =
  | { success: true; attemptId?: string; score?: number; total?: number; listId?: string; is_correct?: boolean; gabarito?: string; comentario?: string | null; subject?: string }
  | { success: false; errors: Record<string, string[]> }

// ─── AttemptController ────────────────────────────────────────────────────────

export async function startAttemptController(listId: string) {
  await requireAuth()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { success: false, errors: { _form: ['Não autenticado'] } }

  return startAttemptService(supabase, user.id, listId)
}

export async function finishAttemptController(
  attemptId: string,
  answers: Record<string, string>,
) {
  await requireAuth()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { success: false, errors: { _form: ['Não autenticado'] } }

  const result = await finishAttemptService(supabase, user.id, attemptId, answers)

  if (result.success && result.listId) {
    revalidatePath(`/admin/questoes/${result.listId}/respostas`)
  }

  return result
}

// ─── StandaloneAnswer Controller ─────────────────────────────────────────────

export async function answerStandaloneQuestionController(
  questionId: string,
  answer: string,
) {
  const authResult = await requireAuth()
  const supabase = createClient()

  const result = await answerStandaloneQuestionService(
    supabase,
    authResult.profile.id,
    questionId,
    answer,
  )

  if (result.success) {
    revalidatePath('/aluno/questoes-avulsas')
    if (result.subject) revalidatePath(`/aluno/questoes-avulsas/${result.subject}`)
  }

  return result
}
