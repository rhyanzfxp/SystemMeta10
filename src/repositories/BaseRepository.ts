import { PostgrestError } from '@supabase/supabase-js'

/** Discriminated union: o TypeScript sabe exatamente qual propriedade existe em cada caso. */
export type RepositorySuccess<T> = { success: true; data: T }
export type RepositoryError = { success: false; error: { message: string; details?: string | null } }
export type RepositoryResult<T> = RepositorySuccess<T> | RepositoryError

/**
 * Trata erros do Supabase de forma padronizada, logando no console do servidor
 * e retornando uma estrutura de erro consistente para a camada de Service/Controller.
 */
export function handleDatabaseError(error: PostgrestError, context: string): RepositoryError {
  console.error(`[DB Error][${context}]:`, {
    message: error.message,
    details: error.details,
    hint: error.hint,
    code: error.code,
  })

  return {
    success: false,
    error: {
      message: error.message || 'Ocorreu um erro no banco de dados.',
      details: error.details,
    },
  }
}
