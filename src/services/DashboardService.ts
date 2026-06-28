import { fetchDashboardRawStats } from '@/repositories/DashboardRepository'
import type { DashboardStats } from '@/models/DashboardModel'

export async function getDashboardStatsService(): Promise<DashboardStats> {
  const raw = await fetchDashboardRawStats()

  const activeStudentsCount = raw.activeSubsCount
  const totalAlunos = raw.alunosCount
  const inactiveStudentsCount = Math.max(0, totalAlunos - activeStudentsCount)

  return {
    totalUsers: raw.usersCount,
    totalProfessores: raw.professoresCount,
    activeStudents: activeStudentsCount,
    inactiveStudents: inactiveStudentsCount,
    totalQuestoesAvulsas: raw.questoesCount,
    totalSimulados: raw.simuladosCount,
    totalMapasMentais: raw.mapasMentaisCount,
    totalResumos: raw.resumosCount,
    totalProducts: raw.productsCount,
    totalDepoimentos: raw.depoimentosCount,
    totalSugestoes: raw.sugestoesCount,
    totalAtividadesPdf: raw.atividadesPdfCount,
    totalJogosPedagogicos: raw.jogosPedagogicosCount,
    totalDisciplinas: raw.disciplinasCount,
  }
}
