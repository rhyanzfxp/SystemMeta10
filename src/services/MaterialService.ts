import * as MaterialRepository from '@/repositories/MaterialRepository'
import { materialSchema, MaterialRow } from '@/models/MaterialModel'
import { revalidatePath } from 'next/cache'

function triggerRevalidations() {
  revalidatePath('/admin/mapas-mentais')
  revalidatePath('/admin/resumos')
  revalidatePath('/admin/atividades-pdf')
  revalidatePath('/admin/jogos-pedagogicos')
  revalidatePath('/aluno/materiais')
}

export async function getMaterials() {
  return MaterialRepository.findAll()
}

export async function getMaterialsByType(type: string) {
  return MaterialRepository.findByType(type)
}

export async function getMaterialById(id: string) {
  return MaterialRepository.findById(id)
}

export async function getMaterialsByTypeAndSubject(type: string, subject: string) {
  return MaterialRepository.findByTypeAndSubject(type, subject)
}

export async function createMaterial(data: any, createdBy: string | null) {
  const validation = materialSchema.safeParse(data)
  if (!validation.success) {
    const errorMsg = validation.error.issues.map(e => e.message).join(', ')
    throw new Error(`Dados inválidos: ${errorMsg}`)
  }

  const payload = {
    title: validation.data.title,
    description: validation.data.description ?? null,
    type: validation.data.type,
    subject: validation.data.subject ?? null,
    file_url: validation.data.file_url,
    is_free: validation.data.is_free,
    created_by: createdBy,
  }

  const result = await MaterialRepository.insert(payload)
  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao criar material')
  }

  triggerRevalidations()
  return result.data
}

export async function updateMaterial(id: string, data: any) {
  const validation = materialSchema.partial().safeParse(data)
  if (!validation.success) {
    const errorMsg = validation.error.issues.map(e => e.message).join(', ')
    throw new Error(`Dados inválidos: ${errorMsg}`)
  }

  const payload: Partial<Omit<MaterialRow, 'id' | 'created_at'>> = {}
  if (validation.data.title !== undefined) payload.title = validation.data.title
  if (validation.data.description !== undefined) payload.description = validation.data.description ?? null
  if (validation.data.type !== undefined) payload.type = validation.data.type
  if (validation.data.subject !== undefined) payload.subject = validation.data.subject ?? null
  if (validation.data.file_url !== undefined) payload.file_url = validation.data.file_url
  if (validation.data.is_free !== undefined) payload.is_free = validation.data.is_free

  const result = await MaterialRepository.update(id, payload)
  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao atualizar material')
  }

  triggerRevalidations()
  return result.data
}

export async function deleteMaterial(id: string) {
  const result = await MaterialRepository.remove(id)
  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao deletar material')
  }

  triggerRevalidations()
  return true
}
