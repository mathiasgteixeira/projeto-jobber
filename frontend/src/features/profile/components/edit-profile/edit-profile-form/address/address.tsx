'use client'

import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { formatStreet } from '@/shared/lib'
import {
  getAddress,
  type UserAddress
} from '@/features/profile/api/address.client'
import { CurrentAddress } from './current-address'
import { EditAddressHeader } from './edit-address-header'
import { EditAddressModal } from './edit-address-modal'

export function EditAddress() {
  const [address, setAddress] = useState<UserAddress | null | undefined>(
    undefined
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  const fetchAddress = () => {
    getAddress()
      .then(setAddress)
      .catch(() => setAddress(null))
  }

  useEffect(() => {
    fetchAddress()
  }, [])

  const isLoading = address === undefined
  const hasAddress = address !== null

  return (
    <div className="space-y-4">
      <EditAddressHeader onEditClick={() => setIsModalOpen(true)} />
      {isLoading && (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      )}
      {!isLoading && hasAddress && (
        <CurrentAddress
          street={formatStreet(address)}
          city={address.city}
          state={address.state}
          zipCode={address.cep}
        />
      )}
      {!isLoading && !hasAddress && (
        <CurrentAddress street="" city="" state="" zipCode="" />
      )}

      <EditAddressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialAddress={address ?? null}
        onSuccess={fetchAddress}
      />
    </div>
  )
}
