FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG API_URL=http://backend:4000
ENV API_URL=$API_URL
ARG NEXT_PUBLIC_YANDEX_CAPTCHA_KEY=dev
ENV NEXT_PUBLIC_YANDEX_CAPTCHA_KEY=$NEXT_PUBLIC_YANDEX_CAPTCHA_KEY
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
