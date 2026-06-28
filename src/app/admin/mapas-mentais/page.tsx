import { getDisciplines } from '@/services/DisciplineService'
import { getMaterialsByType } from '@/services/MaterialService'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { MapasMentaisView } from '@/views/admin/materials/MapasMentaisView'

export const dynamic = 'force-dynamic'

export default async function MapasMentaisAdminPage() {
  await requireAdminOrProfessor()
  const materials = await getMaterialsByType('mapa_mental')
  const disciplines = await getDisciplines()

  return <MapasMentaisView initialData={materials} disciplines={disciplines} />
}
