interface Message {
  id: string
  content: string
  createdAt: string | Date
  user?: { name: string }
}

export interface SearchResult {
  message: Message
  matchStart: number
  matchEnd: number
  excerpt: string
}

export function searchMessages(messages: Message[], query: string): SearchResult[] {
  if (!query.trim()) return []
  const lower = query.toLowerCase()

  return messages
    .filter((m) => m.content.toLowerCase().includes(lower))
    .map((m) => {
      const idx = m.content.toLowerCase().indexOf(lower)
      const start = Math.max(0, idx - 30)
      const end = Math.min(m.content.length, idx + query.length + 30)
      const excerpt = (start > 0 ? '...' : '') + m.content.slice(start, end) + (end < m.content.length ? '...' : '')
      return { message: m, matchStart: idx, matchEnd: idx + query.length, excerpt }
    })
}

export function highlightMatch(text: string, query: string): string {
  if (!query.trim()) return text
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.replace(regex, '<mark>$1</mark>')
}
