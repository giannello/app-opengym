ARG BUILD_FROM=ghcr.io/hassio-addons/base:21.1.0

# Upstream OpenGym release to package. Keep this in sync with the first three
# parts of the app version in config.yaml (e.g. upstream 1.4.6 -> app 1.4.6.1).
ARG OPEN_GYM_VERSION=1.4.6

# hadolint ignore=DL3006
FROM ghcr.io/duartesantos8/opengym-api:${OPEN_GYM_VERSION} AS api-src
FROM ghcr.io/duartesantos8/opengym-web:${OPEN_GYM_VERSION} AS web-src
FROM ${BUILD_FROM}

SHELL ["/bin/bash", "-o", "pipefail", "-c"]

# Setup base
RUN \
    apk add --no-cache \
        nginx=1.30.4-r1 \
        yq-go=4.53.3-r1 \
        jq \
        curl \
        nodejs \
        npm

# Copy root filesystem (S6 services and nginx configuration only)
COPY rootfs /

# Copy the API and frontend data from the pinned upstream images. There is no
# local copy of the app, so the image cannot drift from OPEN_GYM_VERSION.
COPY --from=api-src /app /app
COPY --from=web-src /usr/share/nginx/html /usr/share/nginx/html

# Ensure runtime data directories exist. /data itself is mounted by Home Assistant.
RUN mkdir -p /data/uploads /coach-auth

# Health check - check API
HEALTHCHECK CMD curl --fail http://127.0.0.1:3000/api/health || exit 1

# Build arguments
ARG BUILD_ARCH=amd64
ARG BUILD_DATE=unknown
ARG BUILD_DESCRIPTION="Self-hosted gym & body-weight tracker"
ARG BUILD_NAME="OpenGym"
ARG BUILD_REF=dev
ARG BUILD_REPOSITORY=giannello/app-opengym
ARG BUILD_VERSION=dev

# Labels
LABEL \
    io.hass.name="${BUILD_NAME}" \
    io.hass.description="${BUILD_DESCRIPTION}" \
    io.hass.arch="${BUILD_ARCH}" \
    io.hass.type="addon" \
    io.hass.version=${BUILD_VERSION} \
    org.opencontainers.image.title="${BUILD_NAME}" \
    org.opencontainers.image.description="${BUILD_DESCRIPTION}" \
    org.opencontainers.image.vendor="OpenGym Apps" \
    org.opencontainers.image.licenses="AGPL-3.0-or-later" \
    org.opencontainers.image.source="https://github.com/${BUILD_REPOSITORY}" \
    org.opencontainers.image.created=${BUILD_DATE} \
    org.opencontainers.image.revision=${BUILD_REF} \
    org.opencontainers.image.version=${BUILD_VERSION}
