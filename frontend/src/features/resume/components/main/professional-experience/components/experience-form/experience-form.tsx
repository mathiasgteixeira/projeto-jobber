'use client'

import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { Checkbox, RequiredMark } from '@/shared/components/ui'
import { toDateInputValue } from '@/shared/lib/format'
import type { ExperienceFormData } from '../../types'

type ExperienceFormProps = {
  data: ExperienceFormData
  onChange: (data: ExperienceFormData) => void
}

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const update = (partial: Partial<ExperienceFormData>) => {
    onChange({ ...data, ...partial })
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-xs text-gray-500">
            Empresa <RequiredMark />
          </Label>
          <Input
            value={data.company}
            placeholder="Nome da empresa"
            onChange={(e) => update({ company: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs text-gray-500">Local</Label>
          <Input
            value={data.location}
            placeholder="Cidade, Estado ou Remoto"
            onChange={(e) => update({ location: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-gray-500">
          Cargo / Função <RequiredMark />
        </Label>
        <Input
          value={data.title}
          placeholder="Ex: Vendedor"
          onChange={(e) => update({ title: e.target.value })}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-xs text-gray-500">
            Data de início <RequiredMark />
          </Label>
          <Input
            type="date"
            value={toDateInputValue(data.startDate)}
            onChange={(e) => update({ startDate: e.target.value || '' })}
          />
        </div>
        {!data.isCurrent && (
          <div className="space-y-2">
            <Label className="text-xs text-gray-500">
              Data de término <RequiredMark />
            </Label>
            <Input
              type="date"
              value={toDateInputValue(data.endDate)}
              onChange={(e) => update({ endDate: e.target.value || '' })}
            />
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="experience-form-current"
          checked={data.isCurrent}
          onCheckedChange={(checked) =>
            update({ isCurrent: checked === true, endDate: '' })
          }
        />
        <Label
          htmlFor="experience-form-current"
          className="text-sm font-normal text-gray-700 cursor-pointer"
        >
          Estou atualmente trabalhando nesta empresa
        </Label>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-gray-500">
          Descrição das atividades
        </Label>
        <Input
          value={data.description}
          placeholder="Descreva suas principais responsabilidades"
          onChange={(e) => update({ description: e.target.value })}
        />
      </div>
    </div>
  )
}
