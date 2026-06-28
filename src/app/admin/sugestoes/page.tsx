import { requireAdmin } from '@/lib/auth/guards'
import { getAllSuggestions } from '@/lib/data/suggestions'
import { SugestoesAdminView } from '@/views/pages/admin/SugestoesAdminView'

export const dynamic = 'force-dynamic'

export default async function AdminSugestoesPage() {
  await requireAdmin()
  const suggestions = await getAllSuggestions()
  
  return <SugestoesAdminView suggestions={suggestions} />
}
