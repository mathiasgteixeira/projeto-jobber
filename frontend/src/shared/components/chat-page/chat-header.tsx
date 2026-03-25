'use client'

import { cn } from '@/shared/lib'
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/shared/components/ui/avatar'
import { getInitials } from '@/shared/lib/get-initials'
import { StatusType } from '@/features/services/enums'
import {
  StatusTypeLabel,
  getStatusBadgeClassName
} from '@/features/services/constants'

const OTHER_ROLE_LABEL = {
  creator: 'Contratante',
  jobber: 'Jobber'
} as const

interface ChatHeaderProps {
  name: string
  service: string
  status: string
  otherRole: 'creator' | 'jobber'
  avatarUrl?: string
}

export function ChatHeader({
  name,
  service,
  status,
  otherRole,
  avatarUrl
}: ChatHeaderProps) {
  const statusEnum = (status as StatusType) || StatusType.IN_PROGRESS

  return (
    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-20 min-h-[80px]">
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12 border border-slate-100">
          {avatarUrl ? (
            <AvatarImage src={avatarUrl} alt={name} />
          ) : (
            <AvatarFallback className="bg-slate-50 text-slate-400 font-bold">
              {getInitials(name)}
            </AvatarFallback>
          )}
        </Avatar>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-base text-slate-900">{name}</h2>
            <span className="px-2 py-0.5 bg-[#F1F5F9] text-[#64748B] text-[10px] font-bold rounded uppercase tracking-wider border border-slate-200/50">
              {OTHER_ROLE_LABEL[otherRole]}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <p className="text-slate-400 font-medium">{service}</p>
            <span className="text-slate-300 text-xs">•</span>

            <span
              className={cn(
                'px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wide',
                getStatusBadgeClassName(statusEnum)
              )}
            >
              {StatusTypeLabel[statusEnum] ?? status}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
