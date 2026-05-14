# Frontend Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend .
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/frontend/.next ./.next
COPY frontend/public ./public

EXPOSE 3000

CMD ["npm", "start"]
