'use client'

import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/shared/components/ui/avatar'
import { getInitials } from '@/shared/lib/get-initials'
import { cn } from '@/shared/lib'

type CardConversationProps = {
  id: string
  name: string
  service: string
  lastMsg: string
  time: string
  unreadCount: number
  avatarUrl?: string
  isActive?: boolean
}

export function CardConversation({
  name,
  isActive,
  service,
  lastMsg,
  time,
  unreadCount,
  avatarUrl
}: CardConversationProps) {
  const renderAvatarImg = () => {
    if (avatarUrl) return <AvatarImage src={avatarUrl} alt={name} />
    return (
      <AvatarFallback className="bg-slate-100 text-slate-400 font-bold">
        {getInitials(name)}
      </AvatarFallback>
    )
  }

  return (
    <div
      className={cn(
        'flex items-center gap-3 p-4 cursor-pointer border-b border-gray-100 transition-colors relative',
        isActive ? 'bg-blue-50/50' : 'hover:bg-gray-50'
      )}
    >
      {isActive && (
        <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-full" />
      )}

      <div className="relative">
        <Avatar className="h-12 w-12 border border-slate-100">
          {renderAvatarImg()}
        </Avatar>

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 bg-[#0F172A] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
            {unreadCount}
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-0.5">
          <span
            className={cn(
              'text-sm truncate transition-colors',
              isActive
                ? 'font-extrabold text-blue-900'
                : 'font-bold text-slate-900'
            )}
          >
            {name}
          </span>
          <span className="text-[10px] text-slate-400 font-medium">{time}</span>
        </div>

        <p className="text-[11px] text-blue-600 font-semibold mb-0.5 truncate uppercase tracking-tight">
          {service}
        </p>

        <p
          className={cn(
            'text-xs truncate transition-colors leading-relaxed',
            isActive ? 'text-blue-900/60' : 'text-slate-500'
          )}
        >
          {lastMsg}
        </p>
      </div>
    </div>
  )
}
