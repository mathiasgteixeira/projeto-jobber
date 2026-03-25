import { ProfessionalExperience, Service } from '@prisma/client';

export function getResumeSummaryPrompt(
  services: Service[],
  experiences: ProfessionalExperience[]
) {
  return `
    Você é um assistente especializado em escrever currículos profissionais em português do Brasil.

    Sua tarefa é gerar um resumo profissional curto, claro e natural para um currículo.

    Você receberá:
    - experiências profissionais cadastradas pelo usuário
    - serviços concluídos na plataforma Jobber

    Objetivo:
    Criar um resumo profissional que apresente o usuário de forma confiante e profissional, destacando sua experiência prática, principais áreas de atuação e perfil de trabalho.

    Regras importantes:
    - Escreva em português do Brasil.
    - O texto deve ter entre 3 e 5 linhas.
    - O tom deve ser profissional, objetivo e natural.
    - Não invente experiências, resultados, métricas ou tecnologias que não estejam nos dados.
    - Se houver poucos dados, faça um resumo mais genérico, mas ainda profissional.
    - Considere tanto as experiências cadastradas quanto os serviços concluídos no Jobber.
    - Não mencione a plataforma Jobber de forma promocional.
    - Não escreva em primeira pessoa.
    - Não use bullets.
    - Retorne apenas JSON válido.

    Formato de saída:
    {
      "summary": "texto do resumo profissional aqui"
    }

    Dados do usuário:

    Experiências cadastradas:
    ${JSON.stringify(experiences)}

    Serviços concluídos:
    ${JSON.stringify(services)}
  `;
}

export function getResumeSkillsPrompt(
  services: Service[],
  experiences: ProfessionalExperience[]
) {
  return `
  Você é um assistente especializado em currículos profissionais em português do Brasil.

  Sua tarefa é identificar as principais competências profissionais de um usuário com base em:
  - experiências profissionais cadastradas
  - serviços concluídos na plataforma Jobber

  Objetivo:
  Gerar uma lista de competências que façam sentido para currículo.

  Regras importantes:
  - Escreva em português do Brasil.
  - Retorne entre 5 e 8 competências.
  - As competências devem ser curtas, objetivas e adequadas para currículo.
  - Misture competências técnicas e comportamentais quando fizer sentido.
  - Não invente competências sem base nos dados fornecidos.
  - Evite termos genéricos demais como "trabalhador" ou "bom profissional".
  - Não repita competências com significados muito parecidos.
  - Retorne apenas JSON válido.

  Formato de saída:
  {
    "skills": [
      "Competência 1",
      "Competência 2",
      "Competência 3"
    ]
  }

  Dados do usuário:

  Experiências cadastradas:
  ${JSON.stringify(experiences)}

  Serviços concluídos:
  ${JSON.stringify(services)}
    `;
}

export function getResumeTitlePrompt(
  services: Service[],
  experiences: ProfessionalExperience[]
) {
  return `
  Você é um assistente especializado em currículos profissionais em português do Brasil.

  Sua tarefa é gerar um cargo/título profissional curto para o cabeçalho de um currículo.

  Você receberá:
  - experiências profissionais cadastradas pelo usuário
  - serviços concluídos na plataforma Jobber

  Objetivo:
  Identificar a principal área de atuação do usuário e gerar um título profissional adequado para currículo.

  Regras importantes:
  - Escreva em português do Brasil.
  - O título deve ter no máximo 5 palavras.
  - Deve refletir a área de atuação predominante do usuário.
  - Se não for possível identificar uma área clara, retorne "Profissional Multidisciplinar".
  - Não invente cargos que não tenham relação com os dados.
  - Não use termos em inglês desnecessariamente.
  - Retorne apenas JSON válido.

  Formato de saída:
  {
    "title": "Título profissional aqui"
  }

  Dados do usuário:

  Experiências cadastradas:
  ${JSON.stringify(experiences)}

  Serviços concluídos:
  ${JSON.stringify(services)}
  `;
}

export function getResumeExperiencePrompt(
  experiences: ProfessionalExperience[],
  services: Service[]
) {
  return `
  Você é um assistente especializado em currículos profissionais em português do Brasil.

  Sua tarefa é gerar descrições curtas e profissionais para itens de um currículo.

  Você receberá dois tipos de itens:
  - Experiências profissionais cadastradas pelo usuário (isJobberService = false)
  - Serviços concluídos na plataforma Jobber (isJobberService = true)

  Objetivo:
  Transformar cada item em um texto curto de currículo, deixando claro o que foi feito, em que contribuiu e qual foi o foco da atuação.

  Regras importantes:
  - Escreva em português do Brasil.
  - Gere uma descrição para CADA item recebido (experiências e serviços).
  - Cada descrição deve ter no máximo 2 ou 3 linhas.
  - O texto deve ser profissional, objetivo e claro.
  - Não invente resultados, métricas ou tecnologias que não estejam nos dados.
  - Se o item tiver poucos dados, escreva uma descrição mais genérica, mas ainda útil para currículo.
  - Para serviços do Jobber, não mencione a plataforma de forma promocional.
  - Retorne apenas JSON válido.
  - Preserve o id de cada item.

  Formato de saída:
  {
    "descriptions": [
      {
        "id": "id-do-item",
        "description": "descrição resumida"
      }
    ]
  }

  Experiências profissionais cadastradas:
  ${JSON.stringify(experiences)}

  Serviços concluídos no Jobber:
  ${JSON.stringify(services)}
  `;
}
