'use client'

import { useFormContext, useWatch } from 'react-hook-form'

import { FormFields } from '../constants'
import { RemoteSection } from '../remote-section'
import { ModalServiceAddress } from '../address'

export function ModalServiceLocation() {
  const { control } = useFormContext()
  const isRemote = useWatch({
    control,
    name: FormFields.IsRemote,
    defaultValue: false
  })

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-bold text-gray-800">Localização</h3>
      <RemoteSection />
      {!isRemote && <ModalServiceAddress />}
    </div>
  )
}
