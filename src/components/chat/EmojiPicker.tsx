'use client'
import { useState } from 'react'
import { commonReactions } from '@/lib/emojiReactions'

interface Props {
  onSelect: (emoji: string) => void
}

export function EmojiPicker({ onSelect }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-gray-400 hover:text-gray-600 text-lg leading-none"
        title="Add reaction"
      >
        😊
      </button>

      {open && (
        <div className="absolute bottom-full mb-1 right-0 bg-white border rounded-xl shadow-lg p-2 flex gap-1 z-10">
          {commonReactions.map((emoji) => (
            <button
              key={emoji}
              onClick={() => { onSelect(emoji); setOpen(false) }}
              className="text-xl hover:bg-gray-100 rounded-lg p-1 transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
