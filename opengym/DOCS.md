# Home Assistant App: OpenGym

OpenGym is a self-hosted gym and body-weight tracker. This app packages the upstream
OpenGym API and web frontend in a single container under S6 overlay and exposes the
web interface through Home Assistant ingress.

## Installation

1. Add `https://github.com/giannello/opengym-ha` as an app repository.
2. Install **OpenGym**.
3. Set `rp_id` and `origin` to match the address you use to reach Home Assistant.
4. Start the app and open it from the sidebar.

Passkeys (WebAuthn) require HTTPS, or `localhost`. When Home Assistant is reached over
plain HTTP on the LAN, keep password sign-in enabled so people can still log in.

## Configuration

| Option | Type | Required | Default | Description |
|---|---|---|---|---|
| `rp_id` | str | Yes | `homeassistant.local` | Bare hostname for passkeys |
| `origin` | str | Yes | `http://homeassistant.local:8123` | Full origin the browser uses |
| `rp_name` | str | No | `OpenGym` | Passkey display name |
| `first_user_admin` | bool | No | `false` | First profile becomes owner and admin |
| `admin_uids` | str | No | empty | Comma-separated Account IDs that also get the admin dashboard |
| `password_login` | bool | No | `true` | Allow password sign-in |
| `invite_only` | bool | No | `false` | Require an invite code |
| `allow_guest` | bool | No | `true` | Allow guest access |
| `default_lang` | str | No | empty | Default UI language (for example `pt-BR`) |
| `ssl` | bool | No | `false` | Terminate TLS in nginx for the direct port |
| `certfile` | str | No | `fullchain.pem` | Certificate in the Home Assistant SSL folder |
| `keyfile` | str | No | `privkey.pem` | Private key in the Home Assistant SSL folder |

`rp_id` must be a bare hostname: no scheme, no port, no path. `origin` must be the full
origin users see in the browser. Both have to match the public address, otherwise the
browser refuses to create or use a passkey.

## Ingress

The app appears in the Home Assistant sidebar. nginx proxies requests to the API on
`localhost:3000`. Ingress needs no published port and is restricted to the Supervisor.

## Direct access (port 3005)

Enable port `3005/tcp` in the app **Network** settings to expose the web UI and API to
clients outside Home Assistant ingress, such as the mobile app or a reverse proxy.

- With `ssl: false` (default), nginx serves plain HTTP on 3005. Put it behind a
  TLS-terminating reverse proxy before exposing it to the internet.
- With `ssl: true`, nginx terminates TLS itself using `certfile` and `keyfile` from the
  Home Assistant SSL folder.

The direct port overwrites `X-Forwarded-For` with the peer address, so clients cannot
spoof their address through a forwarded header.

## Data and backups

Everything OpenGym persists lives in the app's private `/data` folder:

| Path | Contents |
|---|---|
| `/data/db.json` | Profiles, workouts, passkey credentials, invites |
| `/data/db.json.bak` | Previous copy of the database |
| `/data/uploads/` | Workout photos and other media |
| `/data/secret` | Key material for integrations |
| `/data/vapid.json` | Web-push keys |
| `/data/coach.json` | Coach settings |
| `/data/org.json` | Organization and studio data |
| `/data/share/` | Per-profile sharing log |
| `/data/integrations/` | Integration credentials |
| `/data/state-<profile>.json`, `/data/watch-<profile>.json` | Per-profile sync state |
| `/data/options.json` | App options managed by the Supervisor |

`/data` survives restarts, updates, and reboots. **Uninstalling the app deletes it.**
Create a backup before uninstalling:

1. Go to **Settings → System → Backups → Create backup**.
2. Choose a partial backup and select **OpenGym**, or make a full backup.
3. After reinstalling, restore that backup.

The database is written atomically and keeps the previous version as `db.json.bak`, and uploads
are written as complete files. Home Assistant therefore takes a hot backup of `/data` while the
app keeps running; no stop is needed.

## Coach

The optional AI Coach is available. Enable it in **Settings → Account → Admin dashboard →
AI Coach**: choose a provider, paste its API key (or the endpoint URL for a model on your
own network), run **Test the Coach**, then switch the card on. Each person then opens
**Plan → Coach** and accepts the consent screen before the first question.

These providers run over plain HTTPS inside this image and need no extra runtime:

- Anthropic, OpenAI, Gemini and OpenRouter API keys
- Any OpenAI-compatible endpoint, such as Ollama or LM Studio on your network
- The ChatGPT plan provider is a preview and stays off in this image

**Not supported: the Claude (Anthropic) Agent SDK and Codex (OpenAI) CLI providers.** They
require the upstream `coach` image target, which adds the Agent SDK and Codex CLI runtimes,
`bubblewrap`, a dedicated unprivileged `coach` user, and a persistent `/coach-auth` directory
for their login caches. This app packages the regular API image and will not add that runtime.
The provider chips stay visible; testing or using one reports that the runtime is unavailable.
Use an API key for Anthropic, OpenAI or Gemini, or an OpenAI-compatible endpoint instead.

Provider credentials are encrypted in `/data/coach.json` and therefore travel with Home
Assistant backups, like the rest of the app data. A local endpoint without a key stores no
credential. Upstream documentation: [docs/AI_COACH.md](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md).

The admin dashboard needs an admin. If no profile has it, copy your Account ID from
**Settings → Account → Account ID**, put it in the `admin_uids` option, and restart the app.

## Exercise media licence

The exercise stills and animations shipped with the web frontend are licensed to OpenGym by Gym
visual and are **not** covered by the AGPL. This app is a non-commercial packaging and keeps the
unmodified 180×180 px media with the upstream notice, which ships in the image at
`/exercise-media/NOTICE.md`. Do not copy the media out of the image, hotlink it, or use it to
train an AI system. Full text: [MEDIA-NOTICE.md](MEDIA-NOTICE.md).

## Security

The app does not use privileged mode, host networking, or the Docker socket. Only the Home Assistant SSL folder is mapped, read-only.

No custom AppArmor profile is shipped. On Home Assistant OS and Supervised installs the container runs under Docker's default AppArmor profile, the same posture as the official apps. Container installs follow the host's Docker configuration.

## Versioning

The app version mirrors the upstream OpenGym release with a fourth component for the
packaging revision. `1.4.6.1` is upstream OpenGym 1.4.6, packaging revision 1. Increase
the fourth component (`1.4.6.2`, ...) for Home Assistant-only fixes, and change the first
three when packaging a new upstream release.

## Support

Report packaging issues at
[github.com/giannello/opengym-ha/issues](https://github.com/giannello/opengym-ha/issues).
Report upstream OpenGym bugs at
[github.com/DuarteSantos8/openGym/issues](https://github.com/DuarteSantos8/openGym/issues).

## License

The app's own packaging code is licensed under the
[GNU Affero General Public License v3.0 or later](https://github.com/giannello/opengym-ha/blob/main/LICENSE).
OpenGym itself is also AGPL-3.0-or-later, but the Gym visual exercise media shipped with it are
not; see [MEDIA-NOTICE.md](MEDIA-NOTICE.md).
