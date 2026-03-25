/**
 * Formata um CPF (apenas dígitos) para exibição: XXX.XXX.XXX-XX
 * Ex: "93437370241" → "934.373.702-41"
 */
export const formatCpf = (value: string): string => {
  const digits = value.replace(/\D/g, '')
  if (digits.length !== 11) return value
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}
