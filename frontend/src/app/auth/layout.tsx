'use client'

import { RequireGuest } from '@/guards'

export default function AuthLayout({
  children
}: {
  children: React.ReactNode
}) {
  return <RequireGuest>{children}</RequireGuest>
}
