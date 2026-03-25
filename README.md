# 🚀 Jobber

Jobber é uma plataforma de pequenos serviços que conecta pessoas que precisam de ajuda com tarefas a profissionais interessados em executá-las. O sistema permite que usuários publiquem serviços e que outros usuários se candidatem para realizá-los.

## 📌 Sobre o Projeto

O Jobber foi desenvolvido com o objetivo de facilitar a contratação de serviços rápidos e acessíveis, como:

- Pequenos reparos

- Serviços domésticos

- Freelancers

- Tarefas pontuais

A plataforma funciona como um marketplace, onde:

- Um usuário publica um serviço

- Outros usuários se candidatam

- O solicitante escolhe o candidato ideal

## 🧩 Estrutura do Projeto

Este repositório contém duas aplicações principais:

🔹 Frontend

Responsável pela interface do usuário.

- Interface amigável e responsiva

- Cadastro e login de usuários

- Criação e visualização de serviços

- Candidatura a serviços

🔹 Backend

Responsável pela lógica de negócio e persistência de dados.

- API para gerenciamento de usuários e serviços

- Autenticação e autorização

- Controle de candidaturas

- Integração com banco de dados

## 🐳 Uso com Docker

O projeto utiliza Docker e Docker Compose para facilitar a execução tanto em ambiente de desenvolvimento quanto de produção.

📦 Serviços disponíveis

- MySQL → Banco de dados

- Backend → API da aplicação

- Frontend → Interface do usuário

- phpMyAdmin (dev) → Gerenciamento do banco

## ⚙️ Como Executar com Docker

🔧 Pré-requisitos

- Docker instalado

- Docker Compose instalado

## 🚀 Ambiente de Desenvolvimento

docker compose -f docker-compose.yaml up --build
Serviços disponíveis:

Frontend: http://localhost:3000

Backend: http://localhost:4444

phpMyAdmin: http://localhost:8888

MySQL: porta 3306

🚀 Ambiente de Produção

```bash
docker compose -f docker-compose.prod.yaml up --build -d
```

Serviços disponíveis:

- Frontend: http://localhost:3000

- Backend: http://localhost:4444

- phpMyAdmin: http://localhost:8888

- MySQL: porta 3306

## 🗂️ Estrutura do Docker

🔹 Desenvolvimento (docker-compose.yaml)

- Hot reload no frontend e backend

- Volume montado para desenvolvimento local

- phpMyAdmin disponível

- Exposição direta do MySQL

🔹 Produção (docker-compose.prod.yaml)

- Builds otimizados com target production

- Sem exposição direta do banco

- Persistência de dados com volume

- Logs do backend armazenados em volume

## ⚙️ Tecnologias Utilizadas

(Adapte conforme necessário)

Frontend:

- React / Next.js

- TypeScript

Backend:

- Node.js

- Express / NestJS

Infraestrutura:

- Docker

- Docker Compose

- MySQL

## 🔐 Funcionalidades

- ✅ Cadastro e autenticação de usuários

- ✅ Criação de serviços

- ✅ Listagem de serviços disponíveis

- ✅ Candidatura a serviços

- ✅ Gerenciamento de candidaturas

## 📁 Organização do Projeto

```
jobber/
│
├── backend/                 # API e regras de negócio
├── frontend/                # Interface do usuário
├── docker-compose.yaml      # Ambiente de desenvolvimento
├── docker-compose.prod.yaml # Ambiente de produção
└── README.md
```

## 🤝 Contribuição

Sinta-se à vontade para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch (`git checkout -b minha-feature`)
3. Commit suas alterações (`git commit -m 'feat: minha nova feature'`)
4. Faça um push (`git push origin minha-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 📬 Contato

Caso tenha dúvidas ou sugestões, fique à vontade para abrir uma issue.

✨ Jobber — conectando pessoas a oportunidades.
