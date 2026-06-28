import { requireAdmin } from '@/lib/auth/guards'
import * as UserService from '@/services/UserService'
import { userRoleSchema, assignPlanSchema } from '@/models/UserModel'
import { revalidatePath } from 'next/cache'

export async function handleUpdateRole(id: string, formData: FormData) {
  try {
    await requireAdmin()

    const roleRaw = formData.get('role')
    const validation = userRoleSchema.safeParse({ role: roleRaw })
    
    if (!validation.success) {
      return { success: false, errors: validation.error.flatten().fieldErrors }
    }

    await UserService.updateUserRole(id, validation.data.role)
    
    revalidatePath('/admin/usuarios')
    return { success: true, message: 'Role atualizada com sucesso' }
  } catch (error: any) {
    console.error('[UserController.handleUpdateRole]', error)
    return { success: false, errors: { _form: [error.message || 'Erro ao atualizar role'] } }
  }
}

export async function handleAssignPlan(userId: string, formData: FormData) {
  try {
    const adminUser = await requireAdmin()
    
    const planIdRaw = formData.get('planId') || formData.get('plan_id')
    const statusRaw = formData.get('status') || 'active'
    const expiresAtRaw = formData.get('expiresAt')

    const validation = assignPlanSchema.safeParse({
      planId: planIdRaw,
      status: statusRaw,
      expiresAt: expiresAtRaw
    })
    
    if (!validation.success) {
      return { success: false, errors: validation.error.flatten().fieldErrors }
    }

    const { planId, status, expiresAt } = validation.data
    
    await UserService.assignPlanToUser(adminUser.profile.id, userId, planId, status, expiresAt)
    
    revalidatePath('/admin/usuarios')
    revalidatePath('/aluno', 'layout')
    return { success: true }
  } catch (error: any) {
    console.error('[UserController.handleAssignPlan]', error)
    return { success: false, errors: { _form: [error.message || 'Erro ao atribuir plano'] } }
  }
}
