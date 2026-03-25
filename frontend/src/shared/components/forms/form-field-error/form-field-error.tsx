import { AlertCircle } from 'lucide-react'

type FormFieldErrorProps = {
  message?: string
  className?: string
  withIcon?: boolean
}

export function FormFieldError(props: FormFieldErrorProps) {
  const { message, className, withIcon = false } = props

  if (!message) return null

  const renderMessageWithIcon = () => (
    <span className="inline-flex items-center gap-1">
      <AlertCircle className="w-3 h-3 shrink-0" />
      {message}
    </span>
  )

  return (
    <p className={className ?? 'text-sm text-destructive'} role="alert">
      {withIcon ? renderMessageWithIcon() : message}
    </p>
  )
}
