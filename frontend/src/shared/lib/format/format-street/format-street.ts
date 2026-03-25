/**
 * Dados mínimos para formatar uma linha de endereço (logradouro + número + complemento).
 */
export type StreetAddressInput = {
  publicPlace: string
  number: number
  complement?: string | null
}

/**
 * Formata endereço para exibição em uma linha: "Logradouro, Número, Complemento".
 * Ex: "Rua das Flores, 123, Apto 45"
 */
export function formatStreet(address: StreetAddressInput): string {
  const parts = [address.publicPlace, address.number]
  if (address.complement?.trim()) parts.push(address.complement.trim())
  return parts.join(', ')
}
