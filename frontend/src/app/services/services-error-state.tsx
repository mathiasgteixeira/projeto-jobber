import { Button } from '@/shared/components/ui'

type ServicesErrorStateProps = {
  message: string
  onRetry: () => void
}

export function ServicesErrorState({
  message,
  onRetry
}: ServicesErrorStateProps) {
  return (
    <div className="min-h-screen bg-muted/20 pb-20 md:pb-8 flex items-center justify-center">
      <div className="text-center">
        <p className="text-destructive mb-4">{message}</p>
        <Button variant="outline" onClick={onRetry}>
          Tentar novamente
        </Button>
      </div>
    </div>
  )
}
