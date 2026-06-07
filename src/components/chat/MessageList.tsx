'use client'

import { useEffect, useRef } from 'react'
import { format, isToday, isYesterday } from 'date-fns'
import MessageItem from './MessageItem'

interface Message {
  id: string
  content: string
  createdAt: string
  user: { id: string; name: string }
}

interface MessageListProps {
  messages: Message[]
  currentUserId: string
}

function DateSeparator({ date }: { date: Date }) {
  const label = isToday(date) ? 'Today' : isYesterday(date) ? 'Yesterday' : format(date, 'MMMM d, yyyy')
  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <div className="flex-1 h-px bg-white/10" />
      <span className="text-xs text-gray-500 font-medium">{label}</span>
      <div className="flex-1 h-px bg-white/10" />
    </div>
  )
}

export default function MessageList({ messages, currentUserId }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
        No messages yet. Be the first to say hello!
      </div>
    )
  }

  const grouped: { date: string; messages: Message[] }[] = []
  for (const msg of messages) {
    const dateStr = format(new Date(msg.createdAt), 'yyyy-MM-dd')
    const last = grouped[grouped.length - 1]
    if (last && last.date === dateStr) {
      last.messages.push(msg)
    } else {
      grouped.push({ date: dateStr, messages: [msg] })
    }
  }

  return (
    <div className="flex-1 overflow-y-auto py-2">
      {grouped.map((group) => (
        <div key={group.date}>
          <DateSeparator date={new Date(group.date)} />
          {group.messages.map((msg) => (
            <MessageItem key={msg.id} message={msg} isOwn={msg.user.id === currentUserId} />
          ))}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}