import { EditableField } from '../editable-field'
import { useResumePreviewContext } from '../../../context'
import { CheckCircle2, Trash2, Plus } from 'lucide-react'
import type { ResumeExperience } from '../../../types/types'

const EMPTY_EXPERIENCE: ResumeExperience = {
  title: 'Cargo',
  company: 'Empresa',
  period: 'Período',
  description: 'Descreva suas responsabilidades e conquistas...',
  isJobberService: false
}

export function ResumePdfTemplateExperiences() {
  const { data, isEditMode, updateData } = useResumePreviewContext()

  const updateExperience = (index: number, field: string, value: string) => {
    updateData((prev) => {
      const newExps = [...prev.experiences]
      newExps[index] = { ...newExps[index], [field]: value }
      return { ...prev, experiences: newExps }
    })
  }

  const removeExperience = (index: number) => {
    updateData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index)
    }))
  }

  const addExperience = () => {
    updateData((prev) => ({
      ...prev,
      experiences: [...prev.experiences, { ...EMPTY_EXPERIENCE }]
    }))
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
        Experiência Profissional
      </h2>

      <div className="space-y-5">
        {data.experiences.map((exp, index) => (
          <div key={index} className="relative group">
            <div className="flex justify-between items-start mb-1">
              <div className="flex-1">
                <EditableField
                  value={exp.title}
                  onChange={(value) => updateExperience(index, 'title', value)}
                  isEditing={isEditMode}
                  className="font-bold text-gray-900 text-base"
                  multiline={false}
                />
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-0.5">
                  <EditableField
                    value={exp.company}
                    onChange={(value) =>
                      updateExperience(index, 'company', value)
                    }
                    isEditing={isEditMode && !exp.isJobberService}
                    className="font-medium text-sm text-gray-600"
                    multiline={false}
                  />
                  {exp.isJobberService && (
                    <span className="inline-flex items-center gap-1 text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Verificado
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <EditableField
                  value={exp.period}
                  onChange={(value) => updateExperience(index, 'period', value)}
                  isEditing={isEditMode}
                  className="text-sm text-gray-500 font-medium whitespace-nowrap"
                  multiline={false}
                />
                {isEditMode && (
                  <button
                    onClick={() => removeExperience(index)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-red-50"
                    title="Remover experiência"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                )}
              </div>
            </div>
            <EditableField
              value={exp.description}
              onChange={(value) =>
                updateExperience(index, 'description', value)
              }
              isEditing={isEditMode}
              className="text-sm text-gray-700 leading-relaxed mt-2"
              multiline={true}
            />
          </div>
        ))}

        {isEditMode && (
          <button
            onClick={addExperience}
            className="flex items-center gap-2 text-sm text-[#0d4a5f] hover:text-[#f7be16] transition-colors pt-2"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar experiência</span>
          </button>
        )}
      </div>
    </div>
  )
}
