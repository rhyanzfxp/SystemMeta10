import { getDisciplines } from '@/services/DisciplineService'
import { getMaterialsByType } from '@/services/MaterialService'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { AtividadesPdfView } from '@/views/admin/materials/AtividadesPdfView'

export const dynamic = 'force-dynamic'

export default async function AtividadesPdfPage() {
  await requireAdminOrProfessor()
  const materials = await getMaterialsByType('atividade_pdf')
  const disciplines = await getDisciplines()

  return <AtividadesPdfView initialData={materials} disciplines={disciplines} />
}
