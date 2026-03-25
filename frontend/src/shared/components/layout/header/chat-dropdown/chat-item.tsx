'use client'

import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/shared/components/ui/avatar'
import { getInitials } from '@/shared/lib/get-initials'
import { DropdownMenuItem } from '@/shared/components/ui/dropdown-menu'
import Link from 'next/link'

type ChatItemProps = {
  id: string
  name: string
  lastMsg: string
  time: string
  unread: number // Mudamos de boolean para number
  avatarUrl?: string
}

const ChatItemContent = ({
  name,
  lastMsg,
  time,
  unread
}: Omit<ChatItemProps, 'id'>) => (
  <div className="flex-1 overflow-hidden text-left">
    <div className="flex justify-between items-center mb-0.5">
      <span
        className={`text-sm ${unread > 0 ? 'font-bold text-black' : 'font-medium text-gray-700'}`}
      >
        {name}
      </span>
      <span className="text-xs text-gray-500">{time}</span>
    </div>
    <p
      className={`text-xs truncate ${unread > 0 ? 'text-black font-medium' : 'text-gray-500'}`}
    >
      {lastMsg}
    </p>
  </div>
)

export function ChatItem(props: ChatItemProps) {
  const { id, name, lastMsg, time, unread, avatarUrl } = props

  const renderAvatarImg = () => {
    if (avatarUrl) {
      return <AvatarImage src={avatarUrl} alt={name} />
    }

    return (
      <AvatarFallback className="bg-slate-200 text-slate-600">
        {getInitials(name)}
      </AvatarFallback>
    )
  }

  return (
    <Link href={`/chat?id=${id}`} className="w-full cursor-pointer">
      <DropdownMenuItem className="flex items-start gap-3 p-3 cursor-pointer focus:bg-gray-50 border-b border-gray-100 last:border-0">
        <div className="relative shrink-0">
          <Avatar className="h-10 w-10">{renderAvatarImg()}</Avatar>

          {/* Bolinha indicadora no Avatar */}
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-600 border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </div>

        <ChatItemContent
          name={name}
          lastMsg={lastMsg}
          time={time}
          unread={unread}
        />

        {/* Círculo lateral opcional (se quiser manter o estilo anterior) */}
        {unread > 0 && (
          <div className="h-2 w-2 rounded-full bg-red-600 self-center ml-2" />
        )}
      </DropdownMenuItem>
    </Link>
  )
}
