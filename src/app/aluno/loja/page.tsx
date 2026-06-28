import { requireAuth } from '@/lib/auth/guards'
import { getProducts } from '@/lib/data/products'
import { LojaView } from '@/views/pages/aluno/LojaView'

export default async function LojaPage() {
  await requireAuth()
  const products = await getProducts()
  const activeProducts = products.filter(p => p.is_active)

  return <LojaView products={activeProducts} />
}
