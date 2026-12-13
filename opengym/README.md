# Home Assistant App: OpenGym

Self-hosted gym and body-weight tracker, running in a single container. It packages the
upstream OpenGym API and web frontend behind Home Assistant ingress.

- Workout logging, routines, body-weight tracking, and progress history
- Photos and other media attached to workouts
- Optional AI Coach for Anthropic, OpenAI, Gemini, OpenRouter, or a local OpenAI-compatible
  model (API keys, no extra runtime)
- Passkey (WebAuthn) and password sign-in, invites, and guest access
- Direct web and API access on port 3005 for the mobile app or a reverse proxy

Your data lives in the app's private `/data` folder and is included in Home Assistant
backups. Uninstalling the app deletes it, so create a backup first. See
[DOCS.md](DOCS.md#data-and-backups) for details.

The bundled exercise stills and animations are licensed to OpenGym by Gym visual and are not
covered by the AGPL. See [MEDIA-NOTICE.md](MEDIA-NOTICE.md).

Licensed under AGPL-3.0-or-later. See the
[LICENSE](https://github.com/giannello/opengym-ha/blob/main/LICENSE) in the repository root.
