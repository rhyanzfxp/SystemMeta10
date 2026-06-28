import { requireAdmin } from '@/lib/auth/guards'
import { getTestimonials } from '@/lib/data/testimonials'
import { DepoimentosView } from '@/views/pages/admin/DepoimentosView'

export default async function DepoimentosPage() {
  await requireAdmin()
  const testimonials = await getTestimonials()

  return <DepoimentosView initialData={testimonials} />
}
