import { getDashboardStatsService } from '@/services/DashboardService'
import type { DashboardStats } from '@/models/DashboardModel'

export async function getDashboardStatsController(): Promise<DashboardStats> {
  // Chamada direta ao serviço (pode incluir logs ou tratamento de erro adicional se necessário)
  return getDashboardStatsService()
}
