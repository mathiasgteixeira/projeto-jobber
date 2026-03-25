import { Search } from 'lucide-react'

type SearchSubmitButtonProps = {
  onClick: () => void
}

export function SearchSubmitButton(props: SearchSubmitButtonProps) {
  const { onClick } = props

  return (
    <button
      type="button"
      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
      aria-label="Buscar serviços"
      onClick={onClick}
    >
      <Search className="h-4 w-4" />
    </button>
  )
}
