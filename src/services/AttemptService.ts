import { SupabaseClient } from '@supabase/supabase-js'
import { finishAttemptSchema } from '@/models/AttemptModel'
import {
  findOpenAttempt,
  insertAttempt,
  findAttemptById,
  findQuestionGabaritosByList,
  updateAttemptResult,
  findStandaloneQuestionForAnswer,
  upsertStandaloneAnswer,
} from '@/repositories/AttemptRepository'

type ActionResult =
  | { success: true; attemptId?: string; score?: number; total?: number; listId?: string; is_correct?: boolean; gabarito?: string; comentario?: string | null; subject?: string; message?: string }
  | { success: false; errors: Record<string, string[]> }

// ─── AttemptService ───────────────────────────────────────────────────────────

export async function startAttemptService(
  supabase: SupabaseClient,
  userId: string,
  listId: string,
): Promise<ActionResult> {
  // Verifica se já existe tentativa em aberto
  const openResult = await findOpenAttempt(supabase, userId, listId)

  if (!openResult.success)
    return { success: false, errors: { _form: [openResult.error.message] } }

  if (openResult.data) {
    return { success: true, attemptId: openResult.data.id }
  }

  // Cria nova tentativa
  const insertResult = await insertAttempt(supabase, userId, listId)

  if (!insertResult.success)
    return { success: false, errors: { _form: [insertResult.error.message] } }

  return { success: true, attemptId: insertResult.data.id }
}

export async function finishAttemptService(
  supabase: SupabaseClient,
  userId: string,
  attemptId: string,
  answers: Record<string, string>,
): Promise<ActionResult> {
  const validation = finishAttemptSchema.safeParse({ attemptId, answers })

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  // Busca a tentativa
  const attemptResult = await findAttemptById(supabase, attemptId, userId)

  if (!attemptResult.success)
    return { success: false, errors: { _form: ['Tentativa não encontrada'] } }

  const attempt = attemptResult.data

  // Busca gabaritos para calcular score
  const gabResult = await findQuestionGabaritosByList(supabase, attempt.list_id)

  if (!gabResult.success)
    return { success: false, errors: { _form: ['Erro ao calcular nota'] } }

  const questions = gabResult.data

  // Calcula score
  let score = 0
  for (const q of questions) {
    if (answers[q.id]?.toLowerCase() === q.gabarito.toLowerCase()) {
      score++
    }
  }

  // Finaliza tentativa
  const updateResult = await updateAttemptResult(
    supabase,
    attemptId,
    answers,
    score,
    questions.length,
  )

  if (!updateResult.success)
    return { success: false, errors: { _form: [updateResult.error.message] } }

  return { success: true, score, total: questions.length, listId: attempt.list_id }
}

// ─── StandaloneAnswer Service ─────────────────────────────────────────────────

export async function answerStandaloneQuestionService(
  supabase: SupabaseClient,
  userId: string,
  questionId: string,
  answer: string,
): Promise<ActionResult> {
  const questionResult = await findStandaloneQuestionForAnswer(supabase, questionId)

  if (!questionResult.success)
    return { success: false, errors: { _form: ['Questão não encontrada'] } }

  const question = questionResult.data
  const is_correct = answer === question.gabarito

  const upsertResult = await upsertStandaloneAnswer(supabase, {
    user_id: userId,
    question_id: questionId,
    answer,
    is_correct,
    answered_at: new Date().toISOString(),
  })

  if (!upsertResult.success)
    return { success: false, errors: { _form: ['Erro ao registrar resposta'] } }

  return {
    success: true,
    is_correct,
    gabarito: question.gabarito,
    comentario: question.comentario,
    subject: question.subject,
  }
}
