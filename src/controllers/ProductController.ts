import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth/guards'
import { revalidatePath } from 'next/cache'
import {
  createProductService,
  updateProductService,
  deleteProductService,
  toggleProductService,
} from '@/services/ProductService'

// ─── ProductController ────────────────────────────────────────────────────────

export async function createProductController(formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const result = await createProductService(supabase, formData)

  if (result.success) {
    revalidatePath('/admin/produtos')
    revalidatePath('/aluno/loja')
  }

  return result
}

export async function updateProductController(id: string, formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const result = await updateProductService(supabase, id, formData)

  if (result.success) {
    revalidatePath('/admin/produtos')
    revalidatePath('/aluno/loja')
  }

  return result
}

export async function deleteProductController(id: string) {
  await requireAdmin()
  const supabase = createClient()

  const result = await deleteProductService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/produtos')
    revalidatePath('/aluno/loja')
  }

  return result
}

export async function toggleProductController(id: string) {
  await requireAdmin()
  const supabase = createClient()

  const result = await toggleProductService(supabase, id)

  if (result.success) {
    revalidatePath('/admin/produtos')
    revalidatePath('/aluno/loja')
  }

  return result
}
