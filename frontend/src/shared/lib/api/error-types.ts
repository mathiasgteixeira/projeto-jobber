export type ApiErrorDetail = { field: string; message?: string }

export type ApiErrorBody = {
  message?: string
  data?: ApiErrorDetail[]
}
