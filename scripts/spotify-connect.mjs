// Connects your Spotify account to the Now dashboard: signs you in once and
// saves SPOTIFY_REFRESH_TOKEN to .env. Run with `bun run spotify:connect`.
//
// Before that, create an app at https://developer.spotify.com/dashboard with
// the redirect URI below, and put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET
// in .env.
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";

const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPES = "user-read-currently-playing user-read-recently-played";
const ENV_FILE = ".env";

if (existsSync(ENV_FILE)) process.loadEnvFile?.(ENV_FILE);
const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error(`Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in ${ENV_FILE} first.`);
  process.exit(1);
}

function saveToken(token) {
  const line = `SPOTIFY_REFRESH_TOKEN=${token}`;
  const current = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, "utf8") : "";
  const next = /^SPOTIFY_REFRESH_TOKEN=.*$/m.test(current)
    ? current.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, () => line)
    : `${current}${current && !current.endsWith("\n") ? "\n" : ""}${line}\n`;
  writeFileSync(ENV_FILE, next);
}

const state = randomBytes(16).toString("hex");
const authorize = new URL("https://accounts.spotify.com/authorize");
authorize.search = new URLSearchParams({
  response_type: "code",
  client_id: id,
  scope: SCOPES,
  redirect_uri: REDIRECT_URI,
  state,
}).toString();

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== "/callback") return res.writeHead(404).end();

  const finish = (message, code) => {
    res.writeHead(code ? 400 : 200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(message);
    console.log(message);
    server.close();
    server.closeAllConnections();
    process.exitCode = code;
  };
  const code = url.searchParams.get("code");
  if (!code || url.searchParams.get("state") !== state) {
    return finish(`Spotify said no: ${url.searchParams.get("error") ?? "bad state"}`, 1);
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const body = await response.json().catch(() => ({}));
  if (!body.refresh_token) {
    return finish(`Token request failed: ${response.status} ${body.error ?? ""}`, 1);
  }
  saveToken(body.refresh_token);
  finish(`Connected. SPOTIFY_REFRESH_TOKEN is saved in ${ENV_FILE}; you can close this tab.`, 0);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Open this link and allow access:\n\n${authorize}\n`);
});
