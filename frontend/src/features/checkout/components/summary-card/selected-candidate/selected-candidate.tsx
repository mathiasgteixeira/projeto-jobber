import { UserAvatar } from '@/shared'
import { Star } from 'lucide-react'
import type { UserType } from '@/features/auth/types'

export type SummaryCardSelectedCandidateProps = {
  selectedCandidate: UserType
}

export function SummaryCardSelectedCandidate(
  props: SummaryCardSelectedCandidateProps
) {
  const { selectedCandidate } = props

  return (
    <div>
      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-3 font-medium">
        Profissional selecionado
      </p>
      <div className="flex items-center gap-3">
        <UserAvatar
          name={selectedCandidate.name}
          src={selectedCandidate.avatarUrl}
        />
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            {selectedCandidate.name}
          </p>
          {selectedCandidate.avg_rating != null && (
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 fill-[#f7be16] text-[#f7be16]" />
              <span className="text-xs font-bold">
                {Number(selectedCandidate.avg_rating).toFixed(1)}
              </span>
              {selectedCandidate.rating_count != null &&
                selectedCandidate.rating_count > 0 && (
                  <span className="text-xs text-muted-foreground">
                    {selectedCandidate.rating_count}{' '}
                    {selectedCandidate.rating_count === 1
                      ? 'avaliação'
                      : 'avaliações'}
                  </span>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
