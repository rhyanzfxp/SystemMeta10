import { createClient } from '@/lib/supabase/server'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { MaterialRow } from '@/models/MaterialModel'

export async function findAll() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('materials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[MaterialRepository.findAll]', error)
    return []
  }
  return data || []
}

export async function findByType(type: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('materials')
    .select('*')
    .eq('type', type)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[MaterialRepository.findByType]', error)
    return []
  }
  return data || []
}

export async function findById(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('materials')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    console.error('[MaterialRepository.findById]', error)
    return null
  }
  return data
}

export async function findByTypeAndSubject(type: string, subject: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('materials')
    .select('*')
    .eq('type', type)
    .eq('subject', subject)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[MaterialRepository.findByTypeAndSubject]', error)
    return []
  }
  return data || []
}

export async function insert(payload: Omit<MaterialRow, 'id' | 'created_at' | 'updated_at'>): Promise<RepositoryResult<MaterialRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('materials')
    .insert([payload])
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'MaterialRepository.insert')
  }
  return { success: true, data: data as MaterialRow }
}

export async function update(id: string, payload: Partial<Omit<MaterialRow, 'id' | 'created_at'>>): Promise<RepositoryResult<MaterialRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('materials')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'MaterialRepository.update')
  }
  return { success: true, data: data as MaterialRow }
}

export async function remove(id: string): Promise<RepositoryResult<true>> {
  const supabase = createClient()
  const { error } = await supabase
    .from('materials')
    .delete()
    .eq('id', id)

  if (error) {
    return handleDatabaseError(error, 'MaterialRepository.remove')
  }
  return { success: true, data: true }
}
