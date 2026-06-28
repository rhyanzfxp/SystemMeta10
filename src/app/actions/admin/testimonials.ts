'use server'

import {
  createTestimonialController,
  updateTestimonialController,
  deleteTestimonialController,
  toggleTestimonialController,
} from '@/controllers/TestimonialController'

export async function createTestimonial(formData: FormData) {
  return createTestimonialController(formData)
}

export async function updateTestimonial(id: string, formData: FormData) {
  return updateTestimonialController(id, formData)
}

export async function deleteTestimonial(id: string) {
  return deleteTestimonialController(id)
}

export async function toggleTestimonialActive(id: string) {
  return toggleTestimonialController(id)
}
