'use client'

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { UserAvatar } from '@/shared/components/ui/user-avatar'
import { Shield } from 'lucide-react'
import type { ServiceCreator } from '@/features/services/types'
import { useRouter } from 'next/navigation'
import { RatingDisplay } from '@/features/reviews'
import { formatISOToBrazilianDate } from '@/shared/lib'

type ContractorInfoProps = {
  contractor: ServiceCreator
}

export function ContractorInfo({ contractor }: ContractorInfoProps) {
  const router = useRouter()

  const handleViewProfile = () => router.push(`/profile/${contractor.id}`)

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4 border-b bg-gray-50/50">
        <CardTitle className="text-sm font-medium text-gray-900 flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#0d4a5f]" />
          Sobre o Contratante
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center mb-6">
          <UserAvatar
            name={contractor.name}
            src={contractor.avatarUrl}
            className="h-20 w-20 mb-3 border-4 border-white shadow-md"
            fallbackClassName="bg-[#0d4a5f] text-white text-xl"
          />
          <h3 className="font-bold text-lg text-gray-900">{contractor.name}</h3>

          <RatingDisplay
            rating={contractor.avg_rating}
            reviewCount={contractor.rating_count ?? 0}
            size="md"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm py-2 border-b border-gray-100">
            <span className="text-muted-foreground">Membro desde</span>
            <span className="font-medium text-gray-700">
              {contractor.createdAt
                ? formatISOToBrazilianDate(contractor.createdAt)
                : '—'}
            </span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b border-gray-100">
            <span className="text-muted-foreground">Serviços publicados</span>
            <span className="font-medium text-gray-700">
              {contractor._count?.servicesCreated ?? 0}
            </span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full mt-6 text-xs h-8 bg-gray-100 text-gray-900 border-gray-200 shadow-sm hover:bg-green-600 hover:text-white hover:border-green-600 hover:shadow-md"
          onClick={handleViewProfile}
        >
          Ver perfil completo
        </Button>
      </CardContent>
    </Card>
  )
}
