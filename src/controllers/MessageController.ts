import { requireAuth } from '@/lib/auth/guards'
import { fetchMessages, fetchUnreadMessagesCount, fetchMessageById } from '@/repositories/MessageRepository'
import type { Message } from '@/models/MessageModel'

export async function getMessagesController(): Promise<Message[]> {
  await requireAuth()
  return fetchMessages()
}

export async function getUnreadMessagesCountController(): Promise<number> {
  await requireAuth()
  return fetchUnreadMessagesCount()
}

export async function getMessageByIdController(id: string): Promise<Message | null> {
  await requireAuth()
  return fetchMessageById(id)
}
