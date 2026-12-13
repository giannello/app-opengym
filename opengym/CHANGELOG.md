# Changelog

## 1.4.6.2
- Move the S6 `user` bundle to `user-bundles.d`, as required by current S6 overlay releases.
- Stop the container when the API or nginx crashes so the Supervisor watchdog can restart the app.
- Overwrite `X-Forwarded-For` on the direct port; keep the Supervisor chain on ingress.
- Read app options with Bashio instead of parsing `options.json` with jq.
- Mark the image as `io.hass.type="app"`, add a health `watchdog`, translated option labels, and a `log_level` default.
- Explicitly disable the upstream Coach feature, which needs a runtime this image does not ship.
- Remove the unused nginx templates and the unused `/coach-auth` directory.
- Document data locations, backups, direct access, and the versioning scheme; set the minimum Home Assistant version.

## 1.4.6.1
- Track the upstream OpenGym release in the app version: `1.4.6.1` is upstream 1.4.6 with packaging revision 1.
- Pin the upstream API and web images to `1.4.6` instead of `latest`.
- Use the upstream API and frontend data directly and remove the stale 1.4.1 source copy.
- Update the Home Assistant base image to 21.1.0.
- Remove unused `yq-go` and `npm` packages and drop brittle Alpine package version pins.
- Publish a prebuilt multi-architecture image at `ghcr.io/giannello/opengym`.

## 0.1.0
- Initial release: single-container OpenGym (API + nginx) for Home Assistant add-ons.
