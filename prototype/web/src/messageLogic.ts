export type MessageNotice = { id: string; conversationId: string; createdAt: string; unread: boolean }

export function groupUnreadMessages(notices: MessageNotice[]) {
  const grouped = new Map<string, { conversationId: string; createdAt: string; unread: number }>()
  const seen = new Set<string>()
  for (const notice of notices) {
    if (!notice.unread || seen.has(notice.id)) continue
    seen.add(notice.id)
    const group = grouped.get(notice.conversationId)
    if (group) {
      group.unread++
      if (notice.createdAt > group.createdAt) group.createdAt = notice.createdAt
    } else grouped.set(notice.conversationId, { conversationId: notice.conversationId, createdAt: notice.createdAt, unread: 1 })
  }
  return [...grouped.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function uniqueMessages<T extends { id: string }>(messages: T[]): T[] {
  const seen = new Set<string>()
  return messages.filter(message => {
    if (seen.has(message.id)) return false
    seen.add(message.id)
    return true
  })
}
