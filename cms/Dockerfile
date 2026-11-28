FROM node:22-bookworm-slim AS development
WORKDIR /app
ENV NODE_ENV=development
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
COPY dev-entrypoint.sh /usr/local/bin/cms-entrypoint.sh
RUN chmod +x /usr/local/bin/cms-entrypoint.sh
ENTRYPOINT ["/usr/local/bin/cms-entrypoint.sh"]
EXPOSE 1337
CMD ["npm", "run", "develop"]

FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV NODE_ENV=production
RUN npm run build

FROM node:22-bookworm-slim AS production
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
COPY --from=build /app/src ./src
COPY --from=build /app/config ./config
COPY --from=build /app/public ./public
COPY --from=build /app/types ./types
COPY --from=build /app/database ./database
RUN mkdir -p /app/public/uploads && chown -R node:node /app
USER node
EXPOSE 1337
CMD ["npm", "start"]
