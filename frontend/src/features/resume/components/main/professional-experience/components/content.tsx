'use client'

import { CardContent } from '@/shared/components/ui/card'
import { PublicExperience } from './public-experience'
import { ExperienceFormBlock } from './experience-form-block'
import { ExperienceListItem } from './experience-list-item'
import { AddExperienceTrigger } from './add-experience-trigger'
import { ExperienceLoading } from './experience-loading'
import { useProfessionalExperiences } from '../hooks/use-professional-experiences'
import { getEmptyStateMessage } from '@/features/resume/constants'
import type { ProfessionalExperience } from '../types'

type ProfessionalExperienceContentProps = {
  professionalExperiences?: ProfessionalExperience[]
  isPublic: boolean
  onExperienceCountChange?: (count: number) => void
}

function PublicExperienceList({
  experiences,
  isPublic
}: {
  experiences: ProfessionalExperience[]
  isPublic: boolean
}) {
  if (experiences.length === 0)
    return (
      <CardContent className="pt-6 pb-4">
        <p className="text-sm text-muted-foreground text-center py-2">
          {getEmptyStateMessage('professionalExperience', isPublic)}
        </p>
      </CardContent>
    )

  return (
    <CardContent className="pt-6 space-y-6">
      {experiences.map((exp) => (
        <div key={exp.id} className="relative pl-4 border-l-2 border-gray-200">
          <PublicExperience {...exp} />
        </div>
      ))}
    </CardContent>
  )
}

export function ProfessionalExperienceContent(
  props: ProfessionalExperienceContentProps
) {
  const {
    professionalExperiences: propExperiences,
    isPublic,
    onExperienceCountChange
  } = props
  const {
    experiences,
    showContent,
    error,
    formData,
    setFormData,
    isFormVisible,
    editingId,
    submitting,
    openFormToAdd,
    openFormToEdit,
    closeForm,
    submit,
    remove
  } = useProfessionalExperiences({
    isPublic,
    propExperiences,
    onExperienceCountChange
  })

  if (isPublic)
    return (
      <PublicExperienceList experiences={experiences} isPublic={isPublic} />
    )

  const isEmptyState = experiences.length === 0 && !isFormVisible

  return (
    <CardContent className={isEmptyState ? 'pt-6 pb-4' : 'pt-6 pb-4 space-y-6'}>
      {!showContent && <ExperienceLoading />}

      {showContent && (
        <>
          {isFormVisible && (
            <ExperienceFormBlock
              formData={formData}
              onChange={setFormData}
              isEditing={Boolean(editingId)}
              submitting={submitting}
              error={error}
              onSubmit={submit}
              onCancel={closeForm}
            />
          )}

          {isEmptyState && (
            <div className="flex flex-col items-center gap-3 py-2">
              <p className="text-sm text-muted-foreground text-center">
                {getEmptyStateMessage('professionalExperience', isPublic)}
              </p>
              <AddExperienceTrigger onClick={openFormToAdd} />
            </div>
          )}

          {experiences.length > 0 && (
            <div className="space-y-6">
              {experiences.map((exp) => (
                <ExperienceListItem
                  key={exp.id}
                  experience={exp}
                  onEdit={openFormToEdit}
                  onDelete={remove}
                />
              ))}
              <AddExperienceTrigger onClick={openFormToAdd} />
            </div>
          )}
        </>
      )}
    </CardContent>
  )
}
