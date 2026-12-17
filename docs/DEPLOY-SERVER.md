# Deploying the sync server

One Java process and one SQLite file, next to the web app on the personal
server. The app expects it at `https://cramagotchi-api.arch-box.net`; another
address is one line in `cramagotchi/shared-app/src/app/server-url.ts`.

## 1. Build (needs JDK 21)

```bash
cd cramagotchi
./gradlew :server:installDist      # → server/build/install/server
```

Copy that folder to `/opt/cramagotchi`. Do not run it from the build folder: the
next build would replace files in use.

## 2. Settings

| Variable | Value | If unset |
|---|---|---|
| `DB_PATH` | `/var/lib/cramagotchi/cramagotchi.db` | `cramagotchi.db` in the working directory |
| `CLIENT_IP_HEADER` | `CF-Connecting-IP` behind Cloudflare | everyone behind the proxy shares one login limit |
| `PORT` | `8080` | `8080` |

The folder of `DB_PATH` must exist and be writable. Tables are created on start.

## 3. Service: `/etc/systemd/system/cramagotchi.service`

```ini
[Unit]
Description=Cramagotchi sync server
After=network.target

[Service]
DynamicUser=yes
StateDirectory=cramagotchi
Environment=DB_PATH=/var/lib/cramagotchi/cramagotchi.db
Environment=CLIENT_IP_HEADER=CF-Connecting-IP
Environment=PORT=8080
ExecStart=/opt/cramagotchi/bin/server
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now cramagotchi
```

`StateDirectory` creates `/var/lib/cramagotchi` for the service.

## 4. Public address

Route `cramagotchi-api.arch-box.net` to port 8080 with a Cloudflare Tunnel or
the reverse proxy.

- **Block port 8080 from the internet.** The server trusts `CLIENT_IP_HEADER`,
  so a direct visitor could fake an address and dodge the login limit.
- Allow WebSockets. nginx needs `proxy_http_version 1.1` and the
  `Upgrade`/`Connection` headers.
- Keep query strings of `/sync/ws` out of access logs: they hold login tokens.

## 5. Check

```bash
curl -i https://cramagotchi-api.arch-box.net/players/X     # 404 = the server answers
```

Then release the app, create an account, sign in on a second device and check
that both show LIVE. Server first, app second: until the server answers, the app
works but stays OFFLINE.

## Backups

Never copy the `.db` file while the server runs; recent writes are in a separate
`-wal` file. Use SQLite's own backup, for example daily from cron:

```bash
sqlite3 /var/lib/cramagotchi/cramagotchi.db ".backup '/var/backups/cramagotchi.db'"
```

## Limits

10 logins a minute and 20 sign-ups an hour per client address (`Application.kt`).
A whole class on one school network counts as one address.
