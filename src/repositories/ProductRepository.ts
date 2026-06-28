import { SupabaseClient } from '@supabase/supabase-js'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { Product, ProductInput } from '@/models/ProductModel'

// ─── ProductRepository ────────────────────────────────────────────────────────

export async function findAllProducts(
  supabase: SupabaseClient,
): Promise<RepositoryResult<Product[]>> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return handleDatabaseError(error, 'findAllProducts')
  return { success: true, data: (data ?? []) as Product[] }
}

export async function findProductById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<Product>> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return handleDatabaseError(error, 'findProductById')
  return { success: true, data: data as Product }
}

export async function insertProduct(
  supabase: SupabaseClient,
  payload: ProductInput & { is_active: boolean },
): Promise<RepositoryResult<null>> {
  const { error } = await supabase.from('products').insert(payload as any)

  if (error) return handleDatabaseError(error, 'insertProduct')
  return { success: true, data: null }
}

export async function updateProductById(
  supabase: SupabaseClient,
  id: string,
  payload: Partial<ProductInput>,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase
    .from('products')
    .update(payload as any)
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'updateProductById')
  return { success: true, data: null }
}

export async function deleteProductById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { error } = await supabase.from('products').delete().eq('id', id)

  if (error) return handleDatabaseError(error, 'deleteProductById')
  return { success: true, data: null }
}

export async function toggleProductActiveById(
  supabase: SupabaseClient,
  id: string,
): Promise<RepositoryResult<null>> {
  const { data: product, error: fetchError } = await supabase
    .from('products')
    .select('is_active')
    .eq('id', id)
    .single()

  if (fetchError || !product)
    return { success: false, error: { message: 'Produto não encontrado' } }

  const { error } = await supabase
    .from('products')
    .update({ is_active: !product.is_active })
    .eq('id', id)

  if (error) return handleDatabaseError(error, 'toggleProductActiveById')
  return { success: true, data: null }
}
