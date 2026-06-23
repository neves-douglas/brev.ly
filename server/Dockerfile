FROM node:20-alpine AS base

WORKDIR /usr/src/app

FROM base AS dependencies

COPY package.json package-lock.json ./

RUN npm ci

FROM base AS build

COPY . .
COPY --from=dependencies /usr/src/app/node_modules ./node_modules

RUN npm run build
RUN npm prune --production

FROM node:20-alpine AS deploy

WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/package.json ./package.json
COPY --from=build /usr/src/app/src/infra/db/migrations ./src/infra/db/migrations

EXPOSE 3333

CMD ["node", "dist/server.js"]
