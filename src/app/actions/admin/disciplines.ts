'use server'

import * as DisciplineController from '@/controllers/DisciplineController'
import { DisciplineRow } from '@/models/DisciplineModel'

export async function createDiscipline(data: Omit<DisciplineRow, 'created_at'>) {
  const result = await DisciplineController.handleCreate(data)
  if (!result.success) {
    throw new Error(result.error)
  }
  return { success: true }
}

export async function updateDiscipline(slug: string, data: Partial<DisciplineRow>) {
  const result = await DisciplineController.handleUpdate(slug, data)
  if (!result.success) {
    throw new Error(result.error)
  }
  return { success: true }
}

export async function deleteDiscipline(slug: string) {
  const result = await DisciplineController.handleDelete(slug)
  if (!result.success) {
    throw new Error(result.error)
  }
  return { success: true }
}
