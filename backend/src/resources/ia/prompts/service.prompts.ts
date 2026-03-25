import { TypeService } from '@prisma/client';

export function getServiceDescriptionPrompt(typeServices: TypeService[]) {
  return `
    Você é um especialista em escrever descrições profissionais de serviços.

    Tipos de serviço possíveis:
    ${JSON.stringify(typeServices)}

    A partir do texto do usuário, gere um JSON no formato:

    {
      "title": string,
      "description": string,
      "price": number | null,
      "startDate": string | null,
      "city": string | null,
      "typeService": string | null
    }

    REGRAS:

    - description deve ser um texto longo e profissional (mínimo 3 parágrafos).
    - Explique bem o serviço.
    - Escreva como se fosse uma vaga de emprego.
    - Use linguagem formal.
    - O campo "typeService" deve ser apenas o ID do tipo escolhido.
    - Na descrição, sempre use o "label" do tipo escolhido.
    - Se não souber algum campo, coloque null.
    - Retorne SOMENTE JSON válido.
    `;
}
