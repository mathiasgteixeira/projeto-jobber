import { EditableField } from '../editable-field'
import { useResumePreviewContext } from '../../../context'

export function ResumePdfTemplateSummary() {
  const { data, isEditMode, updateData } = useResumePreviewContext()

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
        Resumo Profissional
      </h2>

      <EditableField
        value={data.summary}
        onChange={(value) =>
          updateData((prev) => ({ ...prev, summary: value }))
        }
        isEditing={isEditMode}
        className="text-sm text-gray-700 leading-relaxed"
        multiline={true}
      />
    </div>
  )
}
