type ServiceCardContentProps = {
  title: string
  description: string
}

export function ServiceCardContent(props: ServiceCardContentProps) {
  const { title, description } = props

  return (
    <div className="flex-1">
      <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2">
        {description}
      </p>
    </div>
  )
}
