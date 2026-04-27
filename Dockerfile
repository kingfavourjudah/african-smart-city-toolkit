FROM node:20-alpine AS base

WORKDIR /app

COPY package.json package-lock.json ./
COPY packages/*/package.json ./packages/

RUN npm ci --ignore-scripts

COPY . .

RUN npm run build

FROM node:20-alpine AS production
WORKDIR /app

COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/packages ./packages
COPY --from=base /app/package.json ./

EXPOSE 4000
CMD ["node", "packages/api/dist/index.js"]
