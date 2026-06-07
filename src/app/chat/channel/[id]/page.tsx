'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useParams } from 'next/navigation'
import { getSocket } from '@/lib/socket'
import MessageList from '@/components/chat/MessageList'
import MessageInput from '@/components/chat/MessageInput'
import TypingIndicator from '@/components/chat/TypingIndicator'
import { Hash, Users } from 'lucide-react'

interface Message {
  id: string
  content: string
  createdAt: string
  user: { id: string; name: string }
}

interface Channel {
  id: string
  name: string
  description: string | null
  _count?: { members: number }
}

export default function ChannelPage() {
  const { data: session } = useSession()
  const params = useParams()
  const channelId = params.id as string
  const [channel, setChannel] = useState<Channel | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [typingUser, setTypingUser] = useState<string | null>(null)

  useEffect(() => {
    if (!channelId) return

    const socket = getSocket()
    socket.emit('join-channel', channelId)

    socket.on('new-message', (msg: Message) => {
      setMessages((prev) => [...prev, msg])
    })

    socket.on('user-typing', (userName: string) => {
      setTypingUser(userName)
    })

    socket.on('user-stopped-typing', () => {
      setTypingUser(null)
    })

    fetch(`/api/channels/${channelId}`).then((r) => r.json()).then((d) => {
      setChannel(d.channel)
    })

    fetch(`/api/channels/${channelId}/messages`).then((r) => r.json()).then((d) => {
      setMessages(d.messages || [])
    })

    return () => {
      socket.emit('leave-channel', channelId)
      socket.off('new-message')
      socket.off('user-typing')
      socket.off('user-stopped-typing')
    }
  }, [channelId])

  const handleSend = async (content: string) => {
    const socket = getSocket()
    const res = await fetch(`/api/channels/${channelId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    })
    const data = await res.json()
    if (res.ok) {
      socket.emit('send-message', { channelId, message: data })
    }
  }

  const handleTypingStart = () => {
    const socket = getSocket()
    const userName = (session?.user as any)?.name || 'Someone'
    socket.emit('typing-start', { channelId, userName })
  }

  const handleTypingStop = () => {
    const socket = getSocket()
    socket.emit('typing-stop', { channelId })
  }

  const currentUserId = (session?.user as any)?.id || ''

  return (
    <div className="flex flex-col h-full">
      {/* Channel Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Hash className="w-5 h-5 text-gray-400" />
          <h1 className="font-semibold text-white">{channel?.name || 'Loading...'}</h1>
          {channel?.description && (
            <span className="text-gray-500 text-sm ml-2">— {channel.description}</span>
          )}
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-sm">
          <Users className="w-4 h-4" />
          <span>{channel?._count?.members ?? 0} members</span>
        </div>
      </div>

      {/* Messages */}
      <MessageList messages={messages} currentUserId={currentUserId} />

      {/* Typing */}
      {typingUser && <TypingIndicator userName={typingUser} />}

      {/* Input */}
      <MessageInput
        onSend={handleSend}
        onTypingStart={handleTypingStart}
        onTypingStop={handleTypingStop}
        placeholder={channel ? `Message #${channel.name}` : 'Type a message...'}
      />
    </div>
  )
}