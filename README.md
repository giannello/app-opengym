# OpenGym App

Home Assistant add-on that runs the self-hosted [OpenGym](https://github.com/DuarteSantos8/openGym)
gym & body-weight tracker in a single container.

This add-on bundles both the API backend and the nginx frontend, and exposes the web
interface through Home Assistant **ingress**.

## Installation

1. In Home Assistant, go to **Settings → Add-ons → Add-on Store → ⋮ → Repositories**.
2. Add the URL of this repository.
3. Install **OpenGym**.
4. Configure `rp_id` and `origin` to match the URL/hostname you use to reach Home Assistant.
5. Start the add-on and open it from the sidebar.

> [!IMPORTANT]
> Passkeys (WebAuthn) only work over HTTPS (or `localhost`). If Home Assistant is reached
> over plain `http://` on your LAN, enable **password sign-in** in the configuration so people
> can still log in.
