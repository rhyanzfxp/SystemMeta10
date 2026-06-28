'use server'

import {
  createProductController,
  updateProductController,
  deleteProductController,
  toggleProductController,
} from '@/controllers/ProductController'

export async function createProduct(formData: FormData) {
  return createProductController(formData)
}

export async function updateProduct(id: string, formData: FormData) {
  return updateProductController(id, formData)
}

export async function deleteProduct(id: string) {
  return deleteProductController(id)
}

export async function toggleProductActive(id: string) {
  return toggleProductController(id)
}
