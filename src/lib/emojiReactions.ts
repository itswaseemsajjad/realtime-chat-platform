export const commonReactions = ['👍', '❤️', '😂', '😮', '😢', '🎉', '🔥', '👏']

export interface Reaction {
  emoji: string
  count: number
  userIds: string[]
}

export function toggleReaction(reactions: Reaction[], emoji: string, userId: string): Reaction[] {
  const existing = reactions.find((r) => r.emoji === emoji)

  if (existing) {
    if (existing.userIds.includes(userId)) {
      const updated = { ...existing, count: existing.count - 1, userIds: existing.userIds.filter((id) => id !== userId) }
      return updated.count === 0 ? reactions.filter((r) => r.emoji !== emoji) : reactions.map((r) => r.emoji === emoji ? updated : r)
    } else {
      return reactions.map((r) => r.emoji === emoji ? { ...r, count: r.count + 1, userIds: [...r.userIds, userId] } : r)
    }
  }

  return [...reactions, { emoji, count: 1, userIds: [userId] }]
}

export function formatReactionCount(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
  return String(count)
}
