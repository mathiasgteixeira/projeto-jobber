import Link from 'next/link'
import { Briefcase, LogOut, Pencil } from 'lucide-react'
import { Button } from '@/shared'

type ActionsSectionProps = {
  onResume: () => void
  onLogout: () => void
}

export function ActionsSection(props: ActionsSectionProps) {
  const { onResume, onLogout } = props

  return (
    <div className="pt-6 space-y-3">
      <Button
        className="w-full bg-[#0d4a5f] hover:bg-[#0d4a5f]/90 text-white"
        onClick={onResume}
      >
        <Briefcase className="w-4 h-4 mr-2" />
        Meu Currículo
      </Button>
      <Button variant="outline" className="w-full" asChild>
        <Link href="/profile/edit">
          <Pencil className="w-4 h-4 mr-2" />
          Editar perfil
        </Link>
      </Button>
      <Button
        variant="outline"
        className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
        onClick={onLogout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Sair da conta
      </Button>
    </div>
  )
}
