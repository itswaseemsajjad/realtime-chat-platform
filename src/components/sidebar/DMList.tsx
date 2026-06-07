'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Avatar from '@/components/ui/Avatar'

interface User {
  id: string
  name: string
}

export default function DMList({ users }: { users: User[] }) {
  const pathname = usePathname()

  return (
    <div>
      {users.map((user) => {
        const isActive = pathname === `/chat/dm/${user.id}`
        return (
          <Link
            key={user.id}
            href={`/chat/dm/${user.id}`}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg mx-1 text-sm transition-colors ${
              isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Avatar name={user.name} size="sm" />
            <span className="truncate">{user.name}</span>
          </Link>
        )
      })}
    </div>
  )
}