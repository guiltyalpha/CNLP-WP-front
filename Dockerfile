# Install dependencies only when needed
FROM public.ecr.aws/f2g8j8i0/node:16.13.2-alpine3.15-cured AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./

# Rebuild the source code only when needed
FROM public.ecr.aws/f2g8j8i0/node:16.13.2-alpine3.15-cured AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_BLOG_HOST
ARG NEXT_PUBLIC_BLOG_DOMEN
ARG NEXT_PUBLIC_S3_BUCKET
ARG NEXT_PUBLIC_MAIN_SITE_DOMEN
ARG NEXT_PUBLIC_APP_API_HOST
ARG NEXT_PUBLIC_APP_RECAPTCHA_INVISIBLE_PUBLIC
ARG NEXT_PUBLIC_HJID
ARG NEXT_PUBLIC_ENVIRONMENT
ARG NEXT_PUBLIC_APP_ANALYTICS_HOST

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM public.ecr.aws/f2g8j8i0/node:16.13.2-alpine3.15-cured AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
