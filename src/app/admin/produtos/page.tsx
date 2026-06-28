import { requireAdmin } from '@/lib/auth/guards'
import { getProducts } from '@/lib/data/products'
import { ProdutosView } from '@/views/pages/admin/ProdutosView'

export default async function ProdutosPage() {
  await requireAdmin()
  const products = await getProducts()

  return <ProdutosView initialData={products} />
}
