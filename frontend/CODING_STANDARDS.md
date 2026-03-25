# Coding Standards

Padrões de código deste repositório. Siga-os ao escrever ou revisar código.

---

## Arquitetura (feature-first)

- **Código de negócio em `features/`.** Cada domínio (auth, profile, services, etc.) tem sua pasta com `api/`, `components/`, `context/`, `types/`, `lib/` e `index.ts` como API pública.
- **Código reutilizável em `shared/`.** UI, layout, helpers e libs genéricas. Nada em `shared` pode importar de `features`.
- **`app/` só monta páginas.** Layouts, pages e composição de componentes. Evite lógica de negócio pesada e chamadas diretas de API nas páginas.
- **Barrel por feature.** O `index.ts` de cada feature é a porta de entrada pública. Dentro da própria feature, prefira imports relativos aos módulos em vez de importar do barrel.
- **Guards em `guards/`.** Proteção de rotas (require-auth, require-guest, redirect-if-auth) fica isolada.

---

## TypeScript

- **Use `import type` para imports só de tipo.** Reduz bundle e deixa explícito o que é tipo. Ex.: `import type { UserType } from '@/features/auth/types'` ou `import { type Service } from '@/features/services'`.
- **Evite `any`.** Prefira `unknown` com type guards ou tipos específicos.
- **Constantes tipadas com `as const`.** Para objetos imutáveis e literais: `} as const`. Quando quiser garantir o formato, use `satisfies`: `} as const satisfies Record<string, AddressField>`.
- **Tipo das chaves de constantes.** Exporte `type XKey = keyof typeof X` quando fizer sentido (ex.: mensagens de erro, campos de formulário).
- **Enums para métodos HTTP.** Use o enum `Methods` de `@/shared/lib/api` em vez de strings (`'GET'`, `'POST'`, etc.) nas chamadas `fetch`.
- **Constantes fora de funções.** Valores estáticos declarados dentro de função são recriados a cada chamada; declare no módulo.
- **Um export por arquivo em utilitários.** Funções/helpers em arquivos dedicados; use `index.ts` para re-exports.
- **Nomenclatura de arquivos:** kebab-case (ex.: `edit-address-modal.tsx`, `auth.constants.ts`).

---

## API (REST / fetch)

- **Configuração centralizada.** Use `BASE_URL`, `HEADERS`, `CREDENTIALS` e `Methods` de `@/shared/lib/api` em todos os clients.
- **Mensagens de erro em constantes.** Cada módulo de API (auth, profile, services) deve ter um objeto de mensagens (ex.: `API_ERROR_MESSAGES`, `ADDRESS_ERROR_MESSAGES`) e usá-lo no `throw new Error(message ?? CONSTANT.FALLBACK)`. Evite strings de erro soltas.
- **Tipagem do payload e da resposta.** Defina interfaces/types para request/response; use `import type` onde for só tipo.
- **Tratamento de erro consistente.** Em caso de `!response.ok`, leia `json?.message` quando existir e use a constante do módulo como fallback.

---

## Formulários e UI de formulário

- **React Hook Form para formulários.** Use `useForm`, `Controller` quando precisar (ex.: Select), `register` e validação por `rules`/resolver.
- **Constantes para labels, placeholders e mensagens.** Evite strings chumbadas no JSX. Prefira um mapa por campo (ex.: `ADDRESS_FIELDS` com `label`, `id`, `placeholder`) para manter label e `htmlFor`/`id` alinhados e facilitar i18n no futuro.
- **Validação em arquivo dedicado.** Regras de validação (required, minLength, etc.) em `validation.ts` ou similar, exportadas e usadas no `register`/`Controller`.
- **Helpers de payload.** Funções puras para transformar dados do formulário em payload da API (ex.: `buildAddressPayload`, `addressToFormValues`) em `utils.ts` ou equivalente.

---

## Componentes e estilos

- **Componentes de UI em `shared/components/ui`.** Button, Input, Dialog, Select, etc. são a base; não customize demais em cada uso.
- **Radix via componentes do projeto.** Use os wrappers em `@/shared` (Dialog, Select, etc.), não importe `@radix-ui/*` diretamente em features.
- **Ícones.** Prefira `lucide-react`; mantenha uso consistente no projeto.
- **Estilos.** Tailwind + `cn()` (ou equivalente) para combinar classes. Use `class-variance-authority` (cva) para variantes de componente quando fizer sentido; importe tipos com `import { cva, type VariantProps } from 'class-variance-authority'`.
- **Callbacks com prefixo `on`.** APIs de componente: `onSubmit`, `onClose`, `onSuccess`, etc.

