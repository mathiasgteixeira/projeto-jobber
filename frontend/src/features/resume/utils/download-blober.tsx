export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)

  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  anchor.click()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function getResumeFileName(name?: string | null) {
  const normalizedName = name?.toLowerCase().replace(/\s+/g, '-') ?? 'curriculo'
  return `${normalizedName}.pdf`
}
