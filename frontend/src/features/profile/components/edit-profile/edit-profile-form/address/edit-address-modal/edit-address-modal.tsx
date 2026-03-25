'use client'

import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/shared/components/ui/dialog'
import { FormFieldRow } from '@/shared/components/forms'
import {
  createAddress,
  updateAddress,
  type UserAddress
} from '@/features/profile/api/address.client'
import { BR_STATES } from '@/shared/lib'
import { validation } from './validation'
import { addressToFormValues, buildAddressPayload } from './utils'
import { ADDRESS_FIELDS, BUTTONS, DEFAULT_COUNTRY, MESSAGES } from './constants'

export type EditAddressFormValues = {
  cep: string
  publicPlace: string
  number: string
  complement: string
  district: string
  city: string
  state: string
}

const defaultValues: EditAddressFormValues = {
  cep: '',
  publicPlace: '',
  number: '',
  complement: '',
  district: '',
  city: '',
  state: ''
}

type EditAddressModalProps = {
  isOpen: boolean
  onClose: () => void
  initialAddress: UserAddress | null
  onSuccess: () => void
}

export function EditAddressModal(props: EditAddressModalProps) {
  const { isOpen, onClose, initialAddress, onSuccess } = props

  const methods = useForm<EditAddressFormValues>({
    defaultValues,
    mode: 'onSubmit'
  })

  const {
    formState: { errors }
  } = methods

  useEffect(() => {
    if (!isOpen) return
    methods.reset(
      initialAddress ? addressToFormValues(initialAddress) : defaultValues
    )
  }, [isOpen, initialAddress, methods])

  const onSubmit = async (data: EditAddressFormValues) => {
    try {
      const payload = buildAddressPayload(data)
      const isUpdate = !!initialAddress

      if (isUpdate) {
        await updateAddress(payload)
        toast.success(MESSAGES.SUCCESS_UPDATE)
      } else {
        await createAddress(payload)
        toast.success(MESSAGES.SUCCESS_CREATE)
      }

      onSuccess()
      onClose()
    } catch (err) {
      const message = err instanceof Error ? err.message : MESSAGES.ERROR_SAVE
      toast.error(message)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {initialAddress ? MESSAGES.TITLE_EDIT : MESSAGES.TITLE_CREATE}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            methods.handleSubmit(onSubmit, () => {
              toast.error(MESSAGES.FILL_REQUIRED)
            })(e)
          }}
          className="grid gap-4 py-4"
          noValidate
        >
          <FormFieldRow
            label={ADDRESS_FIELDS.cep.label}
            htmlFor={ADDRESS_FIELDS.cep.id}
            required
            error={errors.cep?.message}
          >
            <Input
              id={ADDRESS_FIELDS.cep.id}
              placeholder={ADDRESS_FIELDS.cep.placeholder}
              maxLength={8}
              aria-invalid={!!errors.cep}
              required
              {...methods.register('cep', validation.cep)}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.publicPlace.label}
            htmlFor={ADDRESS_FIELDS.publicPlace.id}
            required
            error={errors.publicPlace?.message}
          >
            <Input
              id={ADDRESS_FIELDS.publicPlace.id}
              placeholder={ADDRESS_FIELDS.publicPlace.placeholder}
              aria-invalid={!!errors.publicPlace}
              required
              {...methods.register('publicPlace', validation.publicPlace)}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.number.label}
            htmlFor={ADDRESS_FIELDS.number.id}
            required
            error={errors.number?.message}
          >
            <Input
              id={ADDRESS_FIELDS.number.id}
              type="text"
              inputMode="numeric"
              placeholder={ADDRESS_FIELDS.number.placeholder}
              aria-invalid={!!errors.number}
              required
              {...methods.register('number', validation.number)}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.complement.label}
            htmlFor={ADDRESS_FIELDS.complement.id}
            error={errors.complement?.message}
          >
            <Input
              id={ADDRESS_FIELDS.complement.id}
              placeholder={ADDRESS_FIELDS.complement.placeholder}
              {...methods.register('complement')}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.district.label}
            htmlFor={ADDRESS_FIELDS.district.id}
            required
            error={errors.district?.message}
          >
            <Input
              id={ADDRESS_FIELDS.district.id}
              placeholder={ADDRESS_FIELDS.district.placeholder}
              aria-invalid={!!errors.district}
              required
              {...methods.register('district', validation.district)}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.city.label}
            htmlFor={ADDRESS_FIELDS.city.id}
            required
            error={errors.city?.message}
          >
            <Input
              id={ADDRESS_FIELDS.city.id}
              placeholder={ADDRESS_FIELDS.city.placeholder}
              aria-invalid={!!errors.city}
              required
              {...methods.register('city', validation.city)}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.state.label}
            htmlFor={ADDRESS_FIELDS.state.id}
            required
            error={errors.state?.message}
          >
            <Controller
              name="state"
              control={methods.control}
              rules={validation.state}
              render={({ field }) => (
                <Select
                  value={field.value ? String(field.value) : undefined}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id={ADDRESS_FIELDS.state.id}
                    aria-invalid={!!errors.state}
                  >
                    <SelectValue
                      placeholder={ADDRESS_FIELDS.state.placeholder}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {BR_STATES.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label} ({value})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FormFieldRow>

          <FormFieldRow
            label={ADDRESS_FIELDS.country.label}
            htmlFor={ADDRESS_FIELDS.country.id}
          >
            <Input
              id={ADDRESS_FIELDS.country.id}
              value={DEFAULT_COUNTRY}
              disabled
              className="bg-muted cursor-not-allowed"
              readOnly
            />
          </FormFieldRow>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {BUTTONS.CANCEL}
            </Button>
            <Button
              type="button"
              disabled={methods.formState.isSubmitting}
              className="bg-[#0d4a5f] hover:bg-[#0d4a5f]/90"
              onClick={methods.handleSubmit(onSubmit, () => {
                toast.error(MESSAGES.FILL_REQUIRED)
              })}
            >
              {methods.formState.isSubmitting ? BUTTONS.SAVING : BUTTONS.SAVE}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
