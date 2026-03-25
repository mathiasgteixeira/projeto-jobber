'use client'

import { useIMask } from 'react-imask'
import type { MaskHook } from './masked-input/types'

export const useCpfMask: MaskHook = (initialValue, onAccept) => {
  return useIMask(
    { mask: '000.000.000-00', lazy: false, placeholderChar: '_' },
    { defaultValue: initialValue ?? '', onAccept }
  )
}

export const usePhoneMask: MaskHook = (initialValue, onAccept) => {
  return useIMask(
    {
      mask: '(00) 00000-0000',
      lazy: false,
      placeholderChar: '_'
    },
    { defaultValue: initialValue ?? '', onAccept }
  )
}

export const useBirthdateMask: MaskHook = (initialValue, onAccept) => {
  return useIMask(
    { mask: '00/00/0000', lazy: false, placeholderChar: '_' },
    { defaultValue: initialValue ?? '', onAccept }
  )
}

export const useCurrencyMask = (
  initialValue?: string,
  onAccept?: (value: string) => void
) => {
  return useIMask(
    {
      mask: Number,
      thousandsSeparator: '.',
      radix: ',',
      mapToRadix: ['.'],
      scale: 2,
      padFractionalZeros: true,
      normalizeZeros: true,
      min: 0
    },
    { defaultValue: initialValue ?? '', onAccept }
  )
}
