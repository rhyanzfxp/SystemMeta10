'use server'

import {
  createQuestionController,
  updateQuestionController,
  deleteQuestionController,
  duplicateQuestionController,
} from '@/controllers/QuestionController'

export async function createQuestion(listId: string, formData: FormData) {
  return createQuestionController(listId, formData)
}

export async function updateQuestion(id: string, formData: FormData) {
  return updateQuestionController(id, formData)
}

export async function deleteQuestion(id: string) {
  return deleteQuestionController(id)
}

export async function duplicateQuestion(questionId: string) {
  return duplicateQuestionController(questionId)
}
