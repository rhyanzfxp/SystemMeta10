import { requireAdmin } from '@/lib/auth/guards'
import * as DisciplineService from '@/services/DisciplineService'
import type { DisciplineInput } from '@/models/DisciplineModel'

export async function handleCreate(data: DisciplineInput) {
  try {
    await requireAdmin()
    const result = await DisciplineService.createDiscipline(data)
    return { success: true, data: result }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao criar disciplina'
    console.error('[DisciplineController.handleCreate]', error)
    return { success: false, error: message }
  }
}

export async function handleUpdate(slug: string, data: Partial<DisciplineInput>) {
  try {
    await requireAdmin()
    const result = await DisciplineService.updateDiscipline(slug, data)
    return { success: true, data: result }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao atualizar disciplina'
    console.error('[DisciplineController.handleUpdate]', error)
    return { success: false, error: message }
  }
}

export async function handleDelete(slug: string) {
  try {
    await requireAdmin()
    await DisciplineService.deleteDiscipline(slug)
    return { success: true }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao deletar disciplina'
    console.error('[DisciplineController.handleDelete]', error)
    return { success: false, error: message }
  }
}
