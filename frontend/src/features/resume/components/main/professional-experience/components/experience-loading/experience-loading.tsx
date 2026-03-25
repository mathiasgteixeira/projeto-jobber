import { Loader2 } from 'lucide-react'

export function ExperienceLoading() {
  return (
    <div className="flex justify-center py-8 text-muted-foreground">
      <Loader2 className="h-6 w-6 animate-spin" />
    </div>
  )
}
