import { Button, Card, CardContent, UserAvatar } from '@/shared/components/ui'
import type { ServiceCandidature } from '@/features/services/types'
import { RatingDisplay } from '@/features/reviews'
import {
  formatCurrency,
  formatDeadline,
  WITHOUT_DEADLINE_TEXT
} from '@/shared/lib'

export type CandidateCardProps = {
  candidate: ServiceCandidature
  onSelect: (candidate: ServiceCandidature) => void
  onViewProfile: (id: string) => void
}

export function CandidateCard({
  candidate,
  onSelect,
  onViewProfile
}: CandidateCardProps) {
  const displayName = candidate.user?.name ?? 'Candidato'
  const avatarUrl = candidate.user?.avatarUrl

  const proposedPrice = formatCurrency(candidate.proposedPrice ?? 0)
  const proposedCompletionDate = candidate.proposedCompletionDate
    ? formatDeadline(candidate.proposedCompletionDate)
    : WITHOUT_DEADLINE_TEXT

  const handleViewProfile = () => onViewProfile?.(candidate.userId)

  const averageRating = Number(candidate.user?.avg_rating ?? 0)
  const totalReviews = Number(candidate.user?.rating_count ?? 0)

  return (
    <Card className="overflow-hidden hover:border-[#f7be16]/50 transition-colors">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <UserAvatar
              name={displayName}
              src={avatarUrl}
              className="h-12 w-12 border-2 border-gray-100 shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
              fallbackClassName="bg-[#0d4a5f] text-white"
              onClick={handleViewProfile}
            />
            <div>
              <h3
                className="font-semibold text-gray-900 cursor-pointer hover:text-[#0d4a5f] hover:underline transition-colors"
                onClick={handleViewProfile}
              >
                {displayName}
              </h3>
              <RatingDisplay
                rating={averageRating}
                reviewCount={totalReviews}
                size="sm"
              />
            </div>
          </div>

          <Button
            size="sm"
            className="bg-[#0d4a5f] hover:bg-[#0b3d4f] px-5 shrink-0"
            onClick={() => onSelect(candidate)}
          >
            Selecionar
          </Button>
        </div>

        <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-0.5">Proposta</p>
            <p className="text-lg font-bold text-[#0d4a5f]">{proposedPrice}</p>
          </div>

          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-0.5">Entrega</p>
            <p className="text-sm font-medium text-gray-700">
              {proposedCompletionDate}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
