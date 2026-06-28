import { requireAdmin } from '@/lib/auth/guards'
import { getDisciplines } from '@/lib/data/disciplines'
import { DisciplinasView } from '@/views/pages/admin/DisciplinasView'

export const dynamic = 'force-dynamic'

export default async function DisciplinasPage() {
  await requireAdmin()
  
  const disciplines = await getDisciplines()

  return <DisciplinasView disciplines={disciplines} />
}
