import { EditableField } from '../editable-field'
import { useResumePreviewContext } from '../../../context'
import { Trash2, Plus } from 'lucide-react'

export function ResumePdfTemplateSkills() {
  const { data, isEditMode, updateData } = useResumePreviewContext()

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
        Competências
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {data.skills.map((skill, index) => (
          <div key={index} className="flex items-center gap-2 text-sm group">
            <div className="w-1.5 h-1.5 bg-gray-900 rounded-full shrink-0" />
            <EditableField
              value={skill}
              onChange={(value) => {
                updateData((prev) => {
                  const newSkills = [...prev.skills]
                  newSkills[index] = value
                  return { ...prev, skills: newSkills }
                })
              }}
              isEditing={isEditMode}
              className="text-sm text-gray-700 flex-1"
              multiline={false}
            />
            {isEditMode && (
              <button
                onClick={() => {
                  updateData((prev) => ({
                    ...prev,
                    skills: prev.skills.filter((_, i) => i !== index)
                  }))
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-3 h-3 text-red-500" />
              </button>
            )}
          </div>
        ))}
        {isEditMode && (
          <button
            onClick={() => {
              updateData((prev) => ({
                ...prev,
                skills: [...prev.skills, 'Nova competência']
              }))
            }}
            className="flex items-center gap-2 text-sm text-[#0d4a5f] hover:text-[#f7be16] transition-colors"
          >
            <Plus className="w-3 h-3" />
            <span>Adicionar competência</span>
          </button>
        )}
      </div>
    </div>
  )
}
