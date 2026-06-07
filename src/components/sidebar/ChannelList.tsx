'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Hash, Lock } from 'lucide-react'

interface Channel {
  id: string
  name: string
  isPrivate: boolean
}

export default function ChannelList({ channels }: { channels: Channel[] }) {
  const pathname = usePathname()

  return (
    <div>
      {channels.map((channel) => {
        const isActive = pathname === `/chat/channel/${channel.id}`
        return (
          <Link
            key={channel.id}
            href={`/chat/channel/${channel.id}`}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg mx-1 text-sm transition-colors ${
              isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {channel.isPrivate ? <Lock className="w-3.5 h-3.5 flex-shrink-0" /> : <Hash className="w-3.5 h-3.5 flex-shrink-0" />}
            <span className="truncate">{channel.name}</span>
          </Link>
        )
      })}
    </div>
  )
}