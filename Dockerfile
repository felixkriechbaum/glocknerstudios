FROM oven/bun:1 AS deps
WORKDIR /app
ARG FONTAWESOME_NPM_AUTH_TOKEN
COPY package.json bun.lock .npmrc ./
RUN FONTAWESOME_NPM_AUTH_TOKEN=$FONTAWESOME_NPM_AUTH_TOKEN bun install --frozen-lockfile

FROM oven/bun:1 AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

FROM node:22-alpine AS final
WORKDIR /app
COPY --from=build /app/.output ./
EXPOSE 3000
ENV NODE_ENV=production
ENTRYPOINT ["node", "server/index.mjs"]
