# Frontend - Brev.ly

Aplicação web SPA responsável por criar, listar e gerenciar links encurtados, consumindo a API do projeto.

## Tecnologias

- TypeScript
- React 19
- Vite
- React Hook Form + Zod
- Zustand
- Tailwind CSS

## Pré-requisitos

- Node.js 20+
- npm ou pnpm
- Backend em execução

## Variáveis de ambiente

Crie um arquivo `.env` na pasta `web` com base no `.env.example`:

```env
VITE_FRONTEND_URL=http://localhost:5173
VITE_BACKEND_URL=http://localhost:3333
```

## Executando em desenvolvimento

Na pasta `web`, execute:

```bash
npm install
npm run dev
```

Aplicação disponível em: `http://localhost:5173`

## Build e preview

```bash
npm run build
npm run preview
```

## Rotas da aplicação

- `/`: cadastro e listagem de links.
- `/:url-encurtada`: busca slug e redireciona para URL original.
- `/not-found` e `*`: página 404.

## Referência

- Iconografia: https://phosphoricons.com/
