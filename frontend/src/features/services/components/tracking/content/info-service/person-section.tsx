import { UserAvatar } from '@/shared/components/ui/user-avatar'

type PersonSectionProps = {
  label: string
  name: string
  avatarUrl?: string | null
}

const avatarClassName = 'h-10 w-10 border-2 border-white shadow'
const fallbackClassName = 'bg-[#0d4a5f] text-white'

export function PersonSection({ label, name, avatarUrl }: PersonSectionProps) {
  return (
    <div>
      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2 font-medium">
        {label}
      </p>
      <div className="flex items-center gap-3">
        <UserAvatar
          name={name}
          src={avatarUrl}
          className={avatarClassName}
          fallbackClassName={fallbackClassName}
        />
        <div>
          <p className="font-semibold text-gray-900 text-sm">{name}</p>
        </div>
      </div>
    </div>
  )
}
