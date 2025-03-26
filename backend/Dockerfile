FROM node:18-alpine
WORKDIR /app

COPY backend/package*.json ./
RUN npm ci --only=production || npm install --production

COPY backend ./

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "app.js"]
