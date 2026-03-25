import { VALIDATION_MESSAGES } from './constants'

const v = VALIDATION_MESSAGES

export const validation = {
  cep: {
    required: { value: true, message: v.cep.required },
    validate: (val: string) =>
      String(val).replace(/\D/g, '').length === 8 || v.cep.length
  },
  publicPlace: {
    required: { value: true, message: v.publicPlace.required },
    minLength: { value: 3, message: v.publicPlace.minLength }
  },
  number: {
    required: { value: true, message: v.number.required },
    validate: (val: string) => {
      if (!val || String(val).trim() === '') return v.number.required
      const n = Number(val)
      if (Number.isNaN(n) || n < 1) return v.number.invalid
      return true
    }
  },
  district: {
    required: { value: true, message: v.district.required },
    minLength: { value: 2, message: v.district.minLength }
  },
  city: {
    required: { value: true, message: v.city.required },
    minLength: { value: 2, message: v.city.minLength }
  },
  state: {
    required: { value: true, message: v.state.required },
    validate: (val: string) =>
      (!!val && String(val).trim() !== '') || v.state.required
  }
}
