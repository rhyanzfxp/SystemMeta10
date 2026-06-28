'use server'

import * as SubjectController from '@/controllers/SubjectController'

export async function createSubject(formData: FormData) {
  return SubjectController.handleCreate(formData)
}

export async function updateSubject(id: string, formData: FormData) {
  return SubjectController.handleUpdate(id, formData)
}

export async function deleteSubject(id: string) {
  return SubjectController.handleDelete(id)
}
