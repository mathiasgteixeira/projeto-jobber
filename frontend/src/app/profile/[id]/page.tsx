'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuthContext } from '@/features/auth'
import { ResumeContent } from '@/features/resume'

export default function PublicResumePage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuthContext()
  const router = useRouter()

  useEffect(() => {
    if (user?.id && id === user.id) {
      router.replace('/profile/resume')
    }
  }, [user?.id, id, router])

  if (user?.id && id === user.id) return null

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <ResumeContent isPublic />
    </div>
  )
}
