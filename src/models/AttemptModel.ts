import { z } from 'zod'

// ─── Attempt Schema ───────────────────────────────────────────────────────────

export const finishAttemptSchema = z.object({
  attemptId: z.string().uuid(),
  answers: z.record(z.string(), z.string()),
})

export type FinishAttemptInput = z.infer<typeof finishAttemptSchema>

// ─── DB Type ──────────────────────────────────────────────────────────────────

export type Attempt = {
  id: string
  user_id: string
  list_id: string
  answers: Record<string, string>
  score?: number | null
  total_questions?: number | null
  started_at?: string
  finished_at?: string | null
}

// ─── StandaloneAnswer Type ────────────────────────────────────────────────────

export type StandaloneAnswer = {
  id?: string
  user_id: string
  question_id: string
  answer: string
  is_correct: boolean
  answered_at: string
}
