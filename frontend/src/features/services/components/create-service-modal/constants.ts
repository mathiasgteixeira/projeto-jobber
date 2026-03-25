export enum FormFields {
  Title = 'title',
  Description = 'description',
  TypeServiceId = 'typeServiceId',
  StartDate = 'startDate',
  StartTime = 'startTime',
  EndDate = 'endDate',
  EndTime = 'endTime',
  Price = 'price',
  Cep = 'cep',
  PublicPlace = 'publicPlace',
  Number = 'number',
  Complement = 'complement',
  District = 'district',
  City = 'city',
  State = 'state',
  IsRemote = 'isRemote'
}

export const DEFAULT_FORM_VALUES = {
  [FormFields.Title]: '',
  [FormFields.Description]: '',
  [FormFields.TypeServiceId]: '',
  [FormFields.StartDate]: '',
  [FormFields.StartTime]: '',
  [FormFields.EndDate]: '',
  [FormFields.EndTime]: '',
  [FormFields.Price]: '',
  [FormFields.Cep]: '',
  [FormFields.PublicPlace]: '',
  [FormFields.Number]: '',
  [FormFields.Complement]: '',
  [FormFields.District]: '',
  [FormFields.City]: '',
  [FormFields.State]: '',
  [FormFields.IsRemote]: false
} as const

export const FORM_FIELD_NAMES = [
  FormFields.Title,
  FormFields.Description,
  FormFields.TypeServiceId,
  FormFields.StartDate,
  FormFields.StartTime,
  FormFields.EndDate,
  FormFields.EndTime,
  FormFields.Price,
  FormFields.Cep,
  FormFields.PublicPlace,
  FormFields.Number,
  FormFields.Complement,
  FormFields.District,
  FormFields.City,
  FormFields.State
] as const

export type FormFieldName = (typeof FORM_FIELD_NAMES)[number]

export const VALIDATION_MESSAGES = {
  title: {
    required: 'Título é obrigatório',
    minLength: 'Título deve ter no mínimo 3 caracteres'
  },
  address: {
    cepRequired: 'CEP é obrigatório',
    cepMaxLength: 'CEP deve ter 8 dígitos',
    publicPlaceRequired: 'Rua/Avenida é obrigatória',
    numberRequired: 'Número é obrigatório',
    districtRequired: 'Bairro é obrigatório',
    cityRequired: 'Cidade é obrigatória',
    stateRequired: 'Estado é obrigatório'
  },
  toast: {
    addressRequired: 'Preencha todos os campos obrigatórios do endereço.',
    publishError: 'Erro ao publicar serviço',
    updateError: 'Erro ao atualizar serviço.',
    publishSuccess: 'Serviço publicado com sucesso!',
    updateSuccess: 'Serviço atualizado com sucesso!',
    fieldErrors: 'Verifique os campos destacados e corrija os erros.',
    categoriesError: 'Erro ao carregar categorias.',
    aiPromptRequired: 'Por favor, diga à IA o que você precisa.',
    aiPromptTooShort: 'O prompt deve ter ao menos 30 caracteres.',
    aiSuccess: 'Descrição gerada com sucesso!',
    aiError: 'Erro ao gerar descrição.'
  }
} as const

export const STYLES = {
  label: 'text-[14px] font-bold text-gray-800 mb-1 block',
  labelSm: 'text-[12px] font-bold text-gray-700',
  help: 'text-gray-400 text-[12px] mt-1',
  inputBase:
    'bg-[#F3F4F6] h-11 rounded-lg text-gray-700 focus:bg-white focus:ring-1 transition-all w-full px-3 text-sm outline-none border',
  inputError: 'border-red-500 focus:ring-red-500',
  inputNormal: 'border-transparent focus:ring-amber-400',
  error: 'text-red-500 text-xs mt-1'
} as const

export const LABELS = {
  title: {
    create: 'Criar novo serviço',
    edit: 'Editar serviço'
  },
  button: {
    create: 'Publicar serviço',
    edit: 'Salvar alterações'
  }
} as const

export const AI_MAX_TOKENS = 900

export const DESCRIPTION_MIN_LENGTH = 30

export { BRAZILIAN_STATES } from '@/shared/lib'
