import { requireAdmin } from '@/lib/auth/guards'
import { getActiveStudents } from '@/lib/data/users'
import { AlunosAtivosView } from '@/views/pages/admin/AlunosAtivosView'

export const dynamic = 'force-dynamic'

export default async function AlunosAtivosPage() {
  await requireAdmin()
  const activeStudents = await getActiveStudents()
  
  return <AlunosAtivosView students={activeStudents} />
}
