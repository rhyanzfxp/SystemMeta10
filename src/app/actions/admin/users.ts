'use server'

import * as UserController from '@/controllers/UserController'

export async function updateRole(id: string, formData: FormData) {
  return UserController.handleUpdateRole(id, formData)
}

export async function assignPlan(userId: string, formData: FormData) {
  return UserController.handleAssignPlan(userId, formData)
}
