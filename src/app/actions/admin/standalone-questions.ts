'use server'

import {
  createStandaloneQuestionController,
  updateStandaloneQuestionController,
  deleteStandaloneQuestionController,
  duplicateStandaloneQuestionController,
} from '@/controllers/QuestionController'

export async function createStandaloneQuestion(formData: FormData) {
  return createStandaloneQuestionController(formData)
}

export async function updateStandaloneQuestion(id: string, formData: FormData) {
  return updateStandaloneQuestionController(id, formData)
}

export async function deleteStandaloneQuestion(id: string) {
  return deleteStandaloneQuestionController(id)
}

export async function duplicateStandaloneQuestion(questionId: string) {
  return duplicateStandaloneQuestionController(questionId)
}
