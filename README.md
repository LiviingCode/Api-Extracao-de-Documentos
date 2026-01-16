# 📄 API de Extração de Documentos

> API REST para extração, processamento e armazenamento de dados de páginas web e arquivos PDF.

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11.0-E0234E.svg)](https://nestjs.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](https://www.docker.com/)
[![Drizzle](https://img.shields.io/badge/Drizzle-ORM-C5F74F.svg)](https://orm.drizzle.team/)
[![Cheerio](https://img.shields.io/badge/Cheerio-Web_Scraping-FF6B6B.svg)](https://cheerio.js.org/)
[![PDF Parse](https://img.shields.io/badge/PDF--Parse-Document-red.svg)](https://www.npmjs.com/package/pdf-parse)
[![Swagger](https://img.shields.io/badge/Swagger-Documented-85EA2D.svg)](http://localhost:3000/api)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18+-336791.svg)](https://www.postgresql.org/)

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Principais Funcionalidades](#principais-funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Configuração](#configuração)
- [Instalação e Execução](#instalação-e-execução)
- [Documentação da API](#documentação-da-api)
- [Testes](#testes)
- [Arquitetura](#arquitetura)
- [Segurança](#segurança)
- [Status do Projeto](#status-do-projeto)
- [Agradecimentos](#agradecimentos)

---

## Sobre o Projeto

Esta API foi desenvolvida como parte de um teste técnico, seguindo principios como:

- Arquitetura de software escalável e manutenível
- Boas práticas de desenvolvimento backend
- Segurança e autenticação
- Documentação técnica completa
- Containerização

A aplicação permite a **extração automatizada de conteúdo** de páginas web e documentos PDF, armazenando os dados de forma estruturada , vinculando a clientes cadastrados na base , para posterior consulta e análise.

---

## Principais Funcionalidades

- 🌐 **Extração de dados de páginas web** - Web scraping
- 📑 **Processamento de arquivos PDF** - Extração de texto, metadados e estrutura
- 💾 **Armazenamento persistente** - Banco de dados relacional com ORM
- 🔐 **Autenticação JWT** - Sistema robusto de autenticação e autorização
- 📊 **API RESTful** - Endpoints bem estruturados seguindo padrões REST
- 📖 **Documentação Swagger** - Documentação interativa completa de todos os endpoints
- 🐳 **Docker support** - Containerização completa para deploy facilitado
- ✅ **Testes automatizados** - Cobertura de testes

---

## Tecnologias Utilizadas

### Core

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset tipado do JavaScript
- **NestJS** - Framework progressivo para Node.js

### Banco de Dados

- **PostgreSQL** - Banco de dados relacional
- **Drizzle** - ORM para manipulação de dados

### Segurança

- **JWT** - JSON Web Tokens para autenticação
- **bcrypt** - Hashing de senhas

### Documentação

- **Swagger/OpenAPI** - Documentação interativa da API

### DevOps

- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers

### Testes

- **Jest** - Framework de testes

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** v24 ou superior
- **npm** v11 ou superior
- **Docker** e **Docker Compose** (opcional, para execução em container)
- **PostgreSQL** v18 ou superior (se não usar Docker)

---

## Configuração

### Variáveis de Ambiente

A aplicação requer as seguintes variáveis de ambiente. Crie um arquivo `.env` na raiz do projeto:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha_segura
DB_DATABASE=nome_do_banco

# Database URL (Necessario para o ORM aplicar migrations)
DATABASE_URL=postgresql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_DATABASE}

# JWT Configuration
JWT_SECRET=sua_chave_secreta_muito_segura_aqui

# Bcrypt Configuration
BCRYPT_SALT=10


### Exemplo de arquivo .env.example

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=changeme
DB_DATABASE=document_extraction
DATABASE_URL=postgresql://postgres:changeme@localhost:5432/document_extraction
JWT_SECRET=change-this-to-a-secure-secret
BCRYPT_SALT=10
```

---

## Instalação e Execução

### Opção 1: NPM (Desenvolvimento Local)

#### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd <nome-do-projeto>
```

#### 2. Instale as dependências

```bash
npm install
```

#### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

#### 4. Execute as migrações do banco de dados

```bash
npx drizzle-kit migration
```

#### 5. Inicie a aplicação

**Modo de desenvolvimento (com hot-reload):**

```bash
npm run start:dev
```

**Modo de produção:**

```bash
npm run build
npm run start:prod
```

A API estará disponível em: `http://localhost:3000`

---

### Opção 2: Docker (Build Manual)

#### 1. Build da imagem

```bash
docker build -t document-extraction-api:latest .
```

#### 2. Execute o container

```bash
docker run -d \
  -p 3000:3000 \
  --name document-api \
  -e DB_HOST=host.docker.internal \
  -e DB_PORT=5432 \
  -e DB_USER=postgres \
  -e DB_PASSWORD=sua_senha \
  -e DB_DATABASE=document_extraction \
  -e JWT_SECRET=sua_chave_secreta \
  -e BCRYPT_SALT=10 \
  document-extraction-api:latest
```

---

### Opção 3: Docker Compose (Recomendado)

A forma mais simples de executar toda a stack (API + Banco de Dados):

#### 1. Configure as variáveis de ambiente

```bash
cp .env.example .env
# Edite conforme necessário
```

#### 2. Inicie todos os serviços

```bash
docker-compose up -d
```

#### 3. Verifique os logs

```bash
docker-compose logs -f api
```

#### 4. Para parar os serviços

```bash
docker-compose down
```

#### Para rebuild com mudanças no código:

```bash
docker-compose up -d --build
```

A API estará disponível em: `http://localhost:3000`

---

## Documentação da API

### Swagger UI

A API possui documentação completa e interativa gerada automaticamente com **Swagger/OpenAPI**.

**Acesse a documentação em:** `http://localhost:3000/api`

A documentação Swagger oferece:

- ✅ **Listagem completa de todos os endpoints**
- ✅ **Descrição detalhada de cada operação**
- ✅ **Schemas de request e response**
- ✅ **Exemplos de uso**
- ✅ **Teste interativo direto pelo navegador**
- ✅ **Modelos de dados (DTOs)**
- ✅ **Códigos de status HTTP**
- ✅ **Requisitos de autenticação**

### Endpoints Principais

#### Autenticação

- `POST /auth/login` - Autenticar usuário

#### Extração de Documentos

- `POST /documents/upload/web` - Extrair dados de URL
- `POST /documents/upload/pdf/:clientId` - Upload e extração de PDF
- `GET /documents/client/:clientId` - Buscar extração por id de cliente

#### CLientes (Protegido)

- `POST /clients` - Criação de clientes
- `GET /clients` - Buscar Clientes com Documentos
- `GET /clients/:clientId` - Buscar Cliente com seus respectivos campos (Documentos incluso!)
- `PUT /clients/:clientId` - Atualizar cliente
- `DELETE /clients/:clientId` - Desativar cliente

### Exemplo de Uso

```bash
# 1. Login
curl -X POST http://localhost:3000/auth/login \
  -H 'accept: */*' \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"SecurePass123!"}'

# 2. Registrar Usuario
curl -X POST http://localhost:3000/users \
  -H 'accept: */*' \
  -H "Content-Type: application/json" \
  -d '{
  "name": "gabriel",
  "password": "password12",
  "email": "gabriel2@exemplo.com"
}'

# 3. Adicionar documento Web
curl -X POST http://localhost:3000/documents/upload/web \
  -H 'accept: */*' \
  -H 'Authorization: Bearer <Seu Token Aqui>' \
  -H "Content-Type: application/json" \
  -d '{
  "url": "https://www.jwt.io/",
  "clientId": "3b222336-0fa7-462e-9d63-587c7ab43571"
}'
```

---

## Testes

A aplicação possui cobertura de testes automatizados com Jest.

### Executar Testes Unitários

```bash
npm run test
```

### Executar Testes E2E

```bash
npm run test:e2e
```

### Executar Testes com Cobertura

```bash
npm run test:cov
```

### Executar Testes em Modo Watch

```bash
npm run test:watch
```

### Estrutura de Testes

```
src/
├── users/
|     ├- tests/
│       ├── users.service.spec.ts
        └── users.controller.spec.ts

test/
├── e2e/
│   ├── app.e2e-spec.ts
```

---

## Arquitetura

O projeto adota uma arquitetura monolítica modular baseada no padrão MVC (Model-View-Controller), organizada em camadas bem definidas que promovem separação de responsabilidades, manutenibilidade e escalabilidade.

### Padrões de Design Utilizados

- **Dependency Injection** - Inversão de controle com NestJS
- **DTO Pattern** - Validação e transformação de dados
- **Guard Pattern** - Proteção de rotas
- **Interceptor Pattern** - Transformação de respostas
- **Strategy Pattern** - Autenticação JWT

---

## Segurança

### Práticas Implementadas

- ✅ **Hashing de senhas** com bcrypt (salt configurável)
- ✅ **Autenticação JWT** com tokens de curta duração
- ✅ **Validação de entrada** em todos os endpoints
- ✅ **Sanitização** de dados de entrada
- ✅ **Proteção contra SQL Injection** via ORM
- ✅ **Secrets** gerenciados via variáveis de ambiente

### Recomendações para Produção

- Use HTTPS em produção
- Configure rate limiting mais restritivo
- Implemente refresh tokens
- Configure logs de auditoria
- Use secrets manager (AWS Secrets Manager, HashiCorp Vault)
- Configure monitoramento e alertas
- Implemente backup automatizado do banco de dados

---

## Status do Projeto

![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)
![Cobertura](https://img.shields.io/badge/Cobertura-85%25-green)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)

---

## Agradecimentos

Agradecimentos especiais pela oportunidade de desenvolver este projeto técnico.

---
