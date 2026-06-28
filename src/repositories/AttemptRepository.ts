import { SupabaseClient } from '@supabase/supabase-js'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { Attempt, StandaloneAnswer } from '@/models/AttemptModel'

// ─── AttemptRepository ────────────────────────────────────────────────────────

export async function findOpenAttempt(
  supabase: SupabaseClient,
  userId: string,
  listId: string,
): Promise<RepositoryResult<Attempt | null>> {
  const { data, error } = await supabase
    .from('attempts')
    .select('*')
    .eq('user_id', userId)
    .eq('list_id', listId)
    .is('finished_at', null)
    .order('started_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) return handleDatabaseError(error, 'findOpenAttempt')
  return { success: true, data: data as Attempt | null }
}

export async function insertAttempt(
  supabase: SupabaseClient,
  userId: string,
  listId: string,
): Promise<RepositoryResult<{ id: string }>> {
  const { data, error } = await supabase
    .from('attempts')
    .insert({ user_id: userId, list_id: listId, answers: {} })
    .select('id')
    .single()

  if (error) return handleDatabaseError(error, 'insertAttempt')
  return { success: true, data: data as { id: string } }
}

export async function findAttemptById(
  supabase: SupabaseClient,
  attemptId: string,
  userId: string,
): Promise<RepositoryResult<Attempt>> {
  const { data, error } = await supabase
    .from('attempts')
    .select('*, list:question_lists(id)')
    .eq('id', attemptId)
    .eq('user_id', userId)
    .single()

  if (error) return handleDatabaseError(error, 'findAttemptById')
  return { success: true, data: data as Attempt }
}

export async function findQuestionGabaritosByList(
  supabase: SupabaseClient,
  listId: string,
): Promise<RepositoryResult<Array<{ id: string; gabarito: string }>>> {
  const { data, error } = await supabase
    .from('questions')
    .select('id, gabarito')
    .eq('list_id', listId)

  if (error) return handleDatabaseError(error, 'findQuestionGabaritosByList')
  return { success: true, data: (data ?? []) as Array<{ id: string; gabarito: string }> }
}

export async function updateAttemptResult(
  supabase: SupabaseClient,
  attemptId: string,
  answers: Record<string, string>,
  score: number,
  totalQuestions: number,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('attempts')
    .update({
      finished_at: new Date().toISOString(),
      answers,
      score,
      total_questions: totalQuestions,
    })
    .eq('id', attemptId)

  if (error) return handleDatabaseError(error, 'updateAttemptResult')
  return { success: true, data: null }
}

// ─── StandaloneAnswerRepository ───────────────────────────────────────────────

export async function findStandaloneQuestionForAnswer(
  supabase: SupabaseClient,
  questionId: string,
): Promise<RepositoryResult<{ gabarito: string; question_type: string; comentario: string | null; subject: string }>> {
  const { data, error } = await supabase
    .from('questions')
    .select('gabarito, question_type, comentario, subject')
    .eq('id', questionId)
    .eq('context', 'avulsa')
    .single()

  if (error) return handleDatabaseError(error, 'findStandaloneQuestionForAnswer')
  return { success: true, data: data as any }
}

export async function upsertStandaloneAnswer(
  supabase: SupabaseClient,
  payload: StandaloneAnswer,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('standalone_answers')
    .upsert(payload, { onConflict: 'user_id,question_id' })

  if (error) return handleDatabaseError(error, 'upsertStandaloneAnswer')
  return { success: true, data: null }
}
