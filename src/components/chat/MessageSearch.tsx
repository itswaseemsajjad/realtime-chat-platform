'use client'
import { useState } from 'react'
import { searchMessages, SearchResult } from '@/lib/messageSearch'

interface Message {
  id: string
  content: string
  createdAt: string | Date
  user?: { name: string }
}

interface Props {
  messages: Message[]
}

export function MessageSearch({ messages }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])

  function handleSearch(value: string) {
    setQuery(value)
    setResults(value.trim() ? searchMessages(messages, value) : [])
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2">
        <span className="text-gray-400 text-sm">🔍</span>
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search messages..."
          className="bg-transparent text-sm focus:outline-none flex-1"
        />
        {query && <button onClick={() => handleSearch('')} className="text-gray-400 hover:text-gray-600 text-xs">✕</button>}
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-xl shadow-lg max-h-64 overflow-y-auto z-10">
          <p className="text-xs text-gray-400 px-3 py-2 border-b">{results.length} result{results.length !== 1 ? 's' : ''}</p>
          {results.map((r) => (
            <div key={r.message.id} className="px-3 py-2 hover:bg-gray-50 border-b last:border-0">
              <p className="text-xs text-gray-500 mb-0.5">{r.message.user?.name} · {new Date(r.message.createdAt).toLocaleDateString()}</p>
              <p className="text-sm text-gray-700">{r.excerpt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
