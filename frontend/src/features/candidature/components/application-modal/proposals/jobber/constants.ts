export const PROPOSED_DEADLINE_VALIDATION = {
  timeRequiredWhenDate: 'Informe o horário quando a data for preenchida.',
  deadlineRequired:
    'O serviço possui prazo definido. Por favor, informe a data e o horário.',
  afterServiceDeadline:
    'A data e horário não podem ser posteriores ao prazo do serviço.'
} as const satisfies Record<string, string>
