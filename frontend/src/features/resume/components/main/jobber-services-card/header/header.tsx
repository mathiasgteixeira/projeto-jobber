import { Badge } from '@/shared/components/ui/badge'
import {
  CardHeader,
  CardTitle,
  CardDescription
} from '@/shared/components/ui/card'
import { History } from 'lucide-react'

export function JobberServicesCardHeader() {
  return (
    <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-[#f7be16]/5 to-transparent">
      <div className="flex items-center gap-2">
        <Badge
          variant="secondary"
          className="bg-[#f7be16] text-primary hover:bg-[#f7be16]/90 border-none"
        >
          <History className="w-3 h-3 mr-1" />
          Histórico Verificado
        </Badge>
        <CardTitle className="text-xl text-primary">
          Serviços no Jobber
        </CardTitle>
      </div>
      <CardDescription>
        Histórico profissional comprovado pelos serviços realizados na
        plataforma.
      </CardDescription>
    </CardHeader>
  )
}
