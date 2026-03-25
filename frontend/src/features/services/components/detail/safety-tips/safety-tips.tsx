import { Flag } from 'lucide-react'

export function SafetyTips() {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <h4 className="font-semibold text-sm text-[#0d4a5f] mb-2 flex items-center gap-2">
        <Flag className="w-4 h-4" /> Dicas de segurança
      </h4>
      <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4">
        <li>Nunca aceite pagamentos fora da plataforma Jobber.</li>
        <li>Mantenha toda a comunicação dentro do chat oficial.</li>
        <li>Não compartilhe dados bancários ou pessoais sensíveis.</li>
      </ul>
    </div>
  )
}
