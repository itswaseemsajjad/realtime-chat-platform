'use client'

import { useState, useRef } from 'react'
import { Send } from 'lucide-react'

interface MessageInputProps {
  onSend: (content: string) => void
  onTypingStart?: () => void
  onTypingStop?: () => void
  placeholder?: string
}

export default function MessageInput({ onSend, onTypingStart, onTypingStop, placeholder = 'Type a message...' }: MessageInputProps) {
  const [content, setContent] = useState('')
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value)
    onTypingStart?.()
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    typingTimeoutRef.current = setTimeout(() => {
      onTypingStop?.()
    }, 2000)
  }

  const handleSend = () => {
    const trimmed = content.trim()
    if (!trimmed) return
    onSend(trimmed)
    setContent('')
    onTypingStop?.()
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
  }

  return (
    <div className="p-4 border-t border-white/10">
      <div className="flex gap-3 items-end bg-white/10 rounded-xl px-4 py-3">
        <textarea
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm resize-none focus:outline-none max-h-32"
        />
        <button
          onClick={handleSend}
          disabled={!content.trim()}
          className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-gray-600 mt-1 ml-1">Press Enter to send, Shift+Enter for new line</p>
    </div>
  )
}