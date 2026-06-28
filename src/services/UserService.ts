import * as UserRepository from '@/repositories/UserRepository'
import { User, Subscription, Plan } from '@/models/AuthModel'

export type UserWithSubscription = User & {
  subscription?: (Subscription & { plan?: Plan }) | null
}

export type InactiveStudent = {
  id: string
  nome: string
  email: string
  subscription_status: string | null
  expires_at: string | null
  last_subscription_date: string | null
  role: string
}

export type ActiveStudent = {
  id: string
  nome: string
  email: string
  subscription_status: string | null
  expires_at: string | null
  last_subscription_date: string | null
  role: string
  plan_name: string | null
}

export type Professor = {
  id: string
  nome: string
  email: string
  role: string
  created_at: string
}

export type ProfessorMetrics = Professor & {
  metricas: {
    questoes: number
    simulados: number
    atividades: number
    jogos: number
    mapas: number
    resumos: number
    mediaDia: number
  }
}

export async function getUsers(): Promise<UserWithSubscription[]> {
  const users = await UserRepository.findAllUsers()
  return (users ?? []).map(u => {
    const subs = (u.subscription as unknown as (Subscription & { plan: Plan })[]) ?? []
    const active = subs.find(s => s.status === 'active') ?? subs[0] ?? null
    return { ...u, subscription: active } as UserWithSubscription
  })
}

export async function getUserById(id: string): Promise<UserWithSubscription | null> {
  const data = await UserRepository.findUserById(id)
  if (!data) return null

  const subs = (data.subscription as unknown as (Subscription & { plan: Plan })[]) ?? []
  const active = subs.find(s => s.status === 'active') ?? subs[0] ?? null
  return { ...data, subscription: active } as UserWithSubscription
}

export async function getInactiveStudents(): Promise<InactiveStudent[]> {
  const students = await UserRepository.findStudentsByRole('aluno')
  const now = new Date().toISOString()

  const inactive = (students ?? []).filter(u => {
    const subs = u.subscriptions as unknown as Array<{
      status: string; expires_at: string; created_at: string
    }>
    if (!subs || subs.length === 0) return true
    const hasActive = subs.some(s => s.status === 'active' && s.expires_at > now)
    return !hasActive
  })

  return inactive.map(u => {
    const subs = (u.subscriptions as unknown as Array<{
      status: string; expires_at: string; created_at: string
    }>) ?? []
    const latest = [...subs].sort((a, b) => b.created_at.localeCompare(a.created_at))[0]
    return {
      id: u.id,
      nome: u.nome,
      email: u.email,
      role: u.role,
      subscription_status: latest?.status ?? null,
      expires_at: latest?.expires_at ?? null,
      last_subscription_date: latest?.created_at ?? null,
    }
  })
}

export async function getActiveStudents(): Promise<ActiveStudent[]> {
  const students = await UserRepository.findStudentsByRole('aluno')
  const now = new Date().toISOString()

  const active = (students ?? []).filter(u => {
    const subs = u.subscriptions as unknown as Array<{
      status: string; expires_at: string; created_at: string; plan: { name: string } | null
    }>
    if (!subs || subs.length === 0) return false
    return subs.some(s => s.status === 'active' && s.expires_at > now)
  })

  return active.map(u => {
    const subs = (u.subscriptions as unknown as Array<{
      status: string; expires_at: string; created_at: string; plan: { name: string } | null
    }>) ?? []
    const current = subs.find(s => s.status === 'active' && s.expires_at > now)
    return {
      id: u.id,
      nome: u.nome,
      email: u.email,
      role: u.role,
      subscription_status: current?.status ?? null,
      expires_at: current?.expires_at ?? null,
      last_subscription_date: current?.created_at ?? null,
      plan_name: current?.plan?.name ?? null,
    }
  })
}

export async function getProfessores(): Promise<Professor[]> {
  return UserRepository.findProfessores()
}

export async function getProfessoresWithMetrics(period: '7d' | '30d' | 'total'): Promise<ProfessorMetrics[]> {
  const professores = await UserRepository.findProfessores()
  if (professores.length === 0) return []

  let dateFilter = new Date(0).toISOString()
  if (period === '7d') {
    dateFilter = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  } else if (period === '30d') {
    dateFilter = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  }

  // Determinamos a menor data possível para buscar no banco em lote
  const earliestDate = period === 'total'
    ? professores.reduce((acc, p) => p.created_at < acc ? p.created_at : acc, new Date().toISOString())
    : dateFilter

  const profIds = professores.map(p => p.id)
  const batchData = await UserRepository.getProfessorCounters(profIds, earliestDate)

  return professores.map(prof => {
    const profDateFilter = period === 'total' ? prof.created_at : dateFilter
    const actualFilter = profDateFilter > prof.created_at ? profDateFilter : prof.created_at

    // Filtramos em memória os registros deste professor a partir da data de corte
    const qCount = batchData.questions.filter(q => q.created_by === prof.id && q.created_at >= actualFilter).length
    const sCount = batchData.lists.filter(s => s.created_by === prof.id && s.created_at >= actualFilter).length
    
    const profMaterials = batchData.materials.filter(m => m.created_by === prof.id && m.created_at >= actualFilter)
    const aCount = profMaterials.filter(m => m.type === 'atividade_pdf').length
    const jCount = profMaterials.filter(m => m.type === 'jogo').length
    const mCount = profMaterials.filter(m => m.type === 'mapa_mental').length
    const rCount = profMaterials.filter(m => m.type === 'resumo').length

    const dias = Math.max(1, Math.ceil((Date.now() - new Date(actualFilter).getTime()) / (1000 * 60 * 60 * 24)))
    const totalItens = qCount + sCount + aCount + jCount + mCount + rCount

    return {
      ...prof,
      metricas: {
        questoes: qCount,
        simulados: sCount,
        atividades: aCount,
        jogos: jCount,
        mapas: mCount,
        resumos: rCount,
        mediaDia: parseFloat((totalItens / dias).toFixed(1))
      }
    }
  })
}

export async function updateUserRole(id: string, role: 'aluno' | 'professor' | 'admin') {
  const result = await UserRepository.updateUserProfile(id, { role })
  if (!result.success) {
    throw new Error(result.error.message || 'Erro ao atualizar role')
  }
  return result.data
}

export async function assignPlanToUser(adminId: string, userId: string, planId: string, status: 'active' | 'cancelled' | 'expired', expiresAt: string) {
  const activeSub = await UserRepository.findActiveSubscriptionByUserId(userId)
  const previousExpiresAt = activeSub?.expires_at ?? null

  if (activeSub) {
    const updateResult = await UserRepository.updateSubscription(activeSub.id, {
      status,
      expires_at: expiresAt,
      plan_id: planId
    })
    if (!updateResult.success) {
      throw new Error(updateResult.error.message || 'Erro ao atualizar assinatura')
    }
  } else {
    const insertResult = await UserRepository.insertSubscription({
      user_id: userId,
      plan_id: planId,
      status,
      expires_at: expiresAt
    })
    if (!insertResult.success) {
      throw new Error(insertResult.error.message || 'Erro ao criar assinatura')
    }
  }

  // Grava log de assinatura
  await UserRepository.insertSubscriptionLog({
    user_id: userId,
    admin_id: adminId,
    plan_id: planId,
    action: 'manual_assign',
    previous_expires_at: previousExpiresAt,
    new_expires_at: expiresAt,
    notes: 'Plano atribuído manualmente'
  })

  return { success: true }
}

