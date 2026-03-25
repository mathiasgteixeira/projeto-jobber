'use client'

import { useRouter } from 'next/navigation'
import { PreviewControlsPanel, ResumePdfTemplate } from '@/features/resume'
import { ResumePreviewProvider } from '@/features/resume/context'
import { useResumePreview } from '@/features/resume/hooks'
import { RegenerateModal } from '@/features/resume/components/preview/regenerate-modal'
import { useAuthContext } from '@/features/auth/context/use-auth-context'

export default function ResumePreviewPage() {
  const router = useRouter()
  const { user } = useAuthContext()
  const preview = useResumePreview({ user })

  if (!preview.data) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <p className="text-lg text-gray-500">
          Não foi possível carregar os dados do currículo.
        </p>
        <button
          onClick={() => router.push('/profile/resume')}
          className="text-[#0d4a5f] underline hover:text-[#f7be16]"
        >
          Voltar e gerar novamente
        </button>
      </div>
    )
  }

  return (
    <ResumePreviewProvider value={{ ...preview, data: preview.data }}>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8 max-w-[1400px] mx-auto">
            <div className="flex-1">
              <div className="sticky top-24">
                <ResumePdfTemplate />
              </div>
            </div>

            <PreviewControlsPanel />
          </div>
        </div>
      </div>

      <RegenerateModal />
    </ResumePreviewProvider>
  )
}
