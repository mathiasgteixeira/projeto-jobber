import { CheckCircle2, Star, History } from 'lucide-react'
import { Badge } from '@/shared/components/ui/badge'
import { pluralize } from '@/shared/lib'

type PublicStatsProps = {
  isPublic: boolean
  averageRating: number
  totalReviews: number
  completedServicesCount: number
}

export function PublicStats(props: PublicStatsProps) {
  const { isPublic, averageRating, totalReviews, completedServicesCount } =
    props

  if (!isPublic) return null

  return (
    <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-100">
      <div className="flex items-center gap-2">
        <div className="bg-[#f7be16]/10 p-2 rounded-full text-[#f7be16]">
          <Star className="w-5 h-5 fill-current" />
        </div>
        <div>
          <div className="font-bold text-lg leading-none">{averageRating}</div>
          <div className="text-xs text-gray-500">
            {totalReviews}{' '}
            {pluralize({
              count: totalReviews,
              singular: 'avaliação',
              plural: 'avaliações'
            })}
          </div>
        </div>
      </div>

      <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

      <div className="flex items-center gap-2">
        <div className="bg-green-50 p-2 rounded-full text-green-600">
          <CheckCircle2 className="w-5 h-5" />
        </div>

        <div>
          <div className="font-bold text-lg leading-none">
            {completedServicesCount}
          </div>
          <div className="text-xs text-gray-500">
            {pluralize({
              count: completedServicesCount,
              singular: 'Serviço',
              plural: 'Serviços'
            })}{' '}
            concluídos
          </div>
        </div>
      </div>

      <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

      <div className="flex items-center gap-2">
        <Badge
          variant="secondary"
          className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-100 h-10 px-3"
        >
          <History className="w-4 h-4 mr-2" />
          Histórico Verificado
        </Badge>
      </div>
    </div>
  )
}
