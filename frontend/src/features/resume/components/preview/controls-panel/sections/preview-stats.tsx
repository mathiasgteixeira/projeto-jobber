import { CheckCircle2 } from 'lucide-react'
import { useResumePreviewContext } from '../../../../context'

export function PreviewStats() {
  const { data } = useResumePreviewContext()

  return (
    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Experiências incluídas</span>
        <span className="font-semibold text-gray-900">
          {data.experiences.length}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Competências</span>
        <span className="font-semibold text-gray-900">
          {data.skills.length}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Serviços verificados</span>
        <span className="font-semibold text-[#f7be16] flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {data.experiences.filter((e) => e.isJobberService).length}
        </span>
      </div>
    </div>
  )
}
