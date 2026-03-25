'use client'

import { Trash2, Pencil } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { PublicExperience } from '../public-experience'
import type { ProfessionalExperience } from '../../types'

type ExperienceListItemProps = {
  experience: ProfessionalExperience
  onEdit: (exp: ProfessionalExperience) => void
  onDelete: (id: string) => void
}

export function ExperienceListItem({
  experience,
  onEdit,
  onDelete
}: ExperienceListItemProps) {
  return (
    <div className="relative pl-4 pr-20 border-l-2 border-gray-200 hover:border-primary/50 transition-colors group">
      <PublicExperience {...experience} />
      <div className="absolute top-0 right-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-gray-400 hover:text-primary"
          onClick={() => onEdit(experience)}
          aria-label="Editar experiência"
        >
          <Pencil className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-gray-400 hover:text-red-500"
          onClick={() => onDelete(experience.id)}
          aria-label="Excluir experiência"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
