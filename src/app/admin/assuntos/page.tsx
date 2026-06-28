import { getDisciplines } from '@/lib/data/disciplines'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { getAllSubjects } from '@/lib/data/subjects'
import { AssuntosView } from '@/views/pages/admin/AssuntosView'

export const dynamic = 'force-dynamic'

export default async function AssuntosPage() {
  await requireAdminOrProfessor()
  
  const subjects = await getAllSubjects()

  const disciplines = await getDisciplines()

  return <AssuntosView subjects={subjects}  disciplines={disciplines} />
}
