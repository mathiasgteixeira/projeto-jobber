'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/shared/components/ui/card'
import { UserAvatar } from '@/shared/components/ui/user-avatar'
import { CompleteNameField } from './complete-name'
import { LocationField } from './location'
import { PrivateFields } from './private'
import { PublicStats } from './public'
import { useParams } from 'next/navigation'
import { usersService } from '@/features/auth/api'
import {
  getMyServicesMetrics,
  getPublicUserServicesMetrics
} from '@/features/services/api'
import { getAddress } from '@/features/profile/api/address.client'
import type { UserType } from '@/features/auth/types'

type PersonalInfoCardProps = {
  isPublic: boolean
}

export function PersonalInfoCard(props: PersonalInfoCardProps) {
  const { isPublic } = props
  const params = useParams<{ id?: string }>()
  const [user, setUser] = useState<UserType | null>(null)
  const [completedServicesCount, setCompletedServicesCount] = useState(0)
  const [city, setCity] = useState<string | null>(null)
  const [state, setState] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadUser = async () => {
      try {
        const loadedUser = params.id
          ? await usersService.getUserById(params.id)
          : await usersService.getMe()
        if (isMounted) setUser(loadedUser ?? null)
      } catch {
        if (isMounted) setUser(null)
      }
    }

    void loadUser()
    return () => {
      isMounted = false
    }
  }, [params.id])

  useEffect(() => {
    let isMounted = true
    const loadMetrics = async () => {
      try {
        if (params.id) {
          const metrics = await getPublicUserServicesMetrics(params.id)
          if (isMounted) setCompletedServicesCount(metrics.completed ?? 0)
        } else {
          const metrics = await getMyServicesMetrics()
          if (isMounted) setCompletedServicesCount(metrics.completed ?? 0)
        }
      } catch {
        if (isMounted) setCompletedServicesCount(0)
      }
    }
    void loadMetrics()
    return () => {
      isMounted = false
    }
  }, [params.id])

  useEffect(() => {
    if (params.id) return
    let isMounted = true
    const loadAddress = async () => {
      try {
        const address = await getAddress()
        if (isMounted && address) {
          setCity(address.city)
          setState(address.state)
        } else if (isMounted) {
          setCity(null)
          setState(null)
        }
      } catch {
        if (isMounted) {
          setCity(null)
          setState(null)
        }
      }
    }
    void loadAddress()
    return () => {
      isMounted = false
    }
  }, [params.id])

  const publicStats = {
    averageRating: user?.avg_rating != null ? Number(user.avg_rating) : 0,
    totalReviews: user?.rating_count != null ? Number(user.rating_count) : 0,
    completedServicesCount
  }

  const { name = '', email = '', phone = '', avatarUrl = null } = user ?? {}

  return (
    <Card className="border-none shadow-lg">
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <UserAvatar
            name={name}
            src={avatarUrl}
            useInitials
            className="w-32 h-32 border-4 border-white shadow-md mx-auto md:mx-0 shrink-0"
            fallbackClassName="bg-gray-100 text-4xl font-bold text-primary"
          />

          <div className="flex-1 w-full space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CompleteNameField isPublic={isPublic} name={name} />
              <LocationField isPublic={isPublic} city={city} state={state} />
              <PrivateFields isPublic={isPublic} email={email} phone={phone} />
            </div>

            <PublicStats
              isPublic={isPublic}
              averageRating={publicStats.averageRating}
              totalReviews={publicStats.totalReviews}
              completedServicesCount={publicStats.completedServicesCount}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
