import { getDisciplines } from '@/lib/data/disciplines'
import { requireAdminOrProfessor } from '@/lib/auth/guards'
import { getQuestionLists } from '@/lib/data/question-lists'
import { getAllSubjects } from '@/lib/data/subjects'
import { QuestionListsView } from '@/views/pages/admin/QuestionListsView'

export default async function QuestoesPage() {
  await requireAdminOrProfessor()
  const lists = await getQuestionLists()
  const subjects = await getAllSubjects()

  const disciplines = await getDisciplines()

  return <QuestionListsView initialData={lists} subjects={subjects}  disciplines={disciplines} />
}
