'use client'

import { getAvatarUrl, getInitials } from '@/shared/lib'
import { Avatar, AvatarFallback, AvatarImage } from '../avatar'
import { cn } from '@/shared/lib'

export type UserAvatarProps = {
  name: string
  src?: string | null
  useInitials?: boolean
  className?: string
  fallbackClassName?: string
  onClick?: () => void
}

export function UserAvatar(props: UserAvatarProps) {
  const { name, src, useInitials, className, fallbackClassName, onClick } =
    props

  const url = getAvatarUrl(src)

  const getFallbackText = () => {
    if (!name.trim()) return '?'
    return useInitials ? getInitials(name) : name.charAt(0).toUpperCase()
  }

  const renderAvatarImg = () => {
    if (url) return <AvatarImage src={url} alt={name} />

    return (
      <AvatarFallback className={cn('bg-muted', fallbackClassName)}>
        {getFallbackText()}
      </AvatarFallback>
    )
  }

  return (
    <Avatar
      className={cn(
        'cursor-pointer hover:opacity-90 transition-opacity',
        className
      )}
      onClick={onClick}
    >
      {renderAvatarImg()}
    </Avatar>
  )
}
