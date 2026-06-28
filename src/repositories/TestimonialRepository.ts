import { SupabaseClient } from '@supabase/supabase-js'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { Testimonial, TestimonialInput } from '@/models/TestimonialModel'

// ─── TestimonialRepository ────────────────────────────────────────────────────

export async function findAllTestimonials(
  supabase: SupabaseClient,
): Promise<RepositoryResult<Testimonial[]>> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return handleDatabaseError(error, 'findAllTestimonials')
  return { success: true, data: (data ?? []) as Testimonial[] }
}

export async function insertTestimonial(
  supabase: SupabaseClient,
  payload: TestimonialInput & { is_active: boolean },
): Promise<RepositoryResult<null>> {
  const { error } = await supabase.from('testimonials').insert(payload)

  if (error) return handleDatabaseError(error, 'insertTestimonial')
  return { success: true, data: null }
}

export async function updateTestimonialById(
  supabase: SupabaseClient,
  id: string,
  payload: Partial<TestimonialInput>,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase.from('testimonials').update(payload).eq('id', id)

  if (error) return handleDatabaseError(error, 'updateTestimonialById')
  return { success: true, data: null }
}

export async function deleteTestimonialById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase.from('testimonials').delete().eq('id', id)

  if (error) return handleDatabaseError(error, 'deleteTestimonialById')
  return { success: true, data: null }
}

export async function toggleTestimonialActiveById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { data: testimonial, error: fetchError } = await supabase
    .from('testimonials')
    .select('is_active')
    .eq('id', id)
    .single()

  if (fetchError || !testimonial)
    return { success: false, error: { message: 'Depoimento não encontrado' } }

  const { error } = await supabase
    .from('testimonials')
    .update({ is_active: !testimonial.is_active })
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'toggleTestimonialActiveById')
  return { success: true, data: null }
}

// ─── SuggestionRepository ─────────────────────────────────────────────────────

export async function deleteSuggestionById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('suggestions' as any)
    .delete()
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'deleteSuggestionById')
  return { success: true, data: null }
}
