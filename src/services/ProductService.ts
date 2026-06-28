import { SupabaseClient } from '@supabase/supabase-js'
import { productSchema, ProductInput } from '@/models/ProductModel'
import {
  insertProduct,
  updateProductById,
  deleteProductById,
  toggleProductActiveById,
} from '@/repositories/ProductRepository'

type ActionResult =
  | { success: true; message?: string }
  | { success: false; errors: Record<string, string[]> }

function parseFormData(formData: FormData) {
  return {
    tipo: formData.get('tipo'),
    name: formData.get('name'),
    price: Number(formData.get('price')),
    hotmart_link: formData.get('hotmart_link') || '',
    arquivo_url: formData.get('arquivo_url') || '',
    description: formData.get('description') || undefined,
  }
}

// ─── ProductService ───────────────────────────────────────────────────────────

export async function createProductService(
  supabase: SupabaseClient,
  formData: FormData,
): Promise<ActionResult> {
  const validation = productSchema.safeParse(parseFormData(formData))

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const result = await insertProduct(supabase, { ...validation.data, is_active: true })

  if (!result.success)
    return { success: false, errors: { _form: ['Erro ao criar produto'] } }

  return { success: true, message: 'Produto criado com sucesso' }
}

export async function updateProductService(
  supabase: SupabaseClient,
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  const validation = productSchema.safeParse(parseFormData(formData))

  if (!validation.success)
    return { success: false, errors: validation.error.flatten().fieldErrors }

  const result = await updateProductById(supabase, id, validation.data)

  if (!result.success)
    return { success: false, errors: { _form: ['Erro ao atualizar produto'] } }

  return { success: true, message: 'Produto atualizado' }
}

export async function deleteProductService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await deleteProductById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: ['Erro ao deletar produto'] } }

  return { success: true, message: 'Produto deletado' }
}

export async function toggleProductService(
  supabase: SupabaseClient,
  id: string,
): Promise<ActionResult> {
  const result = await toggleProductActiveById(supabase, id)

  if (!result.success)
    return { success: false, errors: { _form: [result.error.message] } }

  return { success: true, message: 'Status do produto alterado' }
}
