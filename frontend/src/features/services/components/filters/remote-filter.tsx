import { Label, Switch } from '@/shared/components/ui'

type RemoteFilterProps = {
  isRemote: boolean
  setIsRemote: (isRemote: boolean) => void
}

export function RemoteFilter(props: RemoteFilterProps) {
  const { isRemote, setIsRemote } = props

  return (
    <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <Label htmlFor="remote-filter-switch" className="text-primary">
            Apenas remoto
          </Label>
          <p className="text-xs text-muted-foreground">
            Mostra somente serviços que podem ser realizados online.
          </p>
        </div>
        <Switch
          id="remote-filter-switch"
          checked={isRemote}
          onCheckedChange={setIsRemote}
        />
      </div>
    </div>
  )
}
