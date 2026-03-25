import { Card } from '@/shared/components/ui'
import { type ReactNode } from 'react'

type DashboardMetricsProps = {
  icon: ReactNode
  title: string
  value: number
}

export function DashboardMetricCard(props: DashboardMetricsProps) {
  const { icon, title, value } = props

  return (
    <Card className="p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow">
      <div className="bg-primary/10 p-3 rounded-full">{icon}</div>

      <h3 className="text-3xl font-bold ">{value}</h3>
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
    </Card>
  )
}
