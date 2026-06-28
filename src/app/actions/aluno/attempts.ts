'use server'

import {
  startAttemptController,
  finishAttemptController,
} from '@/controllers/AttemptController'

export async function startAttempt(listId: string) {
  return startAttemptController(listId)
}

export async function finishAttempt(attemptId: string, answers: Record<string, string>) {
  return finishAttemptController(attemptId, answers)
}
