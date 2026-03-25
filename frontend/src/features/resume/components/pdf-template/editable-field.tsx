type EditableFieldProps = {
  value: string
  onChange: (value: string) => void
  isEditing: boolean
  className?: string
  multiline?: boolean
}

export function EditableField({
  value,
  onChange,
  isEditing,
  className = '',
  multiline = false
}: EditableFieldProps) {
  if (!isEditing) return <div className={className}>{value}</div>

  if (multiline)
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${className} w-full bg-transparent border-2 border-dashed border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#f7be16] focus:bg-yellow-50/30 transition-all resize-none`}
        rows={3}
        style={{ minHeight: '4rem' }}
      />
    )

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${className} w-full bg-transparent border-2 border-dashed border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#f7be16] focus:bg-yellow-50/30 transition-all`}
    />
  )
}
