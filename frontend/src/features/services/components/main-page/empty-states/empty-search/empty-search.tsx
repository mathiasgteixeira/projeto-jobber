import { Button } from '@/shared/components/ui/button'

type EmptySearchProps = {
  searchTerm: string
  onClearSearch: () => void
}

export function EmptySearch(props: EmptySearchProps) {
  const { searchTerm, onClearSearch } = props

  return (
    <div className="text-center py-16">
      <p className="text-muted-foreground text-lg mb-4">
        {`Nenhum serviço encontrado para a busca "${searchTerm}".`}
      </p>
      <Button variant="outline" onClick={onClearSearch}>
        Limpar busca
      </Button>
    </div>
  )
}
