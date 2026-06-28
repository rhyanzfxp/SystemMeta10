import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth/guards'
import { revalidatePath } from 'next/cache'
import {
  createTestimonialService,
  updateTestimonialService,
  deleteTestimonialService,
  toggleTestimonialService,
  deleteSuggestionService,
} from '@/services/TestimonialService'

// ─── TestimonialController ────────────────────────────────────────────────────

export async function createTestimonialController(formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const result = await createTestimonialService(supabase, formData)

  if (result.success) {
    revalidatePath('/admin/depoimentos')
    revalidatePath('/')
  }

  return result
}

export async function updateTestimonialController(id: string, formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const result = await updateTestimonialService(supabase, id, formData)

  if (result.success) {
    revalidatePath('/admin/depoimentos')
    revalidatePath('/')
  }

  return result
}

export async function deleteTestimonialController(id: string) {
  await requireAdmin()
  const supabase = createClient()

  const result = await deleteTestimonialService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/depoimentos')
    revalidatePath('/')
  }

  return result
}

export async function toggleTestimonialController(id: string) {
  await requireAdmin()
  const supabase = createClient()

  const result = await toggleTestimonialService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/depoimentos')
    revalidatePath('/')
  }

  return result
}

// ─── SuggestionController ─────────────────────────────────────────────────────

export async function deleteSuggestionController(id: string) {
  await requireAdmin()
  const supabase = createClient()

  const result = await deleteSuggestionService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/sugestoes')
  }

  return result
}
