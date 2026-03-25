import { Card, CardContent } from '@/shared/components/ui/card'
import { UserAvatar } from '@/shared/components/ui/user-avatar'
import { RatingDisplay } from '@/features/reviews'
import { formatCurrency, formatISOToBrazilianDate } from '@/shared/lib'
import { Button } from '@/shared/components/ui/button'
import { UserType } from '@/features/auth/types/auth.types'

type ProfessionalResponsableProps = {
  hiredJobber: UserType
  finalPrice: number
  completedDate: string
  onViewProfile: (id: string) => void
}

export function ProfessionalResponsable(props: ProfessionalResponsableProps) {
  const { hiredJobber, finalPrice, completedDate, onViewProfile } = props

  return (
    <>
      <h2 className="text-xl font-semibold text-[#0d4a5f]">
        Profissional responsável
      </h2>

      <Card className="overflow-hidden shadow-sm border-gray-200 bg-white">
        <CardContent className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <UserAvatar
              name={hiredJobber.name}
              src={hiredJobber.avatarUrl}
              className="h-16 w-16 border-2 border-gray-200 shadow-sm"
              fallbackClassName="bg-[#0d4a5f] text-white text-lg"
              onClick={() => onViewProfile?.(hiredJobber.id ?? '')}
            />

            <div className="flex-1 min-w-0">
              <h3
                className="font-semibold text-lg text-gray-900 cursor-pointer hover:text-[#0d4a5f] hover:underline transition-colors"
                onClick={() => onViewProfile?.(hiredJobber.id ?? '')}
              >
                {hiredJobber.name}
              </h3>

              <RatingDisplay
                rating={hiredJobber.avg_rating}
                reviewCount={hiredJobber.rating_count ?? 0}
                size="md"
                showReviewCount={hiredJobber.rating_count != null}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-200">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
                Valor acordado
              </p>
              <p className="text-xl font-bold text-[#0d4a5f]">
                {formatCurrency(finalPrice)}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
                Data de conclusão
              </p>
              <p className="text-base font-semibold text-gray-700">
                {completedDate ? formatISOToBrazilianDate(completedDate) : '—'}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full mt-6 border-gray-300 hover:bg-gray-50 hover:border-[#0d4a5f] transition-colors"
            onClick={() => onViewProfile?.(hiredJobber.id ?? '')}
          >
            Ver perfil completo
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
