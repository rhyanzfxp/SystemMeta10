'use server'

import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { createClient } from '@/lib/supabase/server'
import * as MaterialController from '@/controllers/MaterialController'

export async function createMaterial(formData: FormData) {
  const session = await requireAdminOrProfessor()
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const data = {
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    type: formData.get('type'),
    subject: formData.get('subject') || undefined,
    file_url: formData.get('file_url'),
    is_free: formData.get('is_free') === 'true',
  }

  return MaterialController.handleCreateMaterial(data, user?.id ?? null)
}

export async function updateMaterial(id: string, formData: FormData) {
  await requireAdminOrProfessor()

  const data = {
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    type: formData.get('type'),
    subject: formData.get('subject') || undefined,
    file_url: formData.get('file_url'),
    is_free: formData.get('is_free') === 'true',
  }

  return MaterialController.handleUpdateMaterial(id, data)
}

export async function deleteMaterial(id: string) {
  await requireAdminOrProfessor()
  return MaterialController.handleDeleteMaterial(id)
}
