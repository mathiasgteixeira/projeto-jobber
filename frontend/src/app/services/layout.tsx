'use client'

import { RequireAuth } from '@/guards'

export default function ServicesLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <RequireAuth message="Faça login para acessar os serviços disponíveis">
      {children}
    </RequireAuth>
  )
}
