import { Button } from '@/shared/components/ui'
import { LogIn } from 'lucide-react'

export type LoginButtonProps = {
  onClick: () => void
}

export function LoginButton({ onClick }: LoginButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-full"
      onClick={onClick}
      aria-label="Entrar"
    >
      <LogIn className="h-5 w-5" />
    </Button>
  )
}
