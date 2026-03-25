import { UserAvatar } from '@/shared/components/ui/user-avatar'

export type HeaderWithAvatarProps = {
  name: string
  email: string
  avatarUrl?: string | null
}

export function HeaderWithAvatar(props: HeaderWithAvatarProps) {
  const { name, email, avatarUrl } = props

  return (
    <div className="bg-gradient-to-r from-primary to-[#0a3a4a] p-8 text-center">
      <UserAvatar
        name={name}
        src={avatarUrl}
        useInitials
        className="w-24 h-24 border-4 border-white shadow-lg mx-auto mb-4"
        fallbackClassName="bg-white text-primary text-4xl font-bold"
      />
      <h2 className="text-2xl font-bold text-white mb-1">{name}</h2>
      <p className="text-white/80">{email}</p>
    </div>
  )
}
