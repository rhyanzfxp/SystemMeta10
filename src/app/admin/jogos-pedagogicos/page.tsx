import { getDisciplines } from '@/services/DisciplineService'
import { getMaterialsByType } from '@/services/MaterialService'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { JogosPedagogicosView } from '@/views/admin/materials/JogosPedagogicosView'

export const dynamic = 'force-dynamic'

export default async function JogosPedagogicosPage() {
  await requireAdminOrProfessor()
  const materials = await getMaterialsByType('jogo')
  const disciplines = await getDisciplines()

  return <JogosPedagogicosView initialData={materials} disciplines={disciplines} />
}
