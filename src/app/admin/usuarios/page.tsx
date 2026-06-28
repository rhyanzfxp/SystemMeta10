import { requireAdmin } from '@/lib/auth/guards'
import { getUsers } from '@/lib/data/users'
import { getPlans } from '@/lib/data/plans'
import { UsuariosView } from '@/views/pages/admin/UsuariosView'

export default async function UsuariosPage() {
  const { profile } = await requireAdmin()
  const [users, plans] = await Promise.all([getUsers(), getPlans()])

  return <UsuariosView initialData={users} initialPlans={plans} currentUserId={profile.id} />
}
