import { fetchMessages, fetchUnreadMessagesCount, fetchMessageById } from '@/repositories/MessageRepository'
import type { Message } from '@/models/MessageModel'

export async function getMessagesService(): Promise<Message[]> {
  return fetchMessages()
}

export async function getUnreadMessagesCountService(): Promise<number> {
  return fetchUnreadMessagesCount()
}

export async function getMessageByIdService(id: string): Promise<Message | null> {
  return fetchMessageById(id)
}
