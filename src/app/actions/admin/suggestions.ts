'use server'

import { deleteSuggestionController } from '@/controllers/TestimonialController'

export async function deleteSuggestion(suggestionId: string) {
  return deleteSuggestionController(suggestionId)
}
