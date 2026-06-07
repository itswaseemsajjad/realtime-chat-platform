import { format } from 'date-fns'
import Avatar from '@/components/ui/Avatar'

interface MessageItemProps {
  message: {
    id: string
    content: string
    createdAt: string
    user: { id: string; name: string }
  }
  isOwn?: boolean
}

export default function MessageItem({ message, isOwn }: MessageItemProps) {
  return (
    <div className={`flex gap-3 px-4 py-2 hover:bg-white/5 group ${isOwn ? 'flex-row-reverse' : ''}`}>
      <Avatar name={message.user.name} size="sm" />
      <div className={`flex-1 ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-medium text-gray-200">{message.user.name}</span>
          <span className="text-xs text-gray-500">
            {format(new Date(message.createdAt), 'h:mm a')}
          </span>
        </div>
        <div className={`px-3 py-2 rounded-lg text-sm text-gray-100 max-w-lg break-words ${
          isOwn ? 'bg-indigo-600' : 'bg-white/10'
        }`}>
          {message.content}
        </div>
      </div>
    </div>
  )
}