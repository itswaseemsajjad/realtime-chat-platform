interface UnreadState {
  [channelId: string]: number
}

const STORAGE_KEY = 'chat_unread_counts'

export function getUnreadCounts(): UnreadState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch {
    return {}
  }
}

export function markChannelRead(channelId: string): void {
  const counts = getUnreadCounts()
  delete counts[channelId]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(counts))
}

export function incrementUnread(channelId: string): void {
  const counts = getUnreadCounts()
  counts[channelId] = (counts[channelId] || 0) + 1
  localStorage.setItem(STORAGE_KEY, JSON.stringify(counts))
}

export function getTotalUnread(counts: UnreadState): number {
  return Object.values(counts).reduce((sum, n) => sum + n, 0)
}