---

## Feedback ao usuário

- **Toasts em português.** Use `toast.success()` e `toast.error()` (sonner) com mensagens em português, preferencialmente vindas de constantes (MESSAGES, API_ERROR_MESSAGES, etc.).
- **Erros de API.** Sempre tratar falhas de mutação/async e exibir mensagem amigável; não deixar erro “quebrar” a tela sem feedback.

---

## React e estado

- **Context para estado de feature.** Quando o estado for específico de um domínio (ex.: auth), use Context + Provider na própria feature; consuma via hook (ex.: `useAuthContext()`).
- **Estado local primeiro.** Só leve para contexto ou estado global quando houver necessidade real de compartilhamento.
- **useCallback / useMemo.** Use quando a função ou valor computado for passada a filhos ou usada em deps e puder ser estável para evitar re-renders desnecessários.
- **useRef em função.** Em componentes funcionais use `useRef`, não `createRef` (que criaria nova ref a cada render).
- **Limpeza em useEffect.** Sempre que registrar listeners, timers ou subscriptions, faça cleanup (removeEventListener, clearTimeout, etc.) no return do effect.

---

## Testes

- **Jest + React Testing Library.** Testes unitários com `@testing-library/react` e `@testing-library/jest-dom`.
- **Queries semânticas primeiro.** Prefira `getByRole`, `getByLabelText`, `getByText`; use `data-testid` (ex.: `DATA_TESTID` do projeto) quando não houver papel/label adequado.
- **Constante para test IDs.** Test IDs usados em testes devem vir de constante (ex.: `DATA_TESTID.LOGIN_BUTTON`) para evitar strings mágicas.
- **Render e assertions.** Use o retorno de `render()` para queries escopadas ao componente quando fizer sentido; `screen` para queries globais.
- **Mocks.** Prefira mockar valores/retornos, não detalhes internos de libs; restaure mocks em `afterEach` para não afetar outros testes.
- **Snapshots com cuidado.** Podem ser úteis para UI estável; evite commitar snapshots que mudem a cada pequeno ajuste de texto ou classe.

---

## Organização e convenções

- **Código em inglês, textos de UI em português.** Nomes de variáveis, funções, tipos e comentários em inglês; labels, mensagens e toasts em português.
- **Named exports.** Prefira export nomeado; `export default` apenas onde for exigido (ex.: páginas Next.js em `app/`).
- **Nomes descritivos.** `get*` para funções que retornam algo, `on*` para callbacks, `is*`/`has*` para booleanos.
- **Separação de responsabilidades.** Constantes em arquivos `*.constants.ts`; tipos em `types/` ou junto do módulo; não misturar constantes de mensagem com tipos de API em arquivos que só exportam tipos.
- **Comentários para exceções.** Comentários para decisões não óbvias ou workarounds; use tags como `[FIXME]` para soluções temporárias.

---

## Performance e rede

- **Evitar trabalho pesado em todo render.** Cálculos ou transformações custosas: mover para `useMemo` ou para fora do componente quando possível.
- **Chamadas independentes.** Quando várias requisições forem independentes, considerar `Promise.all` (ou padrão equivalente) em vez de sequência desnecessária.
- **Credenciais e CORS.** Requisições autenticadas usam `credentials: 'include'` (via `CREDENTIALS` de `@/shared/lib/api`); não alterar isso sem alinhamento com o backend.

---

## Resumo rápido

| Tema        | Prática                                                                  |
| ----------- | ------------------------------------------------------------------------ |
| Tipos       | `import type { X }` ou `import { type X }` para imports só de tipo       |
| Constantes  | `as const` e, quando útil, `satisfies` + tipo das chaves                 |
| API         | `Methods`, `BASE_URL`, `HEADERS`, `CREDENTIALS`; mensagens em constantes |
| Formulários | Constantes para labels/placeholders/mensagens; helpers de payload        |
| Toasts      | Português, preferencialmente via constantes                              |
| Testes      | getByRole/getByLabelText/getByText; DATA_TESTID quando necessário        |
| Arquitetura | feature-first; shared não importa features; app só compõe                |
