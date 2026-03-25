import {
  UserAvatar,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/shared'
import { Briefcase, User, LogOut } from 'lucide-react'
import { DATA_TESTID } from '@/shared/lib/constants'

export type UserDropdownMenuProps = {
  user: { name: string; avatarUrl?: string | null } | null
  onAvatarClick?: () => void
  onMyServices?: () => void
  onLogout?: () => void
}

export function UserDropdownMenu(props: UserDropdownMenuProps) {
  const { user, onAvatarClick, onMyServices, onLogout } = props
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="outline-none rounded-full"
          data-testid={DATA_TESTID.USER_DROPDOWN_MENU}
        >
          <UserAvatar
            name={user?.name ?? 'Usuário'}
            src={user?.avatarUrl}
            useInitials
            className="h-10 w-10 bg-primary"
            fallbackClassName="bg-primary text-white"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onAvatarClick} className="cursor-pointer">
          <User className="mr-2 h-4 w-4" />
          <span>Meu Perfil</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onMyServices} className="cursor-pointer">
          <Briefcase className="mr-2 h-4 w-4" />
          <span>Meus Serviços</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onLogout}
          className="cursor-pointer text-red-600 focus:text-red-600"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
