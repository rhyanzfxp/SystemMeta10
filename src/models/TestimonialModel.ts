import { z } from 'zod'

// ─── Testimonial Schema ───────────────────────────────────────────────────────

export const testimonialSchema = z.object({
  author_name: z.string().min(1, 'Nome do autor é obrigatório'),
  text: z.string().min(1, 'Texto do depoimento é obrigatório'),
  rating: z.number().min(1).max(5),
})

export type TestimonialInput = z.infer<typeof testimonialSchema>

export type Testimonial = TestimonialInput & {
  id: string
  is_active: boolean
  created_at?: string
  updated_at?: string
}
