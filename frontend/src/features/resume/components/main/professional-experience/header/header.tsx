import { CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Briefcase } from 'lucide-react'

export function ProfessionalExperienceHeader() {
  return (
    <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100">
      <div className="flex items-center gap-2">
        <Briefcase className="w-5 h-5 text-primary" />
        <CardTitle className="text-xl">Experiência Profissional</CardTitle>
      </div>
    </CardHeader>
  )
}
