'use client'

import { JobberLogo } from '@/shared/components/layout'
import { LoginTab, RegisterTab } from '@/features/auth'
import { Button, Tabs, TabsList, TabsTrigger } from '@/shared/components/ui'
import { RegisterStepType, TabType } from '@/features/auth'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useAuthContext } from '@/features/auth'
import { CheckCircle2 } from 'lucide-react'

export default function Auth() {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.LOGIN)
  const { showRegisterSuccess } = useAuthContext()

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [registerStep, setRegisterStep] = useState<RegisterStepType>(
    RegisterStepType.FIRST
  )
  const handleTabChange = (v: TabType) => {
    setActiveTab(v)
    setRegisterStep(RegisterStepType.FIRST)
  }

  const router = useRouter()
  const searchParams = useSearchParams()
  const rawRedirect = searchParams.get('redirect')
  const redirectTo =
    rawRedirect?.startsWith('/') && !rawRedirect.startsWith('//')
      ? rawRedirect
      : '/services'

  const handleRedirectToServices = () => router.push(redirectTo)

  if (showRegisterSuccess)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center animate-in zoom-in duration-500">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-3">Conta criada com sucesso!</h1>
          <p className="text-muted-foreground mb-8">
            Bem-vindo ao Jobber! Agora você pode explorar serviços disponíveis
            ou criar seus próprios anúncios.
          </p>
          <Button
            onClick={handleRedirectToServices}
            className="w-full bg-secondary hover:bg-secondary/90"
            size="lg"
          >
            Ir para serviços disponíveis
          </Button>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-in fade-in slide-in-from-top duration-500">
          <div className="flex justify-center mb-4">
            <JobberLogo size={30} />
          </div>
          <p className="text-muted-foreground text-center mt-5">
            Acesse sua conta ou crie uma nova para contratar ou trabalhar
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 animate-in fade-in slide-in-from-bottom duration-500">
          <Tabs
            value={activeTab}
            onValueChange={(v) => handleTabChange(v as TabType)}
          >
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value={TabType.LOGIN}> Entrar </TabsTrigger>
              <TabsTrigger value={TabType.REGISTER}> Criar conta </TabsTrigger>
            </TabsList>

            <LoginTab onSucess={handleRedirectToServices} />
            <RegisterTab onBackToLogin={() => handleTabChange(TabType.LOGIN)} />
          </Tabs>
        </div>
      </div>
    </div>
  )
}
