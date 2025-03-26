FROM node:16-bullseye-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN npm config set fund false \
 && npm config set audit false \
 && npm config set unsafe-perm true

COPY backend/package*.json ./

RUN npm install --omit=dev --legacy-peer-deps --verbose

COPY backend ./

ENV NODE_ENV=production
ENV PORT=3036
EXPOSE 3036

RUN chown -R node:node /app
USER node

CMD ["node", "app.js"]
