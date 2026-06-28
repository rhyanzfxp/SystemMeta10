import { createClient } from '@/lib/supabase/server'
import type { Message } from '@/models/MessageModel'

export async function fetchMessages(): Promise<Message[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('[fetchMessages]', error)
    return []
  }
  return data ?? []
}

export async function fetchUnreadMessagesCount(): Promise<number> {
  const supabase = createClient()
  const { count, error } = await supabase
    .from('messages')
    .select('*', { count: 'exact', head: true })
    .eq('is_read', false)
  
  if (error) {
    console.error('[fetchUnreadMessagesCount]', error)
    return 0
  }
  return count ?? 0
}

export async function fetchMessageById(id: string): Promise<Message | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) {
    console.error('[fetchMessageById]', error)
    return null
  }
  return data
}
