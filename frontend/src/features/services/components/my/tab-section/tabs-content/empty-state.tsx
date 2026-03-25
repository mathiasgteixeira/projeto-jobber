'use client'

import { Button } from '@/shared/components/ui'
import { type ReactNode } from 'react'

type EmptyStateProps = {
  icon: ReactNode
  title: string
  message: string
  buttonLabel?: string
  buttonIcon?: ReactNode
  onButtonClick?: () => void
  buttonVariant?: 'default' | 'outline'
}

const containerClass =
  'flex flex-col items-center justify-center py-16 bg-background rounded-lg border border-dashed'

export function EmptyState({
  icon,
  title,
  message,
  buttonLabel,
  buttonIcon,
  onButtonClick,
  buttonVariant = 'outline'
}: EmptyStateProps) {
  const showButton = buttonLabel && onButtonClick

  return (
    <div className={containerClass}>
      <div className="bg-muted p-4 rounded-full mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 text-center max-w-sm">
        {message}
      </p>
      {showButton && (
        <Button variant={buttonVariant} onClick={onButtonClick}>
          {buttonIcon}
          {buttonLabel}
        </Button>
      )}
    </div>
  )
}
