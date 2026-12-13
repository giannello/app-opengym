// Minimal Supervisor API stand-in for the CI smoke test.
//
// Modern bashio reads app options from the Supervisor over HTTP instead of
// /data/options.json. Outside Home Assistant that endpoint does not exist, so
// the container would stop with "Unknown log_level". Answer every request with
// the same options payload; the app only needs /addons/self/options/config.
const http = require("http");

const data = {
  log_level: "debug",
  rp_id: "localhost",
  origin: "http://localhost:8123",
  rp_name: "OpenGym",
  first_user_admin: false,
  password_login: true,
  invite_only: false,
  allow_guest: true,
  default_lang: "",
  ssl: false,
  certfile: "fullchain.pem",
  keyfile: "privkey.pem",
};

const body = JSON.stringify({ result: "ok", data });

http
  .createServer((request, response) => {
    response.writeHead(200, {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(body),
    });
    response.end(body);
  })
  .listen(80, "127.0.0.1");
