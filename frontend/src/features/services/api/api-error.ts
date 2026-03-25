export type ApiValidationDetail = {
  field: string
  message: string
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly details?: ApiValidationDetail[]
  ) {
    super(message)
    this.name = 'ApiError'
  }
}
