import { createClient } from '@/lib/supabase/server'

export interface DashboardRawStats {
  usersCount: number
  professoresCount: number
  alunosCount: number
  activeSubsCount: number
  questoesCount: number
  simuladosCount: number
  mapasMentaisCount: number
  resumosCount: number
  productsCount: number
  depoimentosCount: number
  sugestoesCount: number
  atividadesPdfCount: number
  jogosPedagogicosCount: number
  disciplinasCount: number
}

export async function fetchDashboardRawStats(): Promise<DashboardRawStats> {
  const supabase = createClient()
  const now = new Date().toISOString()

  const [
    users, 
    professores, 
    alunos, 
    activeSubs, 
    questoes, 
    simulados, 
    mapasMentais,
    resumos,
    products, 
    depoimentos, 
    sugestoes,
    atividadesPdf,
    jogosPedagogicos,
    disciplinas
  ] = await Promise.all([
    supabase.from('users').select('*', { count: 'exact', head: true }),
    supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'professor'),
    supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'aluno'),
    supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('status', 'active').gt('expires_at', now),
    supabase.from('questions').select('*', { count: 'exact', head: true }).eq('context', 'avulsa'),
    supabase.from('question_lists').select('*', { count: 'exact', head: true }),
    supabase.from('materials').select('*', { count: 'exact', head: true }).eq('type', 'mapa_mental'),
    supabase.from('materials').select('*', { count: 'exact', head: true }).eq('type', 'resumo'),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('testimonials').select('*', { count: 'exact', head: true }),
    supabase.from('suggestions').select('*', { count: 'exact', head: true }),
    supabase.from('materials').select('*', { count: 'exact', head: true }).eq('type', 'atividade_pdf'),
    supabase.from('materials').select('*', { count: 'exact', head: true }).eq('type', 'jogo'),
    supabase.from('disciplines').select('*', { count: 'exact', head: true })
  ])

  return {
    usersCount: users.count ?? 0,
    professoresCount: professores.count ?? 0,
    alunosCount: alunos.count ?? 0,
    activeSubsCount: activeSubs.count ?? 0,
    questoesCount: questoes.count ?? 0,
    simuladosCount: simulados.count ?? 0,
    mapasMentaisCount: mapasMentais.count ?? 0,
    resumosCount: resumos.count ?? 0,
    productsCount: products.count ?? 0,
    depoimentosCount: depoimentos.count ?? 0,
    sugestoesCount: sugestoes.count ?? 0,
    atividadesPdfCount: atividadesPdf.count ?? 0,
    jogosPedagogicosCount: jogosPedagogicos.count ?? 0,
    disciplinasCount: disciplinas.count ?? 0,
  }
}
