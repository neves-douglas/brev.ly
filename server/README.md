# Backend - Brev.ly

API responsável por gerenciar o encurtamento de URLs, redirecionamento e exportação de links em CSV.

## Tecnologias

- TypeScript
- Fastify
- Drizzle ORM
- PostgreSQL
- Cloudflare R2 (S3 compatível)

## Pré-requisitos

- Node.js 20+
- Docker e Docker Compose

## Variáveis de ambiente

Crie um arquivo `.env` com base no `.env.example`:

```env
PORT=3333
DATABASE_URL=postgresql://docker:docker@localhost:5432/brevly

CLOUDFLARE_ACCOUNT_ID=""
CLOUDFLARE_ACCESS_KEY_ID=""
CLOUDFLARE_SECRET_ACCESS_KEY=""
CLOUDFLARE_BUCKET=""
CLOUDFLARE_PUBLIC_URL=""

CORS_ORIGINS=http://localhost:5173
FRONTEND_URL=http://localhost:5173
```

## Subindo infraestrutura local (PostgreSQL)

```bash
npm run docker:up
```

## Instalação e migrations

```bash
npm install
npm run db:migrate
```

## Executando em desenvolvimento

```bash
npm run dev
```

API: `http://localhost:3333`  
Swagger: `http://localhost:3333/docs`

## Build e Docker

```bash
npm run build
docker build -t brevly-server .
```

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/link` | Criar link |
| GET | `/link` | Listar links |
| GET | `/link/:code` | Obter link e incrementar acessos |
| DELETE | `/link` | Remover link |
| GET | `/link/export` | Exportar CSV na CDN |
