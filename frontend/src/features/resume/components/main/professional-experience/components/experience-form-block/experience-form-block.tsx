'use client'

import { Loader2 } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { ExperienceForm } from '../experience-form'
import { ExperienceErrorMessage } from '../experience-error-message'
import { FORM_LABELS } from '../../constants'
import type { ExperienceFormData } from '../../types'

type ExperienceFormBlockProps = {
  formData: ExperienceFormData
  onChange: (data: ExperienceFormData) => void
  isEditing: boolean
  submitting: boolean
  error?: string | null
  onSubmit: () => void
  onCancel: () => void
}

export function ExperienceFormBlock({
  formData,
  onChange,
  isEditing,
  submitting,
  error,
  onSubmit,
  onCancel
}: ExperienceFormBlockProps) {
  const renderSubmitButton = () => {
    if (submitting) return <Loader2 className="h-4 w-4 animate-spin" />
    if (isEditing) return FORM_LABELS.SUBMIT_UPDATE
    return FORM_LABELS.SUBMIT_ADD
  }

  return (
    <div className="rounded-lg border border-dashed border-gray-300 p-4 space-y-4 bg-gray-50/50">
      <h4 className="text-sm font-medium text-gray-700">
        {isEditing ? FORM_LABELS.EDIT : FORM_LABELS.NEW}
      </h4>
      {error && <ExperienceErrorMessage message={error} />}
      <ExperienceForm data={formData} onChange={onChange} />
      <div className="flex gap-2">
        <Button size="sm" onClick={onSubmit} disabled={submitting}>
          {renderSubmitButton()}
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={onCancel}
          disabled={submitting}
        >
          {FORM_LABELS.CANCEL}
        </Button>
      </div>
    </div>
  )
}
