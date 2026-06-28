import * as SubjectRepository from '@/repositories/SubjectRepository'
import { subjectSchema } from '@/models/SubjectModel'
import { revalidatePath } from 'next/cache'

export async function getAllSubjects() {
  return SubjectRepository.findAll()
}

export async function getSubjectsByDiscipline(discipline: string) {
  if (!discipline) return []
  return SubjectRepository.findByDiscipline(discipline)
}

export async function getSubject(id: string) {
  return SubjectRepository.findById(id)
}

export async function createSubject(discipline: string, name: string, createdBy: string | null) {
  const validation = subjectSchema.safeParse({ discipline, name })
  if (!validation.success) {
    const errorMsg = validation.error.issues.map(e => e.message).join(', ')
    throw new Error(`Dados inválidos: ${errorMsg}`)
  }

  const result = await SubjectRepository.insert({
    discipline: validation.data.discipline,
    name: validation.data.name,
    created_by: createdBy
  })

  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao criar assunto')
  }

  revalidatePath('/admin/assuntos')
  return result.data
}

export async function updateSubject(id: string, discipline: string, name: string) {
  const validation = subjectSchema.safeParse({ discipline, name })
  if (!validation.success) {
    const errorMsg = validation.error.issues.map(e => e.message).join(', ')
    throw new Error(`Dados inválidos: ${errorMsg}`)
  }

  const result = await SubjectRepository.update(id, {
    discipline: validation.data.discipline,
    name: validation.data.name
  })

  if (!result.success) {
    throw new Error(result.error.message || 'Falha ao atualizar assunto')
  }

  revalidatePath('/admin/assuntos')
  return result.data
}

export async function deleteSubject(id: string) {
  const result = await SubjectRepository.remove(id)
  if (!result.success) {
    throw new Error(result.error.message || 'Erro ao excluir assunto. Pode estar em uso.')
  }

  revalidatePath('/admin/assuntos')
  return true
}
