'use server'

import {
  createQuestionListController,
  updateQuestionListController,
  deleteQuestionListController,
  toggleQuestionListController,
  duplicateQuestionListController,
} from '@/controllers/QuestionListController'

export async function createQuestionList(formData: FormData) {
  return createQuestionListController(formData)
}

export async function updateQuestionList(id: string, formData: FormData) {
  return updateQuestionListController(id, formData)
}

export async function deleteQuestionList(id: string) {
  return deleteQuestionListController(id)
}

export async function toggleQuestionListActive(id: string) {
  return toggleQuestionListController(id)
}

export async function duplicateQuestionList(listId: string) {
  return duplicateQuestionListController(listId)
}
