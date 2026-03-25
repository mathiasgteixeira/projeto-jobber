'use client'

import { Plus } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { FORM_LABELS } from '../../constants'

type AddExperienceTriggerProps = {
  onClick: () => void
}

export function AddExperienceTrigger({ onClick }: AddExperienceTriggerProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="border border-dashed border-border text-muted-foreground hover:border-primary/60 hover:text-primary hover:bg-primary/5 transition-colors"
      onClick={onClick}
    >
      <Plus className="w-4 h-4" />
      {FORM_LABELS.ADD_TRIGGER}
    </Button>
  )
}
