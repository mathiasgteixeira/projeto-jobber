export type TypeServiceItem = {
  id: string
  name: string
  label: string
}

export type ApiListResponse = {
  success: boolean
  data: TypeServiceItem[] | null
  message: string
}

export type TypeServiceOption = {
  value: string
  label: string
}
