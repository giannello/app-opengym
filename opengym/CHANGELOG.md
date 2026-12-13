# Changelog

## 1.4.6.1
- Track the upstream OpenGym release in the app version: `1.4.6.1` is upstream 1.4.6 with packaging revision 1.
- Pin the upstream API and web images to `1.4.6` instead of `latest`.
- Use the upstream API and frontend data directly and remove the stale 1.4.1 source copy.
- Update the Home Assistant base image to 21.1.0.
- Remove unused `yq-go` and `npm` packages and drop brittle Alpine package version pins.
- Publish a prebuilt multi-architecture image at `ghcr.io/giannello/opengym`.

## 0.1.0
- Initial release: single-container OpenGym (API + nginx) for Home Assistant add-ons.
