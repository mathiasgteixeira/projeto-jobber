'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { Label, Switch } from '@/shared/components/ui'
import { FormFields } from '../constants'

export function RemoteSection() {
  const { control } = useFormContext()

  return (
    <div className="flex flex-row items-center justify-between rounded-lg border p-4 mb-6">
      <div className="space-y-0.5">
        <Label htmlFor="remote-switch" className="text-base">
          Trabalho remoto
        </Label>
        <div className="text-sm text-muted-foreground">
          Marque se o serviço não será realizado em local físico.
        </div>
      </div>
      <Controller
        name={FormFields.IsRemote}
        control={control}
        render={({ field }) => (
          <Switch
            id="remote-switch"
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />
    </div>
  )
}
