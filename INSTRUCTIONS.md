# Instructions - JOBBER

## 🔹 Passo 1: Requisitos

- [Make](https://www.gnu.org/software/make/#download)
- [Docker](https://docs.docker.com/get-started/get-docker/)
- [Node.js](https://nodejs.org/en/download)

- Repositório clonado:

  ```bash
  git clone https://github.com/webacademyufam/hands-on-t6-03-jobber
  ```

## 🔹 Passo 2: Configure variáveis de ambiente

- Copie `.env.example` para `.env` nos diretórios `./frontend` e `./backend` com:

  ```bash
  make env
  ```

  > ⚠️ Importante: Se você esquecer este passo, será impedido de subir os containers, um aviso será exibido informando que não foi possível encontrar as variáveis de ambiente.

  ⚠️ Lembre-se de adicionar sua chave de API ao valor de `OPENAI_API_KEY` no arquivo `backend/.env`.

  > ⚠️ Em produção, No `backend/.env`, recomenda-se substituir `SESSION_SECRET` por um valor seguro (ex: `openssl rand -hex 32`).

## 🔹 Passo 3: Rode a aplicação

- Para um ambiente produção, utilize:

  ```bash
  make build-prod
  ```

  - Duas novas imagens docker serão construidas:
    - 🐳 hands-on-t6-03-jobber-backend:**prod** (562 MB, em média)
    - 🐳 hands-on-t6-03-jobber-frontend:**prod** (292 MB, em média)

  ```bash
  make up-prod
  ```

  - Serviços disponíveis:
    - 🌐 backend: http://localhost:4444
    - 🌐 frontend: http://localhost:3000
    - 🗄️ mysql: _não exposto_, a comunicação `backend` e `mysql` ocorre pela rede interna `app_network`.

- Para um ambiente de desenvolvimento, utilize:

  > O comando abaixo também realiza o build.

  ```bash
  make up-dev
  ```

  - Duas novas imagens docker serão construidas:
    - 🐳 hands-on-t6-03-jobber-backend:**dev** (640 MB, em média)
    - 🐳 hands-on-t6-03-jobber-frontend:**dev** (1.43 GB, em média)

  - Serviços disponíveis:
    - 🌐 backend: http://localhost:4444
    - 🌐 frontend: http://localhost:3000
    - 🗄️ mysql: http://localhost:3306
    - 🗄️ phpmyadmin: http://localhost:8888

  Detalhes importantes:
  - ✅ Live reloading: o container refletirá, em tempo real, as mudanças do código fonte.

  - ⚠️ Sobre dependências: Operações com pacotes NPM (instalação, remoção, etc) localmente **não são sincronizados em tempo real**, portanto, reflita a mudança, seguindo uma das formas a seguir:
    - Rebuilde as imagens com `make up-dev` ou `make build-prod`.

    - Se os containers já estiverem rodando:
      - frontend
        `bash
make deps-fe
`
        e/ou

      - backend
        ```bash
        make deps-be
        ```

## 🔹 Passo 4: Comandos úteis

> 💡 Para mais detalhes, confira o `Makefile`

- Em desenvolvimento:
  - Derrube todos os containers, redes e **volumes** com:
    ⚠️ Os dados do banco serão limpos.

        ```bash
        make down-dev
        ```

- Em produção:
  - Derrube todos os containers e redes com:

    > O volume do `mysql` será mantido, preservando seus dados.

        ```bash
        make down-prod
        ```
