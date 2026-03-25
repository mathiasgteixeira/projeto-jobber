import { EditableField } from '../editable-field'
import { useResumePreviewContext } from '../../../context'
import { Mail, MapPin, Phone } from 'lucide-react'

export function ResumePdfTemplateHeader() {
  const { data, isEditMode, updateData } = useResumePreviewContext()
  const { name, title, email, phone, location } = data

  return (
    <div className="border-b-2 border-gray-900 pb-6">
      <EditableField
        value={name}
        onChange={(value) => updateData((prev) => ({ ...prev, name: value }))}
        isEditing={isEditMode}
        className="text-4xl font-bold text-gray-900 mb-1"
        multiline={false}
      />

      <EditableField
        value={title}
        onChange={(value) => updateData((prev) => ({ ...prev, title: value }))}
        isEditing={isEditMode}
        className="text-lg text-gray-600 mb-3"
        multiline={false}
      />

      <div className="flex flex-nowrap gap-x-6 text-sm text-gray-600">
        <div className="flex items-center gap-1.5">
          {(isEditMode || email) && <Mail className="w-4 h-4 shrink-0" />}
          <EditableField
            value={email}
            onChange={(value) =>
              updateData((prev) => ({ ...prev, email: value }))
            }
            isEditing={isEditMode}
            className="text-sm text-gray-600"
            multiline={false}
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(isEditMode || phone) && <Phone className="w-4 h-4 shrink-0" />}
          <EditableField
            value={phone}
            onChange={(value) =>
              updateData((prev) => ({ ...prev, phone: value }))
            }
            isEditing={isEditMode}
            className="text-sm text-gray-600"
            multiline={false}
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(isEditMode || location) && <MapPin className="w-4 h-4 shrink-0" />}
          <EditableField
            value={location}
            onChange={(value) =>
              updateData((prev) => ({ ...prev, location: value }))
            }
            isEditing={isEditMode}
            className="text-sm text-gray-600"
            multiline={false}
          />
        </div>
      </div>
    </div>
  )
}
