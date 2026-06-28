'use server'

import { answerStandaloneQuestionController } from '@/controllers/AttemptController'

export async function answerStandaloneQuestion(questionId: string, answer: string) {
  return answerStandaloneQuestionController(questionId, answer)
}
