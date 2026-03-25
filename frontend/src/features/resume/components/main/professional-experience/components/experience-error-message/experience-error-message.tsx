type ExperienceErrorMessageProps = {
  message: string
}

export function ExperienceErrorMessage({
  message
}: ExperienceErrorMessageProps) {
  return (
    <p className="text-sm text-destructive" role="alert">
      {message}
    </p>
  )
}
