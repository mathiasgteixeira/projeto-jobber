type CurriculumControlsPanelTitleProps = {
  title: string
  description: string
}

export function CurriculumControlsPanelTitle({
  title,
  description
}: CurriculumControlsPanelTitleProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#0d4a5f] mb-2">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
