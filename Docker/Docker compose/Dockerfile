#Stage 1 (The bulding stage typescript => javascript)
FROM node:22-alphine As builder

WORKDIR /builder-app

COPY package*.json ./

RUN npm install

COPY . .
RUN npm run build

# stage 2 ( the running stage) production
FROM node:22-alphine As runner

WORKDIR /app
COPY --from=builder /builder-app/package*.json ./

RUN npm ci --omit=dev

COPY --from=builder /builder-app/dist ./dist

CMD["node","dist/server.js"]

