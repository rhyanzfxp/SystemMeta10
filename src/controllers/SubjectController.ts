import { requireAdminOrProfessor } from '@/lib/auth/guards'
import * as SubjectService from '@/services/SubjectService'
import { subjectSchema } from '@/models/SubjectModel'

export async function handleCreate(formData: FormData) {
  try {
    const adminUser = await requireAdminOrProfessor()

    const discipline = formData.get('discipline') as string
    const name = formData.get('name') as string

    const result = await SubjectService.createSubject(discipline, name, adminUser.profile.id)
    return { success: true, data: result }
  } catch (error: any) {
    console.error('[SubjectController.handleCreate]', error)
    return { success: false, error: error.message || 'Erro ao cadastrar assunto' }
  }
}

export async function handleUpdate(id: string, formData: FormData) {
  try {
    await requireAdminOrProfessor()

    const discipline = formData.get('discipline') as string
    const name = formData.get('name') as string

    const result = await SubjectService.updateSubject(id, discipline, name)
    return { success: true, data: result }
  } catch (error: any) {
    console.error('[SubjectController.handleUpdate]', error)
    return { success: false, error: error.message || 'Erro ao atualizar assunto' }
  }
}

export async function handleDelete(id: string) {
  try {
    await requireAdminOrProfessor()
    await SubjectService.deleteSubject(id)
    return { success: true }
  } catch (error: any) {
    console.error('[SubjectController.handleDelete]', error)
    return { success: false, error: error.message || 'Erro ao excluir assunto' }
  }
}
