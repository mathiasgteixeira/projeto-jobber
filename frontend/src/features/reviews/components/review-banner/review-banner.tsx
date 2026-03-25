import { Card, CardContent } from '@/shared/components/ui/card'

import { Star } from 'lucide-react'
import { ServiceRole } from '@/features/services/enums'
import { Button } from '@/shared/components/ui/button'

type ReviewBannerProps = {
  role: ServiceRole
  onReview: () => void
}

export function ReviewBanner({ role, onReview }: ReviewBannerProps) {
  return (
    <Card className="shadow-sm border-[#0d4a5f]/20 bg-[#0d4a5f]/5">
      <CardContent className="pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f7be16]/20">
              <Star className="h-5 w-5 text-[#f7be16]" />
            </div>
            <div>
              <p className="font-semibold text-[#0d4a5f]">
                Sua opinião importa
              </p>
              <p className="text-sm text-gray-600">
                {role === ServiceRole.JOBBER
                  ? 'Avalie o contratante e ajude outros profissionais.'
                  : 'Avalie o profissional e ajude outros contratantes.'}
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={onReview}
            className="shrink-0 border-[#0d4a5f] text-[#0d4a5f] hover:bg-[#0d4a5f] hover:text-white"
          >
            {role === ServiceRole.JOBBER
              ? 'Avaliar contratante'
              : 'Avaliar profissional'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
