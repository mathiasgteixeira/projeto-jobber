import { ServiceCreator } from '@/features/services/types'
import { getTypeServiceBadgeStyle } from '@/features/services/lib'
import { UserAvatar } from '@/shared/components/ui/user-avatar'
import { Badge } from '@/shared/components/ui/badge'

type HeaderServiceCardProps = {
  creator: ServiceCreator
  badgeText: string
  typeServiceLabel?: string
}

export function HeaderServiceCard(props: HeaderServiceCardProps) {
  const { creator, badgeText, typeServiceLabel = '' } = props

  const badgeStyle = getTypeServiceBadgeStyle(typeServiceLabel)
  const defaultStyle = 'mt-1 text-xs'
  const badgeClassName = badgeStyle.className
    ? `${defaultStyle} ${badgeStyle.className}`
    : defaultStyle

  return (
    <div className="flex items-center gap-3">
      <UserAvatar
        name={creator.name}
        src={creator.avatarUrl}
        className="h-10 w-10"
        fallbackClassName="bg-primary/10 text-primary"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{creator.name}</p>
        <Badge variant={badgeStyle.variant} className={badgeClassName}>
          {badgeText}
        </Badge>
      </div>
    </div>
  )
}
