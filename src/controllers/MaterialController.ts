import { requireAdminOrProfessor } from '@/lib/auth/guards'
import * as MaterialService from '@/services/MaterialService'

export type MaterialActionResult = {
  success: boolean
  message?: string
  errors?: Record<string, string[]>
}

export async function handleCreateMaterial(data: unknown, createdBy: string | null): Promise<MaterialActionResult> {
  try {
    await requireAdminOrProfessor()
    await MaterialService.createMaterial(data, createdBy)
    return { success: true, message: 'Material criado com sucesso' }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro ao criar material'
    return { success: false, errors: { _form: [message] } }
  }
}

export async function handleUpdateMaterial(id: string, data: unknown): Promise<MaterialActionResult> {
  try {
    await requireAdminOrProfessor()
    await MaterialService.updateMaterial(id, data)
    return { success: true, message: 'Material atualizado com sucesso' }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro ao atualizar material'
    return { success: false, errors: { _form: [message] } }
  }
}

export async function handleDeleteMaterial(id: string): Promise<MaterialActionResult> {
  try {
    await requireAdminOrProfessor()
    await MaterialService.deleteMaterial(id)
    return { success: true, message: 'Material deletado com sucesso' }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro ao deletar material'
    return { success: false, errors: { _form: [message] } }
  }
}
