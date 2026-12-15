FROM node:24-bookworm-slim
WORKDIR /app
COPY --chown=node:node . .
RUN mkdir -p /app/runtime && chown node:node /app/runtime
USER node
ENV HOST=0.0.0.0 PORT=3000 DEI_DATA_DIR=/app/runtime COOKIE_SECURE=1
VOLUME ["/app/runtime"]
EXPOSE 3000
CMD ["node","server.mjs"]
