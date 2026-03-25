import { Button } from '@/shared/components/ui/button'

type EmptyFilterProps = {
  onClearFilters: () => void
  showAction?: boolean
}

export function EmptyFilter(props: EmptyFilterProps) {
  const { onClearFilters, showAction = true } = props

  return (
    <div className="text-center py-16">
      <p className="text-muted-foreground text-lg mb-4">
        Nenhum serviço encontrado com os filtros selecionados
      </p>
      {showAction && (
        <Button variant="outline" onClick={onClearFilters}>
          Limpar filtros
        </Button>
      )}
    </div>
  )
}
