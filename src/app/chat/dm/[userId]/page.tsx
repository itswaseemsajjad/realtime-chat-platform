'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useParams } from 'next/navigation'
import { getSocket } from '@/lib/socket'
import MessageList from '@/components/chat/MessageList'
import MessageInput from '@/components/chat/MessageInput'
import TypingIndicator from '@/components/chat/TypingIndicator'
import Avatar from '@/components/ui/Avatar'

interface Message {
  id: string
  content: string
  createdAt: string
  user: { id: string; name: string }
}

interface UserProfile {
  id: string
  name: string
  email: string
}

export default function DMPage() {
  const { data: session } = useSession()
  const params = useParams()
  const otherUserId = params.userId as string
  const [otherUser, setOtherUser] = useState<UserProfile | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [typingUser, setTypingUser] = useState<string | null>(null)

  const currentUserId = (session?.user as any)?.id || ''

  useEffect(() => {
    if (!otherUserId || !currentUserId) return
    const roomId = [currentUserId, otherUserId].sort().join('-')
    const socket = getSocket()
    socket.emit('join-dm', roomId)

    socket.on('new-dm', (msg: Message) => {
      setMessages((prev) => [...prev, msg])
    })

    socket.on('user-typing', (userName: string) => {
      setTypingUser(userName)
    })

    socket.on('user-stopped-typing', () => {
      setTypingUser(null)
    })

    fetch(`/api/users`).then((r) => r.json()).then((d) => {
      const user = (d.users || []).find((u: UserProfile) => u.id === otherUserId)
      setOtherUser(user || null)
    })

    fetch(`/api/dm/${otherUserId}`).then((r) => r.json()).then((d) => {
      setMessages(d.messages || [])
    })

    return () => {
      socket.off('new-dm')
      socket.off('user-typing')
      socket.off('user-stopped-typing')
    }
  }, [otherUserId, currentUserId])

  const handleSend = async (content: string) => {
    const socket = getSocket()
    const roomId = [currentUserId, otherUserId].sort().join('-')
    const res = await fetch(`/api/dm/${otherUserId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    })
    const data = await res.json()
    if (res.ok) {
      socket.emit('send-dm', { roomId, message: data })
    }
  }

  const handleTypingStart = () => {
    const socket = getSocket()
    const userName = (session?.user as any)?.name || 'Someone'
    const roomId = [currentUserId, otherUserId].sort().join('-')
    socket.emit('typing-start', { channelId: roomId, userName })
  }

  const handleTypingStop = () => {
    const socket = getSocket()
    const roomId = [currentUserId, otherUserId].sort().join('-')
    socket.emit('typing-stop', { channelId: roomId })
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3 flex-shrink-0">
        {otherUser && <Avatar name={otherUser.name} size="md" />}
        <div>
          <h1 className="font-semibold text-white">{otherUser?.name || 'Loading...'}</h1>
          <p className="text-xs text-gray-500">{otherUser?.email}</p>
        </div>
      </div>

      <MessageList messages={messages} currentUserId={currentUserId} />

      {typingUser && <TypingIndicator userName={typingUser} />}

      <MessageInput
        onSend={handleSend}
        onTypingStart={handleTypingStart}
        onTypingStop={handleTypingStop}
        placeholder={otherUser ? `Message ${otherUser.name}` : 'Type a message...'}
      />
    </div>
  )
}