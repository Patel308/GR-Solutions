FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID
ENV NEXT_PUBLIC_GA_MEASUREMENT_ID=$NEXT_PUBLIC_GA_MEASUREMENT_ID
# Optional Google Ads conversion tracking (empty = off). See docs/lead-tracking.md.
ARG NEXT_PUBLIC_GOOGLE_ADS_ID
ARG NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
ARG NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL
ARG NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=$NEXT_PUBLIC_GOOGLE_ADS_ID \
    NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=$NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL \
    NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL=$NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL \
    NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL=$NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID
ENV NEXT_PUBLIC_GA_MEASUREMENT_ID=$NEXT_PUBLIC_GA_MEASUREMENT_ID

COPY --from=builder /app ./

# Website leads are saved here (docs/lead-tracking.md). Set in the image so it works
# even when the server still has an older deploy.sh; the current one mounts the named
# volume grsolution-leads over this path.
ENV LEAD_STORE_DIR=/data/leads
VOLUME /data/leads

EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=25s --retries=5 \
  CMD node -e "const req=require('http').get('http://127.0.0.1:3000/api/health',r=>process.exit(r.statusCode===200?0:1));req.on('error',()=>process.exit(1));req.setTimeout(4000,()=>{req.destroy();process.exit(1)})"
CMD ["npm", "run", "start"]
