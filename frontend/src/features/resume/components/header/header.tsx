'use client'

import { Button } from '@/shared'
import { ArrowLeft, FileText, Download, Sparkles } from 'lucide-react'

type ResumeHeaderProps = {
  onBack: () => void
  isPublic: boolean
  onExportClick: () => void
  hasExperiences: boolean
}

export function ResumeHeader(props: ResumeHeaderProps) {
  const { onBack, isPublic, onExportClick, hasExperiences } = props

  const getBackText = () => (isPublic ? 'Voltar' : 'Voltar para Perfil')

  const getTitle = () => (isPublic ? 'Perfil do Jobber' : 'Meu Currículo')

  const getDescription = () =>
    isPublic
      ? 'Veja histórico, avaliações e experiências profissionais.'
      : 'Gerencie suas experiências e visualize seu histórico profissional construído no Jobber.'

  return (
    <div className="bg-primary text-white pt-8 pb-16 px-4">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            className="text-white hover:text-white/80 hover:bg-white/10 pl-0"
            onClick={onBack}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {getBackText()}
          </Button>

          {!isPublic && (
            <div className="flex items-center gap-2">
              <div className="relative group">
                <Button
                  onClick={onExportClick}
                  className="bg-[#f7be16] text-primary hover:bg-[#d9a613] font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!hasExperiences}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exportar currículo
                </Button>

                {!hasExperiences && (
                  <div className="absolute top-full right-0 mt-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50">
                    Cadastre pelo menos 1 experiência para exportar
                    <div className="absolute bottom-full right-4 border-4 border-transparent border-b-gray-900" />
                  </div>
                )}
              </div>
              <span
                title="Ao exportar, a IA gerará resumo, título, competências e descrições com base no seu histórico. Você poderá revisar e editar tudo antes de baixar."
                className="cursor-help"
              >
                <Sparkles className="w-4 h-4 text-[#f7be16]" />
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-6 h-6 text-[#f7be16]" />
          <h1 className="text-3xl font-bold">{getTitle()}</h1>
        </div>
        <p className="text-white/80 max-w-2xl">{getDescription()}</p>
      </div>
    </div>
  )
}
