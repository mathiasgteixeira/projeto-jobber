# Jobber — Frontend

Frontend do projeto **Jobber**, construído com **Next.js (App Router)** e organizado no modelo **feature-first**.

A ideia é simples:

> Código de negócio fica em `features/`
> Código reutilizável e neutro fica em `shared/`
> `app/` só monta as páginas

---

## 🚀 Como rodar o projeto

### Instalar dependências

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

### Build de produção

```bash
npm run build
npm run start
```

### 🧪 Testes

```bash
npm test
npm run test:watch       # modo watch
npm run test:coverage    # com cobertura
```

### 🧹 Lint e formatação

```bash
npm run lint
npm run lint:fix
npm run format
npm run format:fix
```

---

## 📁 Estrutura do projeto

```
src/
├── app/              # Rotas Next.js (App Router)
├── features/         # Código por domínio (auth, landing, services...)
├── shared/           # Código reutilizável (UI, layout, helpers)
├── styles/           # Estilos globais (tokens, tema, animações)
├── guards/           # Proteção de rotas (require-auth, redirect)
└── docs/             # Documentação interna

public/               # Arquivos estáticos (logo, favicon, etc.)
```

---

## 🧠 Como pensar a arquitetura

### app/

Contém as rotas do Next.js.

**Aqui só deve ter:**

- `layout.tsx`
- `page.tsx`
- composição de componentes

**Não deve ter:**

- lógica de negócio pesada
- chamadas diretas de API
- regra de domínio espalhada

### features/

Cada domínio do sistema vive aqui.

Exemplo:

```
features/
├── auth/
├── services/
└── landing/
```

Cada feature pode ter:

- `api/` → chamadas HTTP daquela feature
- `components/` → componentes com regra de negócio
- `context/` → contextos específicos da feature
- `types/` → tipos do domínio
- `lib/` → helpers da feature
- `index.ts` → API pública da feature

**Regra importante:** o `index.ts` da feature é a porta de entrada pública. Dentro da própria feature, evite importar do próprio barrel.

### shared/

Tudo que não depende de regra de negócio.

```
shared/
├── components/
│   ├── ui/       # Button, Input, Dialog...
│   ├── layout/   # Header, Logo...
│   └── forms/    # FormField, MaskedInput...
└── lib/
    ├── api/      # BASE_URL, headers, config HTTP
    ├── classnames/
    ├── format/
    └── constants.ts
```

**Regra importante:** nada dentro de shared pode importar de features.

### styles/

Estilos globais:

- tokens
- tema
- animações
- `globals.css`

### guards/

Hooks ou HOCs para proteger rotas:

- require-auth
- require-guest
- redirect-if-auth

### public/

Arquivos estáticos acessados diretamente por URL:

- `/logo-jobber.png`
- `/favicon.ico`

---

## 📦 Importações

Exemplos de como importar corretamente:

```ts
// UI genérica
import { Button } from '@/shared/components/ui'

// Layout
import { Header } from '@/shared/components/layout'

// Feature
import { ServiceCard } from '@/features/services'

// Helper genérico
import { cn } from '@/shared/lib'
```

---

## 🧭 Resumo

- Organização por domínio
- Shared isolado
- API por feature
- App só compõe
- Imports previsíveis

Se surgir dúvida sobre onde colocar algo:

- **Se remover a feature e o código parar de fazer sentido** → pertence à feature
- **Se continuar fazendo sentido** → provavelmente é shared
