import { Button } from '@/shared/components/ui/button'
import { X, FileText } from 'lucide-react'
import { createPortal } from 'react-dom'

type TermsOfUseModalProps = {
  isOpen: boolean
  onClose: () => void
  onAccept: () => void
}

export function TermsOfUseModal(props: TermsOfUseModalProps) {
  const { isOpen, onClose, onAccept } = props

  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-[#e6f0f4] p-2 rounded-lg">
              <FileText className="w-6 h-6 text-[#0d4a5f]" />
            </div>
            <h2 className="text-xl font-bold text-[#0d4a5f]">
              Termos de Uso do Jobber
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-500" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 text-gray-600 text-sm leading-relaxed min-h-0">
          <div className="space-y-6">
            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                1. Aceitação dos Termos
              </h3>
              <p>
                Ao criar uma conta e utilizar o Jobber, você concorda
                expressamente com estes Termos de Uso e nossa Política de
                Privacidade. Se você não concordar com qualquer parte destes
                termos, você não deve utilizar nossos serviços.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                2. Cadastro e Responsabilidades
              </h3>
              <p>
                Para utilizar o Jobber, você deve fornecer informações
                verdadeiras, exatas, atuais e completas. Você é o único
                responsável pela confidencialidade e segurança de suas
                credenciais de acesso e por todas as atividades que ocorram em
                sua conta.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                3. Uso da Plataforma
              </h3>
              <p>
                O Jobber atua como intermediário conectando prestadores de
                serviços e contratantes. Não possuímos vínculo empregatício com
                os profissionais cadastrados nem garantimos a qualidade ou
                conclusão dos serviços, embora ofereçamos ferramentas para
                mediação e avaliação.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                4. Conduta Esperada
              </h3>
              <p>
                Esperamos que todos os usuários mantenham uma conduta
                profissional e respeitosa. É estritamente proibido publicar
                conteúdo ofensivo, discriminatório, fraudulento ou que viole
                direitos de terceiros. O assédio de qualquer natureza resultará
                no banimento imediato da plataforma.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                5. Avaliações e Reputação
              </h3>
              <p>
                As avaliações devem ser baseadas em experiências reais de
                serviço. O Jobber se reserva o direito de remover avaliações que
                violem nossas políticas de conteúdo ou que sejam comprovadamente
                falsas.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                6. Limitações de Responsabilidade
              </h3>
              <p>
                O Jobber não se responsabiliza por danos diretos ou indiretos
                resultantes do uso da plataforma, incluindo, mas não se
                limitando a, disputas entre usuários, cancelamentos de serviços
                ou falhas técnicas.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-[#0d4a5f] text-base mb-2">
                7. Privacidade e Dados
              </h3>
              <p>
                Respeitamos sua privacidade. Seus dados pessoais serão tratados
                em conformidade com a Lei Geral de Proteção de Dados (LGPD).
                Utilizamos seus dados para melhorar sua experiência, processar
                pagamentos e garantir a segurança da plataforma.
              </p>
            </section>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-3 rounded-b-2xl shrink-0">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-gray-300 hover:bg-white hover:text-gray-700"
          >
            Fechar
          </Button>
          <Button
            onClick={onAccept}
            className="bg-[#0d4a5f] hover:bg-[#0d4a5f]/90 text-white min-w-[140px]"
          >
            Aceitar Termos
          </Button>
        </div>
      </div>
    </div>,
    document.body
  )
}
