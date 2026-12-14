# Changelog

## 1.4.7.1
- Package upstream OpenGym 1.4.7.
- Upstream highlights: training-max progression (5/3/1 and accumulation/intensification), top sets and back-off sets, routine notes, several routines on one date, a share-all-sets image, expanded MCP and stats, and many sync/watch/import fixes.
- Full upstream notes: <https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7>

## 1.4.6.15
- Ship the Gym visual exercise-media licence notice inside the image, next to the media, and document that the stills and animations are not covered by AGPL. This app is a non-commercial packaging and keeps the unmodified 180 px media with the upstream notice.
- Correct the backup documentation: Home Assistant takes a hot backup of `/data` while the app keeps running; the database is atomic and keeps `db.json.bak`, and uploads are complete files.
- Link the licence with an absolute URL from the app-store README, add the AI Coach to the intro, and add the missing `io.hass.url` and OCI labels.
- Pin the upstream OpenGym and Home Assistant base images by digest, and let Renovate group upstream image updates.
- Build both architectures on pull requests, assert the media notice is present, build every PR, and add publish concurrency and job timeouts.
- Track new upstream OpenGym releases with a daily check and run the app linter daily.

## 1.4.6.14
- Enable the AI Coach. Upstream added plain-HTTPS providers (Anthropic, OpenAI, Gemini, OpenRouter, any OpenAI-compatible endpoint such as Ollama or LM Studio) that run inside the API image with no extra runtime, so the unconditional kill switch is gone. The Claude Agent SDK and Codex CLI providers still need the upstream `coach` image target and fail with a clear message.
- Add the `admin_uids` option: comma-separated Account IDs that get the admin dashboard. Needed to reach the Coach card when the first profile was created before `first_user_admin` was on.

## 1.4.6.13
- Run the API on Node 26 instead of Node 24. Alpine 3.24 ships Node 26 as `nodejs-current`; upstream OpenGym builds its API on Node 26, so the app now matches the runtime the API is tested against. CI asserts the major version and stops the container to exercise shutdown on 26.

## 1.4.6.12
- Remove the `log_level` option. It only controlled the verbosity of the S6 startup scripts, never the OpenGym API itself, so setting it to `debug` produced no extra output. An option that cannot do what its name says is worse than no option.

## 1.4.6.11
- Make the `log_level` option effective. It existed in the configuration but nothing read it; the app always logged at the default level.
- Add the official Home Assistant app linter to CI, so `config.yaml` is checked against the Supervisor schema on every change.
- Drop `ingress_port` (it only repeated the default 8099) and the obsolete `watchdog` key; the image already declares a Docker `HEALTHCHECK` on the same endpoint.

## 1.4.6.10
- Drop the custom AppArmor profile and run under Docker's default profile, like the official apps. The custom profile kept blocking processes, first nginx writing `/var/lib/nginx` and then opening `/proc/1/fd/1`, to the point of crash loops.
- Log nginx to stderr instead of `/proc/1/fd/1`; as a file that path resolves to a pipe, so no profile rule can match it.
- Use a transparent-background icon, so it sits on the app store card instead of carrying its own dark square.

## 1.4.6.9
- Replace the app logo with the upstream light-background logo. The previous one was a light wordmark, so it was invisible in the app details header on Home Assistant's light theme.

## 1.4.6.8
- Stop the API gracefully: on `SIGTERM` it drains in-flight requests and exits `0`, instead of being killed mid-request and reported as exit code `256`.
- Do not record a failure code when S6 stops the API or nginx on purpose, so stopping the app stays a clean stop.

## 1.4.6.7
- Enforce the node and nginx AppArmor profiles.
- Add the paths the complain-mode audit log showed: the `/data` directory itself, node's executable mmap, `/var/log/nginx`, and `/proc/1/fd/1`.

## 1.4.6.6
- Re-enable AppArmor. The profile now allows capabilities, which fixes the `dac_override` denial that stopped nginx writing `/var/lib/nginx`.
- Run node and nginx under separate AppArmor profiles in complain mode, so their rules can be tuned from the host audit log before they are enforced.

## 1.4.6.5
- Disable the custom AppArmor profile. It blocked nginx from writing `/var/lib/nginx` on Home Assistant OS, so the app now runs under Docker's default profile again while the profile is corrected.

## 1.4.6.4
- Add the upstream OpenGym app icon, so the app store and sidebar show it.
- Add an AppArmor profile and enable AppArmor, replacing Docker's default profile on Home Assistant OS and Supervised installs.

## 1.4.6.3
- Send hardening headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `X-Robots-Tag`, plus HSTS on the TLS direct port.
- Add a lint workflow that runs actionlint, hadolint, shellcheck, and yamllint.
- Publish a GitHub release with the changelog entry after each image release.
- Note the Node 24 runtime in the Dockerfile so future upstream updates check it.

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
