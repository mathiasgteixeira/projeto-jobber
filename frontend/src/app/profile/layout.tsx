'use client'

import { RequireAuth } from '@/guards'

export default function ProfileLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <RequireAuth message="Faça login para acessar seu perfil">
      {children}
    </RequireAuth>
  )
}
