ARG BUILD_FROM=ghcr.io/hassio-addons/base:21.0.8
# hadolint ignore=DL3006
FROM ghcr.io/duartesantos8/opengym-api:latest AS api-src
FROM ghcr.io/duartesantos8/opengym-web:latest AS web-src
FROM ${BUILD_FROM}

ARG BUILD_ARCH=amd64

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

# Copy root filesystem
COPY rootfs /

# Copy API runtime files from official image
COPY --from=api-src /app /app

# Copy frontend files from official web image
COPY --from=web-src /usr/share/nginx/html /usr/share/nginx/html

# Ensure data dir and proper permissions
RUN mkdir -p /data/uploads /coach-auth && \
    chown -R root:root /app 2>/dev/null || true

# Health check - check API
HEALTHCHECK CMD curl --fail http://127.0.0.1:3000/api/health || exit 1

# Build arguments
ARG BUILD_ARCH
ARG BUILD_DATE
ARG BUILD_DESCRIPTION
ARG BUILD_NAME
ARG BUILD_REF
ARG BUILD_REPOSITORY
ARG BUILD_VERSION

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
