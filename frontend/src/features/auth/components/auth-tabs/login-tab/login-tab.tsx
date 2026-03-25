'use client'

import { InputWithLabel } from '@/shared/components/forms'
import { Button, TabsContent } from '@/shared/components/ui'
import { useAuthContext } from '@/features/auth'
import { FormProvider, useForm } from 'react-hook-form'
import { TabType } from '@/features/auth/enums'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { LOGIN_TOAST } from './constants'

export type FormLoginProps = {
  email: string
  password: string
}

export function LoginTab({ onSucess }: { onSucess: () => void }) {
  const { login, loading } = useAuthContext()

  const loginMethods = useForm<FormLoginProps>({
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const onSubmit = async (data: FormLoginProps) => {
    try {
      const { email, password } = data

      await login({ email, password })

      toast.success(LOGIN_TOAST.success.title, {
        description: LOGIN_TOAST.success.description,
        duration: LOGIN_TOAST.success.duration
      })

      onSucess?.()
    } catch (error) {
      toast.error(LOGIN_TOAST.error.title, {
        description: LOGIN_TOAST.error.description
      })
      console.error(error)
    }
  }

  return (
    <FormProvider {...loginMethods}>
      <TabsContent value={TabType.LOGIN} className="space-y-4">
        <form
          onSubmit={loginMethods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <div className="space-y-2">
            <InputWithLabel
              id="email"
              type="email"
              placeholder="seu@email.com"
              label="Email"
            />
          </div>

          <div className="space-y-2">
            <InputWithLabel
              id="password"
              type="password"
              placeholder="••••••••"
              label="Senha"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90"
            size="lg"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-1" /> : 'Entrar'}
          </Button>
        </form>
      </TabsContent>
    </FormProvider>
  )
}
