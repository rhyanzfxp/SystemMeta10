import * as DisciplineRepository from '@/repositories/DisciplineRepository'
import { disciplineSchema, DisciplineRow, DisciplineInput } from '@/models/DisciplineModel'
import { revalidatePath } from 'next/cache'

export async function getDisciplines() {
  return DisciplineRepository.findAll()
}

export async function getDisciplinesGrid() {
  const disciplines = await getDisciplines()
  return disciplines.map(d => ({
    id: d.slug,
    slug: d.slug,
    title: d.name,
    iconName: d.icon || 'BookOpen',
    color: d.color || 'blue-600'
  }))
}

export async function getDisciplineBySlug(slug: string) {
  return DisciplineRepository.findBySlug(slug)
}

export async function createDiscipline(data: DisciplineInput) {
  const validation = disciplineSchema.safeParse(data)
  if (!validation.success) {
    const errorMsg = validation.error.issues.map(e => e.message).join(', ')
    throw new Error(`Dados inválidos: ${errorMsg}`)
  }

  const payload = {
    slug: validation.data.slug,
    name: validation.data.name,
    icon: validation.data.icon ?? null,
    color: validation.data.color ?? null,
    order_index: validation.data.order_index
  }

  const result = await DisciplineRepository.insert(payload)
  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao criar disciplina')
  }

  revalidatePath('/admin/disciplinas')
  revalidatePath('/aluno/dashboard')
  return result.data
}

export async function updateDiscipline(slug: string, data: Partial<DisciplineInput>) {
  const validation = disciplineSchema.partial().safeParse(data)
  if (!validation.success) {
    const errorMsg = validation.error.issues.map(e => e.message).join(', ')
    throw new Error(`Dados inválidos: ${errorMsg}`)
  }

  const payload: Partial<Omit<DisciplineRow, 'created_at'>> = {}
  if (validation.data.name !== undefined) payload.name = validation.data.name
  if (validation.data.icon !== undefined) payload.icon = validation.data.icon ?? null
  if (validation.data.color !== undefined) payload.color = validation.data.color ?? null
  if (validation.data.order_index !== undefined) payload.order_index = validation.data.order_index

  const result = await DisciplineRepository.update(slug, payload)
  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao atualizar disciplina')
  }

  revalidatePath('/admin/disciplinas')
  revalidatePath('/aluno/dashboard')
  return result.data
}

export async function deleteDiscipline(slug: string) {
  const result = await DisciplineRepository.remove(slug)
  if (!result.success) {
    throw new Error(result.error.message || 'Não é possível excluir esta disciplina pois ela já possui conteúdos atrelados.')
  }

  revalidatePath('/admin/disciplinas')
  revalidatePath('/aluno/dashboard')
  return true
}
