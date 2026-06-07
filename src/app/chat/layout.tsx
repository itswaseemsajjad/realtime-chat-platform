'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import ChannelList from '@/components/sidebar/ChannelList'
import DMList from '@/components/sidebar/DMList'
import Avatar from '@/components/ui/Avatar'
import { Plus, MessageSquare, Hash, LogOut } from 'lucide-react'

interface Channel {
  id: string
  name: string
  isPrivate: boolean
}

interface User {
  id: string
  name: string
}

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [channels, setChannels] = useState<Channel[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [showNewChannel, setShowNewChannel] = useState(false)
  const [newChannelName, setNewChannelName] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  useEffect(() => {
    if (status === 'authenticated') {
      fetch('/api/channels').then((r) => r.json()).then((d) => setChannels(d.channels || []))
      fetch('/api/users').then((r) => r.json()).then((d) => setUsers(d.users || []))
    }
  }, [status])

  const handleCreateChannel = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newChannelName.trim()) return
    const res = await fetch('/api/channels', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newChannelName.trim().toLowerCase().replace(/\s+/g, '-') }),
    })
    const data = await res.json()
    if (res.ok) {
      setChannels((prev) => [...prev, data])
      setNewChannelName('')
      setShowNewChannel(false)
      router.push(`/chat/channel/${data.id}`)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const currentUser = session?.user as any

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-60 bg-gray-900 border-r border-white/10 flex flex-col flex-shrink-0">
        {/* Workspace Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <span className="font-bold text-white">ChatSpace</span>
          </div>
        </div>

        {/* Channels */}
        <div className="flex-1 overflow-y-auto py-2">
          <div className="px-3 mb-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Channels</span>
              <button
                onClick={() => setShowNewChannel(!showNewChannel)}
                className="text-gray-500 hover:text-white p-0.5 rounded"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            {showNewChannel && (
              <form onSubmit={handleCreateChannel} className="mb-2">
                <input
                  type="text"
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  placeholder="channel-name"
                  autoFocus
                  className="w-full px-2 py-1 bg-white/10 border border-white/20 rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                />
              </form>
            )}
          </div>
          <ChannelList channels={channels} />

          <div className="px-3 mt-4 mb-1">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Direct Messages</span>
          </div>
          <DMList users={users.filter((u) => u.id !== currentUser?.id)} />
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <Avatar name={currentUser?.name || 'User'} size="sm" />
              <span className="text-sm text-gray-300 truncate">{currentUser?.name}</span>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/auth/login' })}
              className="text-gray-500 hover:text-white p-1 rounded"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {children}
      </div>
    </div>
  )
}