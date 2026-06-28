import { SupabaseClient } from '@supabase/supabase-js'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { Question, QuestionInput } from '@/models/QuestionModel'

// ─── QuestionRepository ───────────────────────────────────────────────────────

export async function findQuestionById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<Question>> {
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return handleDatabaseError(error, 'findQuestionById')
  return { success: true, data: data as Question }
}

export async function findQuestionsByListId(
  supabase: SupabaseClient,
  listId: string,
): Promise<RepositoryResult<Question[]>> {
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('list_id', listId)
    .order('created_at', { ascending: true })

  if (error) return handleDatabaseError(error, 'findQuestionsByListId')
  return { success: true, data: (data ?? []) as Question[] }
}

export async function findStandaloneQuestions(
  supabase: SupabaseClient,
): Promise<RepositoryResult<Question[]>> {
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('context', 'avulsa')
    .order('created_at', { ascending: false })

  if (error) return handleDatabaseError(error, 'findStandaloneQuestions')
  return { success: true, data: (data ?? []) as Question[] }
}

export async function findListSubjectId(
  supabase: SupabaseClient,
  listId: string,
): Promise<string | null> {
  const { data } = await supabase
    .from('question_lists')
    .select('subject_id')
    .eq('id', listId)
    .single()

  return data?.subject_id ?? null
}

export async function insertQuestion(
  supabase: SupabaseClient,
  payload: Omit<Question, 'id' | 'created_at' | 'updated_at'>,
): Promise<RepositoryResult<Question>> {
  const { data, error } = await supabase
    .from('questions')
    .insert(payload as any)
    .select()
    .single()

  if (error) return handleDatabaseError(error, 'insertQuestion')
  return { success: true, data: data as Question }
}

export async function updateQuestion(
  supabase: SupabaseClient,
  id: string,
  payload: Partial<QuestionInput> & { context?: string },
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('questions')
    .update(payload as any)
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'updateQuestion')
  return { success: true, data: null }
}

export async function updateStandaloneQuestion(
  supabase: SupabaseClient,
  id: string,
  payload: Partial<QuestionInput> & { context?: string },
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('questions')
    .update(payload as any)
    .eq('id', id)
    .eq('context', 'avulsa')

  if (error) return handleDatabaseError(error, 'updateStandaloneQuestion')
  return { success: true, data: null }
}

export async function deleteQuestionById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('questions')
    .delete()
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'deleteQuestionById')
  return { success: true, data: null }
}

export async function deleteStandaloneQuestionById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('questions')
    .delete()
    .eq('id', id)
    .eq('context', 'avulsa')

  if (error) return handleDatabaseError(error, 'deleteStandaloneQuestionById')
  return { success: true, data: null }
}

export async function duplicateQuestionRecord(
  supabase: SupabaseClient,
  originalId: string,
  userId?: string,
): Promise<RepositoryResult<Question>> {
  const { data: original, error: fetchError } = await supabase
    .from('questions')
    .select('*')
    .eq('id', originalId)
    .single()

  if (fetchError || !original) {
    return {
      success: false,
      error: { message: 'Questão não encontrada' },
    }
  }

  const { id, created_at, updated_at, ...rest } = original
  const { data, error: insertError } = await supabase
    .from('questions')
    .insert({
      ...rest,
      enunciado: `(Duplicada) ${original.enunciado}`,
      created_by: userId ?? rest.created_by,
    } as any)
    .select()
    .single()

  if (insertError) return handleDatabaseError(insertError, 'duplicateQuestionRecord')
  return { success: true, data: data as Question }
}

export async function duplicateStandaloneQuestionRecord(
  supabase: SupabaseClient,
  originalId: string,
): Promise<RepositoryResult<Question>> {
  const { data: original, error: fetchError } = await supabase
    .from('questions')
    .select('*')
    .eq('id', originalId)
    .eq('context', 'avulsa')
    .single()

  if (fetchError || !original) {
    return {
      success: false,
      error: { message: 'Questão não encontrada' },
    }
  }

  const { id, created_at, updated_at, ...rest } = original
  const { data, error: insertError } = await supabase
    .from('questions')
    .insert({
      ...rest,
      enunciado: `(Duplicada) ${original.enunciado}`,
      context: 'avulsa',
      list_id: null,
    } as any)
    .select()
    .single()

  if (insertError) return handleDatabaseError(insertError, 'duplicateStandaloneQuestionRecord')
  return { success: true, data: data as Question }
}
