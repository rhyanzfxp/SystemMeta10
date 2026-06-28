import { z } from 'zod'

// ─── Product Schema ───────────────────────────────────────────────────────────

const baseProductSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  description: z.string().optional().nullable(),
})

export const productSchema = z.discriminatedUnion('tipo', [
  baseProductSchema.extend({
    tipo: z.literal('pago'),
    price: z.number().positive('Preço deve ser positivo'),
    hotmart_link: z.string().url('Link Hotmart inválido'),
    arquivo_url: z.string().url().optional().or(z.literal('')),
  }),
  baseProductSchema.extend({
    tipo: z.literal('gratuito'),
    price: z.number().min(0),
    hotmart_link: z.string().url().optional().or(z.literal('')),
    arquivo_url: z.string().url('URL do arquivo é obrigatória'),
  }),
])

export type ProductInput = z.infer<typeof productSchema>

export type Product = ProductInput & {
  id: string
  is_active: boolean
  created_at?: string
  updated_at?: string
}
