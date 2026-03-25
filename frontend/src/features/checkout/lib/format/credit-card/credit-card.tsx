export const formatCardNumber = (value: string): string => {
  // Primeiro garantimos que estamos trabalhando só com números.
  // Isso evita problemas caso o usuário cole algo com espaços, traços, etc.
  // \D = qualquer coisa que NÃO seja dígito (0-9)
  // /g = aplica para todas as ocorrências
  // Depois limitamos a 16 dígitos porque a maioria dos cartões tem esse tamanho.
  const digits = value.replace(/\D/g, '').slice(0, 16)

  // Agora formatamos visualmente para melhorar a leitura.
  // Cartões são tradicionalmente exibidos em blocos de 4 dígitos.
  //
  // (\d{4}) → captura grupos de exatamente 4 números
  // (?=\d) → lookahead positivo ((?=alguma_coisa): só faz match depois que ocorrer alguma_coisa, e nao inclui isso no resultado):
  //   só adiciona espaço se ainda houver número depois
  //   (isso evita espaço extra no final)
  //
  // '$1 ' → reaproveita o grupo capturado e adiciona um espaço depois
  // trim() → segurança extra para remover qualquer espaço sobrando
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim()
}

export const formatExpiry = (value: string): string => {
  // Mesma estratégia: limpamos tudo que não for número
  // e limitamos a 4 dígitos porque estamos esperando MMYY.
  const digits = value.replace(/\D/g, '').slice(0, 4)

  // Enquanto o usuário ainda está digitando o mês (1 ou 2 dígitos),
  // não forçamos a barra. Isso deixa a digitação mais natural.
  if (digits.length <= 2) return digits

  // Quando já temos mais de 2 dígitos,
  // separamos automaticamente em MM/YY.
  // Isso melhora UX sem exigir que o usuário digite a "/".
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

export const formatCvc = (value: string): string => {
  // CVC só pode ter números.
  // Limitamos a 4 porque:
  // - A maioria dos cartões usa 3
  // - Amex usa 4
  // Isso cobre os principais casos sem validação excessiva aqui.
  return value.replace(/\D/g, '').slice(0, 4)
}
