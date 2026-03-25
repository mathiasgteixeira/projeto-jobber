export const getStringSchemaMessages = (options: {
  displayName: string;
  isFeminine: boolean;
  customPatternMsg?: string;
  onlyValues?: string[];
}) => {
  const messages: { [key: string]: string } = {
    'string.base': `${options.isFeminine ? 'A' : 'O'} ${options.displayName} deve conter apenas texto.`,
    'string.min': standardSchemaMessage.min(
      options.displayName,
      options.isFeminine
    ),
    'string.max': standardSchemaMessage.max(
      options.displayName,
      options.isFeminine
    ),
    'string.length': standardSchemaMessage.length(
      options.displayName,
      options.isFeminine
    ),
    'string.pattern.base':
      options.customPatternMsg ||
      standardSchemaMessage.invalid(options.displayName, options.isFeminine),
    'string.empty': standardSchemaMessage.empty(
      options.displayName,
      options.isFeminine
    ),
    'any.invalid': standardSchemaMessage.invalid(options.displayName),
    'any.required': standardSchemaMessage.required(
      options.displayName,
      options.isFeminine
    ),
  };

  if (options.onlyValues) {
    messages['any.only'] = standardSchemaMessage.only(
      options.displayName,
      options.isFeminine,
      options.onlyValues
    );
  }

  return messages;
};

const concordanciaNominal = (isFeminine: boolean) => ({
  article: isFeminine ? 'A' : 'O',
  required: isFeminine ? 'obrigatória' : 'obrigatório',
  informed: isFeminine ? 'informada' : 'informado',
  invalid: isFeminine ? 'inválida' : 'inválido',
  empty: isFeminine ? 'vazia' : 'vazio',
});

export const standardSchemaMessage = {
  required: (displayName: string, isFeminine = false) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} é ${concordancia.required}.`;
  },

  invalid: (displayName: string, isFeminine = false) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} ${concordancia.informed} é ${concordancia.invalid}.`;
  },

  only: (displayName: string, isFeminine = false, onlyValues: string[]) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} deve ser um dos seguintes valores: ${onlyValues.join(' ou ')}.`;
  },

  min: (displayName: string, isFeminine = false) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} deve possuir ao menos {#limit} caracteres.`;
  },

  max: (displayName: string, isFeminine = false) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} deve possuir no máximo {#limit} caracteres.`;
  },

  length: (displayName: string, isFeminine = false) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} deve conter exatamente {#limit} caracteres.`;
  },

  empty: (displayName: string, isFeminine = false) => {
    const concordancia = concordanciaNominal(isFeminine);
    return `${concordancia.article} ${displayName} não pode estar ${concordancia.empty}.`;
  },
};
