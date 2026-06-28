import { SupabaseClient } from '@supabase/supabase-js'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { QuestionList, QuestionListInput } from '@/models/QuestionListModel'
import { Question } from '@/models/QuestionModel'

// ─── QuestionListRepository ───────────────────────────────────────────────────

export async function findQuestionListById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<QuestionList>> {
  const { data, error } = await supabase
    .from('question_lists')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return handleDatabaseError(error, 'findQuestionListById')
  return { success: true, data: data as QuestionList }
}

export async function findAllQuestionLists(
  supabase: SupabaseClient,
): Promise<RepositoryResult<QuestionList[]>> {
  const { data, error } = await supabase
    .from('question_lists')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return handleDatabaseError(error, 'findAllQuestionLists')
  return { success: true, data: (data ?? []) as QuestionList[] }
}

export async function insertQuestionList(
  supabase: SupabaseClient,
  payload: QuestionListInput & { created_by?: string },
): Promise<RepositoryResult<QuestionList>> {
  const { data, error } = await supabase
    .from('question_lists')
    .insert(payload)
    .select()
    .single()

  if (error) return handleDatabaseError(error, 'insertQuestionList')
  return { success: true, data: data as QuestionList }
}

export async function updateQuestionList(
  supabase: SupabaseClient,
  id: string,
  payload: Partial<QuestionListInput>,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('question_lists')
    .update(payload)
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'updateQuestionList')
  return { success: true, data: null }
}

export async function deleteQuestionListById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('question_lists')
    .delete()
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'deleteQuestionListById')
  return { success: true, data: null }
}

export async function toggleQuestionListActiveById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  // Primeiro busca o estado atual
  const { data: list, error: fetchError } = await supabase
    .from('question_lists')
    .select('is_active')
    .eq('id', id)
    .single()

  if (fetchError || !list) {
    return {
      success: false,
      error: { message: 'Lista não encontrada' },
    }
  }

  const { error } = await supabase
    .from('question_lists')
    .update({ is_active: !list.is_active })
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'toggleQuestionListActiveById')
  return { success: true, data: null }
}

export async function duplicateQuestionListRecord(
  supabase: SupabaseClient,
  listId: string,
  userId?: string,
): Promise<RepositoryResult<{ newListId: string; questionsCopied: number }>> {
  // 1. Busca lista original
  const { data: originalList, error: fetchError } = await supabase
    .from('question_lists')
    .select('*')
    .eq('id', listId)
    .single()

  if (fetchError || !originalList) {
    return { success: false, error: { message: 'Lista não encontrada' } }
  }

  // 2. Cria nova lista (inativa para revisão)
  const { id, created_at, updated_at, ...rest } = originalList
  const { data: newList, error: insertListError } = await supabase
    .from('question_lists')
    .insert({
      ...rest,
      name: `(Duplicada) ${originalList.name}`,
      is_active: false,
      created_by: userId ?? rest.created_by,
    })
    .select('id')
    .single()

  if (insertListError || !newList) {
    return {
      success: false,
      error: { message: insertListError?.message ?? 'Erro ao duplicar lista' },
    }
  }

  // 3. Busca questões da lista original
  const { data: originalQuestions, error: fetchQError } = await supabase
    .from('questions')
    .select('*')
    .eq('list_id', listId)

  if (fetchQError) {
    // Lista foi criada, mas questões falharam ao buscar
    return {
      success: true,
      data: { newListId: newList.id, questionsCopied: 0 },
    }
  }

  // 4. Duplica questões com o novo list_id
  if (originalQuestions && originalQuestions.length > 0) {
    const questionsToInsert = originalQuestions.map((q: Question) => {
      const { id: qid, created_at: qc, updated_at: qu, ...qRest } = q as any
      return { ...qRest, list_id: newList.id }
    })

    const { error: insertQError } = await supabase
      .from('questions')
      .insert(questionsToInsert)

    if (insertQError) {
      return {
        success: false,
        error: {
          message: 'Lista criada mas questões falharam: ' + insertQError.message,
        },
      }
    }
  }

  return {
    success: true,
    data: {
      newListId: newList.id,
      questionsCopied: originalQuestions?.length ?? 0,
    },
  }
}
