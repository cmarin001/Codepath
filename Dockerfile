FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY styles/ ./styles/
COPY src/client/ ./src/client/
COPY scripts/build.mjs ./scripts/build.mjs
RUN mkdir -p hosted/public && node scripts/build.mjs

FROM node:24-alpine
WORKDIR /app
COPY server.cjs auth.cjs progress.mjs login.html ./
RUN mkdir /data && chown node:node /data
ENV CODEPATH_DB=/data/codepath.sqlite
COPY --from=build /app/dist/ ./dist/
ENV HOST=0.0.0.0 PORT=8080
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --start-interval=2s --retries=3 CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.cjs"]
