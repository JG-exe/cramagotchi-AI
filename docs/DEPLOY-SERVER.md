# Deploying the sync server

One Java process and one SQLite file, next to the web app on the personal
server (Arch Linux). The app expects it at `https://cramagotchi-api.arch-box.net`;
another address is one line in `cramagotchi/shared-app/src/app/server-url.ts`.

## 1. Build and copy

On the development machine (needs JDK 21):

```bash
cd cramagotchi
./gradlew :server:installDist
scp -r server/build/install/server USER@SERVER:cramagotchi-new
```

On the server:

```bash
sudo pacman -Syu --needed jre21-openjdk-headless sqlite
ss -ltn | grep 3015                 # no output = the port is free
sudo mv ~/cramagotchi-new /opt/cramagotchi
sudo chown -R root:root /opt/cramagotchi
sudo chmod +x /opt/cramagotchi/bin/server   # copying from Windows drops this
```

If 3015 is taken, use another `PORT` below and in step 4.

## 2. Settings

| Variable | Value | If unset |
|---|---|---|
| `DB_PATH` | `/var/lib/cramagotchi/cramagotchi.db` | `cramagotchi.db` in the working directory |
| `CLIENT_IP_HEADER` | `CF-Connecting-IP` behind Cloudflare | everyone behind the proxy shares one login limit |
| `PORT` | `3015` | `8080`, the port for local development |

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
Environment=PORT=3015
Environment=JAVA_HOME=/usr/lib/jvm/java-21-openjdk
ExecStart=/opt/cramagotchi/bin/server
Restart=always
# Only this machine may connect, so visitors must come through the proxy.
IPAddressDeny=any
IPAddressAllow=localhost

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now cramagotchi
curl http://localhost:3015/health     # {"status":"ok"} = the server answers
journalctl -u cramagotchi -e                # the log, if it does not
```

`StateDirectory` creates `/var/lib/cramagotchi` for the service.

## 4. Public address

Route `cramagotchi-api.arch-box.net` to `http://localhost:3015` with a Cloudflare
Tunnel or the reverse proxy.

- **Keep port 3015 closed to everyone but the proxy.** The server trusts
  `CLIENT_IP_HEADER`, so a direct visitor could fake an address and dodge the
  login limit. The `IPAddress` lines above do this when the proxy runs on the same
  machine. For a proxy elsewhere or in Docker, also allow its address there.
- Allow WebSockets. nginx needs `proxy_http_version 1.1` and the
  `Upgrade`/`Connection` headers.
- Keep query strings of `/sync/ws` out of access logs: they hold login tokens.

## 5. Check

```bash
curl https://cramagotchi-api.arch-box.net/health     # {"status":"ok"} = the server answers
```

Then release the app, create an account, sign in on a second device and check
that both show LIVE. Server first, app second: until the server answers, the app
works but stays OFFLINE.

## Updating

Build and copy as in step 1, then swap the folder. The data is elsewhere and stays.

```bash
sudo systemctl stop cramagotchi
sudo rm -rf /opt/cramagotchi
sudo mv ~/cramagotchi-new /opt/cramagotchi
sudo chown -R root:root /opt/cramagotchi
sudo chmod +x /opt/cramagotchi/bin/server
sudo systemctl start cramagotchi
```

## Backups

Never copy the `.db` file while the server runs; recent writes are in a separate
`-wal` file. Use SQLite's own backup. Arch has no cron by default, so this is a
systemd timer: one dated copy a day, kept for 14 days.

`/etc/systemd/system/cramagotchi-backup.service`

```ini
[Service]
Type=oneshot
StateDirectory=cramagotchi-backups
ExecStart=/bin/sh -c 'sqlite3 /var/lib/cramagotchi/cramagotchi.db ".backup /var/lib/cramagotchi-backups/$$(date +%%F).db"'
ExecStart=/usr/bin/find /var/lib/cramagotchi-backups -name '*.db' -mtime +14 -delete
```

`/etc/systemd/system/cramagotchi-backup.timer`

```ini
[Timer]
OnCalendar=daily
Persistent=true

[Install]
WantedBy=timers.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now cramagotchi-backup.timer
sudo systemctl start cramagotchi-backup     # make one now
sudo ls -l /var/lib/cramagotchi-backups
```

These copies are on the same disk. Copy them to another machine as well.

## Limits

10 logins a minute and 20 sign-ups an hour per client address (`Application.kt`).
A whole class on one school network counts as one address.
