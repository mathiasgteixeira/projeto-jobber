import { useRouter } from 'next/navigation'
import { Calendar, DollarSign, Briefcase, ExternalLink } from 'lucide-react'
import { formatCurrency, formatDeadline } from '@/shared/lib/format'
import { StatusType } from '@/features/services/enums'
import {
  StatusTypeLabel,
  getStatusBadgeClassName
} from '@/features/services/constants'
import { ChatType } from './index'

export function ChatServiceDetails({ chat }: { chat: ChatType }) {
  const router = useRouter()
  const status = (chat.status as StatusType) || StatusType.IN_PROGRESS
  return (
    <div className="w-110 h-full border-l border-slate-100 bg-slate-50/50 flex flex-col items-center justify-start py-10 overflow-y-auto">
      <div className="w-[92%] max-w-[350px] bg-white border border-slate-300 rounded-[1.0rem] p-8 shadow-sm shadow-slate-200/40 flex flex-col">
        <h2 className="font-bold text-base mb-8 text-slate-900 tracking-tight">
          Detalhes do Serviço
        </h2>

        <div className="flex flex-col">
          <div className="space-y-2 mb-6">
            <label className="text-[11px] uppercase font-bold text-slate-400 flex items-center gap-2 tracking-widest">
              <Briefcase size={14} className="text-slate-300" />
              Serviço
            </label>
            <p className="font-bold text-slate-800 text-base leading-snug">
              {chat.service || 'Dev web'}
            </p>
          </div>

          <div className="h-px bg-slate-100 w-full mb-6" />

          <div className="grid grid-cols-2 gap-0 mb-6">
            <div className="space-y-2 pr-6 border-r border-slate-100">
              <label className="text-[11px] uppercase font-bold text-slate-400 flex items-center gap-1.5 tracking-widest">
                <DollarSign size={14} className="text-slate-300" />
                Valor
              </label>
              <p className="font-bold text-slate-900 text-base">
                {formatCurrency(Number(chat.price) || 200)}
              </p>
            </div>

            <div className="space-y-2 pl-6">
              <label className="text-[11px] uppercase font-bold text-slate-400 flex items-center gap-1.5 tracking-widest">
                <Calendar size={14} className="text-slate-300" />
                Prazo
              </label>
              <p className="font-bold text-slate-900 text-[11px] leading-tight">
                {chat.deadline ? formatDeadline(chat.deadline) : 'Sem prazo'}
              </p>
            </div>
          </div>

          <div className="h-px bg-slate-100 w-full mb-6" />

          <div className="space-y-3 mb-10">
            <label className="text-[11px] uppercase font-bold text-slate-400 tracking-widest">
              Status Atual
            </label>
            <div
              className={`w-full py-1.5 text-center rounded-2xl text-xs font-bold shadow-sm ${getStatusBadgeClassName(status)}`}
            >
              {StatusTypeLabel[status] ?? chat.status}
            </div>
          </div>

          <button
            onClick={() => router.push(`/services/${chat.id}/tracking`)}
            className="w-full py-4 border border-slate-800 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <ExternalLink size={16} className="text-slate-500" />
            Ver Serviço
          </button>
        </div>
      </div>
    </div>
  )
}
