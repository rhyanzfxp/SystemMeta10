import { createClient } from '@/lib/supabase/server'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { SubjectRow } from '@/models/SubjectModel'

export async function findAll() {
  const supabase = createClient()
  const { data, error } = await (supabase as any)
    .from('subjects')
    .select('*')
    .order('discipline')
    .order('name')

  if (error) {
    console.error('[SubjectRepository.findAll]', error)
    return []
  }
  return data as SubjectRow[]
}

export async function findByDiscipline(discipline: string) {
  const supabase = createClient()
  const { data, error } = await (supabase as any)
    .from('subjects')
    .select('*')
    .eq('discipline', discipline)
    .order('name')

  if (error) {
    console.error('[SubjectRepository.findByDiscipline]', error)
    return []
  }
  return data as SubjectRow[]
}

export async function findById(id: string) {
  const supabase = createClient()
  const { data, error } = await (supabase as any)
    .from('subjects')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    console.error('[SubjectRepository.findById]', error)
    return null
  }
  return data as SubjectRow
}

export async function insert(payload: { discipline: string; name: string; created_by: string | null }): Promise<RepositoryResult<SubjectRow>> {
  const supabase = createClient()
  const { data, error } = await (supabase as any)
    .from('subjects')
    .insert([payload])
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'SubjectRepository.insert')
  }
  return { success: true, data: data as SubjectRow }
}

export async function update(id: string, payload: { discipline: string; name: string }): Promise<RepositoryResult<SubjectRow>> {
  const supabase = createClient()
  const { data, error } = await (supabase as any)
    .from('subjects')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'SubjectRepository.update')
  }
  return { success: true, data: data as SubjectRow }
}

export async function remove(id: string): Promise<RepositoryResult<true>> {
  const supabase = createClient()
  const { error } = await (supabase as any)
    .from('subjects')
    .delete()
    .eq('id', id)

  if (error) {
    return handleDatabaseError(error, 'SubjectRepository.remove')
  }
  return { success: true, data: true }
}
