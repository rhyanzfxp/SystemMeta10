import { requireAuth } from '@/lib/auth/guards'
import { getMySuggestions } from '@/lib/data/suggestions'
import { SugestoesView } from '@/views/pages/aluno/SugestoesView'

export const dynamic = 'force-dynamic'

export default async function SugestoesPage() {
  const session = await requireAuth()
  const suggestions = await getMySuggestions(session.profile.id)
  
  return <SugestoesView suggestions={suggestions} />
}
