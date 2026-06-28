import { getDisciplines } from '@/lib/data/disciplines'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { getAllStandaloneQuestions } from '@/lib/data/questions'
import { getAllSubjects } from '@/lib/data/subjects'
import { StandaloneQuestionsView } from '@/views/pages/admin/StandaloneQuestionsView'

export const dynamic = 'force-dynamic'

export default async function QuestoesAvulsasPage() {
  await requireAdminOrProfessor()
  const questions = await getAllStandaloneQuestions()
  const subjects = await getAllSubjects()

  const disciplines = await getDisciplines()

  return <StandaloneQuestionsView initialQuestions={questions} subjects={subjects}  disciplines={disciplines} />
}
