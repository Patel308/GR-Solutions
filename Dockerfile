FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:24-alpine AS builder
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
# Only what the running site needs goes into the next stage: no build tools, no source.
# .next gets the same rights for its group, see the COPY of .next below.
RUN rm -rf .next/cache && npm prune --omit=dev --no-audit --no-fund \
 && mkdir -p .next/cache && chmod -R g=u .next

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID
ENV NEXT_PUBLIC_GA_MEASUREMENT_ID=$NEXT_PUBLIC_GA_MEASUREMENT_ID

COPY --from=builder /app/package.json /app/next.config.js ./
# next.config.js reads this file when the server starts.
COPY --from=builder /app/data/mergedServicePages.json ./data/mergedServicePages.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public
# The server keeps its resized pictures in .next/cache. Owned by "node", group "root":
# writable for "node" and also for a root without special rights (see start.sh).
COPY --from=builder --chown=node:root /app/.next ./.next
COPY deploy/grsolution/start.sh /usr/local/bin/start-site

# Website leads are saved here (docs/lead-tracking.md). Set in the image so it works
# even when the server still has an older deploy.sh; the current one mounts the named
# volume grsolution-leads over this path.
ENV LEAD_STORE_DIR=/data/leads
VOLUME /data/leads

EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=25s --retries=5 \
  CMD node -e "const req=require('http').get('http://127.0.0.1:3000/api/health',r=>process.exit(r.statusCode===200?0:1));req.on('error',()=>process.exit(1));req.setTimeout(4000,()=>{req.destroy();process.exit(1)})"
# start-site gives the saved leads to the user "node" and runs the site as that user, where the server allows it.
ENTRYPOINT ["start-site"]
CMD ["node", "node_modules/next/dist/bin/next", "start"]
