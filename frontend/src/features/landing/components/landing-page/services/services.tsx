'use client'

import { BookOpen, PencilLine, Search } from 'lucide-react'
import { useProtectedAction } from '@/features/landing/hooks'
import { ActionLabel } from '@/features/landing/types'

export function Services() {
  const handleProtectedAction = useProtectedAction()

  return (
    <section className="bg-white py-20 px-4 flex flex-col items-center">
      <div className="text-center mb-12">
        <h2 className="text-[#1A1A1A] text-2xl md:text-3xl font-bold mb-3">
          O que você deseja fazer hoje?
        </h2>
        <p className="text-gray-500 font-normal">
          Escolha a melhor opção para suas necessidades
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-white text-left p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col items-start hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
          <div className="w-12 h-12 bg-[#0D4A5F]/10 rounded-lg flex items-center justify-center mb-6">
            <Search className="w-6 h-6 text-[#0D4A5F]" />
          </div>
          <h3 className="text-[#1A1A1A] font-bold text-xl mb-3">
            Buscar serviços
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-auto">
            Encontre oportunidades de trabalho que combinam com suas habilidades
          </p>
          <button
            type="button"
            className="text-[#1A1A1A] font-semibold text-sm flex items-center gap-2 group mt-6"
            onClick={() =>
              handleProtectedAction({
                actionLabel: ActionLabel.EXPLORE_SERVICES
              })
            }
          >
            Explorar serviços
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
        </div>

        <div className="bg-white text-left p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col items-start hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
          <div className="w-12 h-12 bg-[#F7BE16]/15 rounded-lg flex items-center justify-center mb-6">
            <PencilLine className="w-6 h-6 text-yellow-600" />
          </div>
          <h3 className="text-[#1A1A1A] font-bold text-xl mb-3">
            Criar um serviço
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-auto">
            Publique seu projeto e receba propostas de profissionais
            qualificados
          </p>
          <button
            type="button"
            className="text-[#1A1A1A] font-semibold text-sm flex items-center gap-2 group mt-6"
            onClick={() =>
              handleProtectedAction({ actionLabel: ActionLabel.CREATE_SERVICE })
            }
          >
            Criar agora
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
        </div>

        <div className="bg-white text-left p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col items-start hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
          <div className="w-12 h-12 bg-[#10B981]/10 rounded-lg flex items-center justify-center mb-6">
            <BookOpen className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-[#1A1A1A] font-bold text-xl mb-3">
            Como funciona
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-auto">
            Saiba como o Jobber conecta profissionais e oportunidades
          </p>
          <button
            type="button"
            className="text-[#1A1A1A] font-semibold text-sm flex items-center gap-2 group mt-6"
            onClick={() =>
              handleProtectedAction({ actionLabel: ActionLabel.SEE_MORE })
            }
          >
            Saiba mais
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
