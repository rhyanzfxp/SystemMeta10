import { createClient } from '@/lib/supabase/server'
import { handleDatabaseError, RepositoryResult } from './BaseRepository'
import { Database } from '@/lib/supabase/types'

type UserRow = Database['public']['Tables']['users']['Row']
type SubscriptionRow = Database['public']['Tables']['subscriptions']['Row']
type PlanRow = Database['public']['Tables']['plans']['Row']


export async function findUserById(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .select(`
      *,
      subscription:subscriptions(
        *,
        plan:plans(*)
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('[UserRepository.findUserById]', error)
    return null
  }
  return data
}

export async function findUserRoleAndProfile(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .select('id, email, nome, role')
    .eq('id', id)
    .single()

  if (error) {
    console.error('[UserRepository.findUserRoleAndProfile]', error)
    return null
  }
  return data
}

export async function findAllUsers() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .select(`
      *,
      subscription:subscriptions(
        *,
        plan:plans(*)
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[UserRepository.findAllUsers]', error)
    return []
  }
  return data || []
}

export async function findStudentsByRole(role: 'aluno') {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .select(`
      id, nome, email, role, created_at,
      subscriptions(status, expires_at, created_at, plan:plans(name))
    `)
    .eq('role', role)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[UserRepository.findStudentsByRole]', error)
    return []
  }
  return data || []
}

export async function findProfessores() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .select('id, nome, email, role, created_at')
    .eq('role', 'professor')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[UserRepository.findProfessores]', error)
    return []
  }
  return data || []
}

export async function updateUserProfile(id: string, payload: Partial<UserRow>): Promise<RepositoryResult<UserRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'UserRepository.updateUserProfile')
  }
  return { success: true, data: data as UserRow }
}

export async function getProfessorCounters(professorIds: string[], startDate: string) {
  const supabase = createClient()
  
  const [questions, lists, materials] = await Promise.all([
    supabase.from('questions').select('created_by, created_at').in('created_by', professorIds).gte('created_at', startDate),
    supabase.from('question_lists').select('created_by, created_at').in('created_by', professorIds).gte('created_at', startDate),
    supabase.from('materials').select('created_by, created_at, type').in('created_by', professorIds).gte('created_at', startDate),
  ])

  return {
    questions: questions.data || [],
    lists: lists.data || [],
    materials: materials.data || [],
  }
}

export async function findActiveSubscriptionByUserId(userId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .maybeSingle()

  if (error) {
    console.error('[UserRepository.findActiveSubscriptionByUserId]', error)
    return null
  }
  return data
}

export async function updateSubscription(id: string, payload: Partial<SubscriptionRow>): Promise<RepositoryResult<SubscriptionRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('subscriptions')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'UserRepository.updateSubscription')
  }
  return { success: true, data: data as SubscriptionRow }
}

export async function insertSubscription(payload: Omit<SubscriptionRow, 'id' | 'created_at' | 'updated_at' | 'cancelled_at'>): Promise<RepositoryResult<SubscriptionRow>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('subscriptions')
    .insert([payload])
    .select()
    .single()

  if (error) {
    return handleDatabaseError(error, 'UserRepository.insertSubscription')
  }
  return { success: true, data: data as SubscriptionRow }
}

export async function insertSubscriptionLog(payload: {
  user_id: string
  admin_id: string
  plan_id: string
  action: string
  previous_expires_at: string | null
  new_expires_at: string
  notes?: string
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('subscription_logs')
    .insert([payload])
    .select()
    .single()

  if (error) {
    console.error('[UserRepository.insertSubscriptionLog]', error)
  }
  return data
}

