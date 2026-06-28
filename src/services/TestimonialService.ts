import { SupabaseClient } from '@supabase/supabase-js'
import { testimonialSchema } from '@/models/TestimonialModel'
import {
  insertTestimonial,
  updateTestimonialById,
  deleteTestimonialById,
  toggleTestimonialActiveById,
  deleteSuggestionById,
} from '@/repositories/TestimonialRepository'

type ActionResult =
  | { success: true; message?: string }
  | { success: false; errors: Record<string, string[]> }

function parseFormData(formData: FormData) {
  return {
    author_name: formData.get('author_name'),
    text: formData.get('text'),
    rating: Number(formData.get('rating')),
  }
}

// ─── TestimonialService ───────────────────────────────────────────────────────

export async function createTestimonialService(
  supabase: SupabaseClient,
  formData: FormData,
): Promise<ActionResult> {
  const validation = testimonialSchema.safeParse(parseFormData(formData))

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const result = await insertTestimonial(supabase, { ...validation.data, is_active: true })

  if (!result.success)
    return { success: false, errors: { _form: ['Erro ao criar depoimento'] } }

  return { success: true, message: 'Depoimento criado com sucesso' }
}

export async function updateTestimonialService(
  supabase: SupabaseClient,
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  const validation = testimonialSchema.safeParse(parseFormData(formData))

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const result = await updateTestimonialById(supabase, id, validation.data)

  if (!result.success)
    return { success: false, errors: { _form: ['Erro ao atualizar depoimento'] } }

  return { success: true, message: 'Depoimento atualizado' }
}

export async function deleteTestimonialService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await deleteTestimonialById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: ['Erro ao deletar depoimento'] } }

  return { success: true, message: 'Depoimento deletado' }
}

export async function toggleTestimonialService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await toggleTestimonialActiveById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Status alterado com sucesso' }
}

// ─── SuggestionService ────────────────────────────────────────────────────────

export async function deleteSuggestionService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await deleteSuggestionById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true }
}
