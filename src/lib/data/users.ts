export {
  getUsers,
  getUserById,
  getInactiveStudents,
  getActiveStudents,
  getProfessores,
  getProfessoresWithMetrics
} from '@/services/UserService'

export type {
  UserWithSubscription,
  InactiveStudent,
  ActiveStudent,
  Professor,
  ProfessorMetrics
} from '@/services/UserService'
