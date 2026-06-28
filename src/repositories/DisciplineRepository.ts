import { createClient } from '@/lib/supabase/server'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { DisciplineRow } from '@/models/DisciplineModel'

export async function findAll() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('disciplines')
    .select('*')
    .order('order_index', { ascending: true })

  if (error) {
    console.error('[DisciplineRepository.findAll]', error)
    return []
  }
  return data || []
}

export async function findBySlug(slug: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('disciplines')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  if (error) {
    console.error('[DisciplineRepository.findBySlug]', error)
    return null
  }
  return data
}

export async function insert(payload: Omit<DisciplineRow, 'created_at'>): Promise<RepositoryResult<DisciplineRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('disciplines')
    .insert([payload])
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'DisciplineRepository.insert')
  }
  return { success: true, data: data as DisciplineRow }
}

export async function update(slug: string, payload: Partial<DisciplineRow>): Promise<RepositoryResult<DisciplineRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('disciplines')
    .update(payload)
    .eq('slug', slug)
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'DisciplineRepository.update')
  }
  return { success: true, data: data as DisciplineRow }
}

export async function remove(slug: string): Promise<RepositoryResult<true>> {
  const supabase = createClient()
  const { error } = await supabase
    .from('disciplines')
    .delete()
    .eq('slug', slug)

  if (error) {
    return handleDatabaseError(error, 'DisciplineRepository.remove')
  }
  return { success: true, data: true }
}
