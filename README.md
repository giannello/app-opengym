# OpenGym App

Home Assistant app that runs the self-hosted [OpenGym](https://github.com/DuarteSantos8/openGym)
gym & body-weight tracker in a single container.

This app bundles both the API backend and the nginx frontend, and exposes the web
interface through Home Assistant **ingress**.

[![Open your Home Assistant instance and show the app repository.](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fgiannello%2Fopengym-ha)

## Installation

1. In Home Assistant, go to **Settings → Apps → Install app → ⋮ → Repositories**.
2. Add `https://github.com/giannello/opengym-ha`.
3. Install **OpenGym**.
4. Configure `rp_id` and `origin` to match the URL/hostname you use to reach Home Assistant.
5. Start the app and open it from the sidebar.

> [!IMPORTANT]
> Passkeys (WebAuthn) only work over HTTPS (or `localhost`). If Home Assistant is reached
> over plain `http://` on your LAN, enable **password sign-in** in the configuration so people
> can still log in.

## Your data

Workouts, profiles, and media are stored in the app's private `/data` folder and are
included in Home Assistant backups. They survive restarts and updates, but **uninstalling
the app deletes them** — create a backup first. See the
[app documentation](opengym/DOCS.md#data-and-backups) for the files involved and how to
restore them.

## Versioning

The app version mirrors the upstream OpenGym release with a fourth component for our own
packaging revision: `1.4.6.1` is upstream OpenGym 1.4.6 plus packaging revision 1. Increase
the fourth component (`1.4.6.2`, `1.4.6.3`, ...) for Home Assistant-only fixes; change the
first three components when packaging a new upstream release.

## License

This app repository is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE).
It packages the upstream [OpenGym](https://github.com/DuarteSantos8/openGym) project, which is also
AGPL-3.0, but the Gym visual exercise stills and animations bundled with it are not covered by the
AGPL. See [opengym/MEDIA-NOTICE.md](opengym/MEDIA-NOTICE.md).
