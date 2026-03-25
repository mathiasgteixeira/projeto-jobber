import { Card } from '@/shared/components/ui/card'
import { formatCurrency } from '@/shared/lib/format'
import { Calendar, DollarSign, Info } from 'lucide-react'
import { formatDeadline, WITHOUT_DEADLINE_TEXT } from '@/shared/lib'

type ContractorProposalProps = {
  originalPrice: number
  originalDeadline: string
}
export function ContractorProposal(props: ContractorProposalProps) {
  const { originalPrice, originalDeadline } = props

  const renderOriginalDeadline = () => {
    if (originalDeadline) return formatDeadline(originalDeadline)
    return WITHOUT_DEADLINE_TEXT
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Info className="w-4 h-4 text-[#0d4a5f]" />
        <h3 className="font-semibold text-sm text-gray-900 uppercase tracking-wide">
          Condições do Contratante
        </h3>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="w-4 h-4 text-[#f7be16]" />
              <span className="font-medium">Valor proposto:</span>
            </div>
            <span className="text-lg font-bold text-[#0d4a5f]">
              {formatCurrency(originalPrice)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 text-[#f7be16]" />
              <span className="font-medium">Prazo final:</span>
            </div>
            <span className="text-lg font-bold text-[#0d4a5f]">
              {renderOriginalDeadline()}
            </span>
          </div>
        </div>
      </Card>
    </div>
  )
}
