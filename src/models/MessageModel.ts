import type { Database } from '@/lib/supabase/types'

export type Message = Database['public']['Tables']['messages']['Row']
