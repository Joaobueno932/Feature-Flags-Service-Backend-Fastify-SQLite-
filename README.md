# Feature Flags Service – Backend (Fastify + SQLite)

## Visão Geral
API simples de feature flags com persistência em SQLite e SDK TypeScript minimalista.

## Funcionalidades
- Criar/atualizar flags
- Consultar flag por chave
- SDK TS (`src/sdk.ts`) para consumo em aplicações

## Tecnologias Utilizadas
- Fastify 4
- better-sqlite3
- Zod
- TypeScript

## Pré-requisitos
Node.js 18+ e pnpm

## Como Executar
Clone o repositório:
```bash
git clone https://github.com/seu-usuario/feature-flags-service.git
cd feature-flags-service
```

Instale as dependências:
```bash
pnpm install
```

Execute em modo de desenvolvimento:
```bash
pnpm dev
```

Acesse no navegador:
```text
http://localhost:4001
```

## Scripts Disponíveis
- `pnpm dev` – Sobe a API com ts-node

## Estrutura do Projeto
```
src/
  index.ts   # API Fastify
  sdk.ts     # Cliente TS
flags.db (gerado)
package.json
tsconfig.json
```

## Habilidades Demonstradas
Design de API, validação com Zod, persistência SQLite, criação de SDK.
