# Home Assistant Add-on: OpenGym

OpenGym runs both the API and nginx in one container under S6 overlay. Access via Home Assistant ingress.

## Configuration

| Option | Type | Required | Default | Description |
|---|---|---|---|---|
| `log_level` | str | No | `info` | Log verbosity |
| `rp_id` | str | Yes | `homeassistant.local` | Bare hostname for passkeys |
| `origin` | str | Yes | `http://homeassistant.local:8123` | Full origin browser uses |
| `rp_name` | str | No | `OpenGym` | Passkey display name |
| `first_user_admin` | bool | No | `false` | First profile becomes admin |
| `password_login` | bool | No | `true` | Allow password sign-in |
| `invite_only` | bool | No | `false` | Require invite code |
| `allow_guest` | bool | No | `true` | Allow guest access |
| `default_lang` | str | No | empty | Default UI language |
| `ssl` | bool | No | `false` | Terminate TLS in nginx for the direct port |
| `certfile` | str | No | `fullchain.pem` | Certificate in `/ssl` (when `ssl: true`) |
| `keyfile` | str | No | `privkey.pem` | Private key in `/ssl` (when `ssl: true`) |

## Ingress

Accessible from the HA sidebar. nginx proxies requests to the API on `localhost:3000`.

## Direct access (port 3005)

Publish container port `3005/tcp` in the add-on **Network** settings to expose the web UI and API to clients that are not behind Home Assistant ingress (for example the mobile app, or a reverse proxy on your LAN).

- With `ssl: false` (default), nginx serves plain HTTP on 3005. Put it behind a TLS-terminating reverse proxy before exposing it to the public internet.
- With `ssl: true`, nginx terminates TLS itself using `certfile`/`keyfile` from Home Assistant's `/ssl` directory.

For passkey (WebAuthn) sign-in the `rp_id` and `origin` options must match the public address clients use.

## License

Licensed under the [GNU Affero General Public License v3.0 or later](https://github.com/giannello/app-opengym/blob/main/LICENSE).
