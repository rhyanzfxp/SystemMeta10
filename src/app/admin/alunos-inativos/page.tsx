import { requireAdmin } from '@/lib/auth/guards'
import { getInactiveStudents } from '@/lib/data/users'
import { AlunosInativosView } from '@/views/pages/admin/AlunosInativosView'

export const dynamic = 'force-dynamic'

export default async function AlunosInativosPage() {
  await requireAdmin()
  const inactiveStudents = await getInactiveStudents()
  
  return <AlunosInativosView students={inactiveStudents} />
}
