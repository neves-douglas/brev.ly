# Brev.ly

Encurtador de URLs com API REST e aplicação web SPA para criar, listar, redirecionar e exportar links.

## Estrutura do repositório

```
├── server/   # API (Back-end + DevOps)
└── web/      # Aplicação React (Front-end)
```

## Funcionalidades

- Criar links encurtados com validação de formato e unicidade
- Listar, remover e redirecionar para a URL original
- Incrementar contagem de acessos ao acessar um link
- Exportar relatório em CSV via Cloudflare R2 (CDN)

## Tecnologias

| Camada | Stack |
|--------|-------|
| **Back-end** | TypeScript, Fastify, Drizzle ORM, PostgreSQL, Cloudflare R2 |
| **Front-end** | TypeScript, React 19, Vite, React Hook Form, Zod, Zustand, Tailwind CSS |

## Pré-requisitos

- Node.js 20+
- Docker e Docker Compose (para o PostgreSQL local)
- Conta Cloudflare R2 (para exportação CSV)

## Como rodar localmente

### 1. Back-end (`server/`)

```bash
cd server
cp .env.example .env
npm install
npm run docker:up
npm run db:migrate
npm run dev
```

- API: `http://localhost:3333`
- Swagger: `http://localhost:3333/docs`

### 2. Front-end (`web/`)

Em outro terminal:

```bash
cd web
cp .env.example .env
npm install
npm run dev
```

- Aplicação: `http://localhost:5173`

## Variáveis de ambiente

### `server/.env`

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

### `web/.env`

```env
VITE_FRONTEND_URL=http://localhost:5173
VITE_BACKEND_URL=http://localhost:3333
```

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/link` | Criar link |
| GET | `/link` | Listar links |
| GET | `/link/:code` | Obter link e incrementar acessos |
| DELETE | `/link` | Remover link |
| GET | `/link/export` | Exportar CSV na CDN |

## Rotas do front-end

| Rota | Descrição |
|------|-----------|
| `/` | Cadastro e listagem de links |
| `/:url-encurtada` | Redirecionamento para URL original |
| `/not-found` e `*` | Página 404 |

## Build e Docker

```bash
# Back-end
cd server
npm run build
docker build -t brevly-server .

# Front-end
cd web
npm run build
npm run preview
```

## Documentação adicional

- [server/README.md](./server/README.md) — detalhes do back-end
- [web/README.md](./web/README.md) — detalhes do front-end

## Desenvolvedor

| [<img src="https://avatars.githubusercontent.com/u/30028379?v=4" width=115><br><sub>Douglas Neves</sub>](https://github.com/douglasneves-net) |
| :---: |
