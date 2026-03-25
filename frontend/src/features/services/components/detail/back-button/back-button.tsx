'use client'

import { Button } from '@/shared/components/ui'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function BackButton() {
  const router = useRouter()

  const onClick = () => router.back()
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className="mb-6 hover:bg-gray-100 -ml-4 md:ml-0 gap-2 text-muted-foreground cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      Voltar
    </Button>
  )
}
