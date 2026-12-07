# Image Node commune aux trois étapes (Alpine)
ARG NODE_IMAGE=node:26.13.0-alpine3.24

# ---------------------------------------------------------------
# Étape 1 : development
# ---------------------------------------------------------------
FROM ${NODE_IMAGE} AS development
USER node
WORKDIR /home/node

# ---------------------------------------------------------------
# Étape 2 : build
# Installe toutes les dépendances et compile
# ---------------------------------------------------------------
FROM ${NODE_IMAGE} AS build
USER node
WORKDIR /home/node
COPY --chown=node:node . .
RUN npm ci
RUN npm run build

# ---------------------------------------------------------------
# Étape 3 : production
# Image finale : uniquement dist/, public/ et les dépendances de prod.
# ---------------------------------------------------------------
FROM ${NODE_IMAGE} AS production
# curl sert au healthcheck
RUN apk add --no-cache curl

# Infos de version, passées par la CI avec --build-arg
ARG APP_VERSION
ARG GIT_SHA
ARG BUILD_DATE

ENV NODE_ENV=production \
    PORT=8000 \
    APP_VERSION=${APP_VERSION} \
    GIT_SHA=${GIT_SHA} \
    BUILD_DATE=${BUILD_DATE}

USER node
WORKDIR /home/node
COPY --from=build --chown=node:node /home/node/dist /home/node/dist
COPY --from=build --chown=node:node /home/node/public /home/node/public
COPY --from=build --chown=node:node /home/node/package*.json /home/node
RUN npm ci --omit=dev

EXPOSE 8000
# --env-file-if-exists : en prod, Swarm monte le secret Docker en
# /home/node/.env ; en local le fichier n'existe pas et c'est ignoré.
CMD ["node", "--env-file-if-exists=.env", "dist/server.js"]
