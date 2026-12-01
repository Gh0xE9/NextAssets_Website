# Lite self-hosted deploy

This guide builds the current platform and scanner nodes from source. The screenshots come from a real local deployment, with the terminal and browser on the same desktop. Passwords, tokens and the account seed are redacted.

Only scan targets you own or are authorized to test. The demo target below is a temporary container on the compose network.

On a fresh host, run `./scripts/up.sh -d`. If `.env` is missing, the script calls `scripts/gen-env.sh` to create random secrets and NATS callout keys from `.env.example`, then starts Compose in the background. `make env` only generates the file; `make up` generates it if needed and then runs `docker compose up` in the foreground (it does not pass `-d`). If `.env` already exists, the generator leaves it untouched.

Plain `docker compose up` still requires a prepared `.env`, because Compose cannot invent those secrets by itself. You can also copy `.env.example` and edit it by hand. To run scanners on cloud hosts, or to reach NATS from behind NAT, continue with [Cloud node dispatch](/en/guide/cloud) and [Remote nodes and frp](/en/guide/frp).

## 0. Prerequisites

- A Linux host with Docker and the Compose v2 plugin (`docker compose version` prints a version), plus `git` and `openssl`.
- Ports: web `18080` (every API requires login); NATS `14222` (bound to `127.0.0.1` by default, and only exposed when remote nodes must connect).
- Building the images needs access to npm and the Go module proxy; set `NPM_REGISTRY` / `GOPROXY` in `.env` if you use mirrors.

<Shot src="/images/en/deploy/01-prerequisites.png" alt="Prerequisites" caption="Checking Docker, Compose, git and openssl before the install." />

## 1. Clone

```bash
git clone https://github.com/Gh0xE9/NextAssets.git
cd NextAssets
```

<Shot src="/images/en/deploy/02-clone.png" alt="Clone" caption="Cloning the source. If a public mirror is a commit behind, build from the revision you actually checked out." />

## 2. Configure `.env`

Generate the file once, then build and start (this is also what `./scripts/up.sh` does; pass `-d` to the script for a detached start):

```bash
./scripts/gen-env.sh
# optional: edit ADMIN_PASSWORD, WEB_BIND, NPM_REGISTRY, GOPROXY, …
docker compose --profile agent build
docker compose up -d
```

`gen-env.sh` is a no-op when `.env` already exists. Generating NATS callout keys needs Go once, or a built `backend/nextassets` binary. To fill a copy by hand instead:

```bash
cp .env.example .env
# replace the four infrastructure passwords with long random strings
for k in POSTGRES_PASSWORD REDIS_PASSWORD NATS_TOKEN NATS_SYS_PASSWORD; do
  sed -i "s/^$k=.*/$k=$(openssl rand -hex 24)/" .env
done
# account key for per-node NATS auth (auth callout): line 1 is the seed (SA...), line 2 the public key (A...)
docker run --rm natsio/nats-box nk -gen account -pubout > /tmp/nk.txt
sed -i "s/^NATS_CALLOUT_SEED=.*/NATS_CALLOUT_SEED=$(sed -n 1p /tmp/nk.txt)/; s/^NATS_CALLOUT_ISSUER=.*/NATS_CALLOUT_ISSUER=$(sed -n 2p /tmp/nk.txt)/" .env
rm -f /tmp/nk.txt
# master key that encrypts cloud credentials, the AI key and notification webhooks (back it up; without it saved secrets cannot be decrypted)
sed -i "s/^SECRET_KEY=.*/SECRET_KEY=$(openssl rand -hex 32)/" .env
```

<Shot src="/images/en/deploy/03-env.png" alt="Configure .env" caption="Passwords and seeds in `.env` are redacted. The NATS public key may appear in logs; the seed must stay private." />

| Variable | Purpose |
| --- | --- |
| `POSTGRES_PASSWORD` / `REDIS_PASSWORD` | Database and Redis passwords, required |
| `NATS_TOKEN` | Password the platform itself uses for NATS (NATS user `platform`), required |
| `NATS_SYS_PASSWORD` | NATS system account password, used to disconnect a node when it is deleted or its token is reset, required |
| `NATS_CALLOUT_SEED` / `NATS_CALLOUT_ISSUER` | Signing key for per-node credentials, required. With Go installed you can also run `cd backend && go run . gen-nats-key` |
| `ADMIN_USER` / `ADMIN_PASSWORD` | Admin account. If `ADMIN_PASSWORD` is empty a random password is generated on first start and must be changed at first login |
| `SECRET_KEY` | Master key for encrypting sensitive settings, recommended |
| `WEB_BIND` / `WEB_PORT` | Web listener, default `0.0.0.0:18080`; use `127.0.0.1` for local-only access |
| `NATS_BIND` / `NATS_PORT` | NATS listener, default `127.0.0.1:14222` |
| `SCANNER_NODE_ID` / `SCANNER_NODE_TOKEN` | Credentials of the local scanner node, filled in at step 6 |

## 3. Build the images

All images are built locally from source (`nextassets-platform` contains the frontend and backend, `nextassets-scanner` is the scanner node). Prebuilt Docker Hub images are not required.

```bash
docker compose --profile agent build
docker images | grep nextassets
```

<Shot src="/images/en/deploy/04-build-images.png" alt="Build images" caption="Building the platform and scanner images locally." />

## 4. Start the platform

```bash
docker compose up -d
docker compose ps
```

The platform consists of four services: PostgreSQL 16, Redis 7, NATS 2 (JetStream with per-node auth) and the platform backend. Tables and migrations are created automatically on first start.

<Shot src="/images/en/deploy/05-compose-up.png" alt="Start" caption="The four platform services after `docker compose up -d`." />

## 5. First login and password change

With `ADMIN_PASSWORD` empty, the initial password is printed only in the backend log of the first start:

```bash
docker compose logs backend | grep -A2 "admin account initialized"
```

<Shot src="/images/en/deploy/06-admin-password-log.png" alt="Initial password in the log" caption="The initial password appears only in the first initialization log and is redacted here." />

Open `http://<server IP>:18080` and sign in as `admin` with the initial password:

<Shot src="/images/en/deploy/07-login.png" alt="Sign-in" caption="Signing in with the initial admin account." />

After signing in with the generated password, a change-password dialog is required before the rest of the UI can be used:

<div class="na-shot-grid">
<figure>

![Forced password change](/images/en/deploy/08-force-change-password.png)

<figcaption>Forced admin password change</figcaption>
</figure>
<figure>

![Dashboard](/images/en/deploy/09-dashboard.png)

<figcaption>Dashboard after the password has been changed</figcaption>
</figure>
</div>

## 6. Add and connect a scanner node

1. On the Nodes page, add a node, enter a name, and create it to generate the connect command.

   <Shot src="/images/en/deploy/10-node-create.png" alt="Add node" caption="Creating a scanner node." />

2. The dialog shows the node ID, the node token and the start command. **The token is shown only once**; the platform stores only its hash, and a lost token can be reset from the node actions. Each node uses its own NATS credentials and can only access its own subjects. Deleting a node or resetting its token disconnects it immediately.

   <Shot src="/images/en/deploy/11-node-connect-info.png" alt="Connect information" caption="The node token is redacted in this screenshot." />

3. **Local node** (same machine as the platform, over the compose network): put the node ID and token into `.env` and start the `scanner` service.

   ```bash
   # .env
   SCANNER_NODE_ID=<node ID from the dialog>
   SCANNER_NODE_TOKEN=<token from the dialog>

   docker compose --profile agent up -d scanner
   docker compose logs scanner | tail
   ```

   The node is connected once the log shows it connected to NATS and subscribed to `scan.tasks.<ID>`:

   <Shot src="/images/en/deploy/12-scanner-up.png" alt="Start the local node" caption="The local scanner has connected to NATS." />

   Back on the Nodes page the node is online:

   <Shot src="/images/en/deploy/13-node-online.png" alt="Node online" caption="The node is shown as online." />

4. **Remote nodes**: set the node connect address under System Settings → Scanner nodes (for example `nats://<platform public IP>:14222`), change `NATS_BIND` to `0.0.0.0` in `.env`, run `docker compose up -d nats`, and allow only the scanner IPs in your firewall. Then run the Docker or binary start command from the dialog on the scanning machine.

**GeoLite2**: because of the MaxMind EULA, GeoLite2-City.mmdb / GeoLite2-ASN.mmdb are not distributed with the repository. For ASN and geolocation data, download them yourself and place them in `./scanner/mmdb/` (mounted read-only at `/app/mmdb` in the scanner container). Scanning works without them.

## 7. First project and scan

> Only scan targets you own or are authorized to test. The demo target below is a temporary nginx container on the compose network.

```bash
docker run -d --name demo-web --network nextassets_default nginx:alpine
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' demo-web
```

<Shot src="/images/en/deploy/14-demo-target.png" alt="Demo target" caption="Starting a temporary demo site on the compose network and reading its container IP." />

1. Projects → New project.

   <Shot src="/images/en/deploy/15-project-create.png" alt="New project" caption="Creating a project." />

2. Open the project and create a task. Step 1: paste targets (IPs, CIDRs, domains and URLs can be mixed and are detected automatically):

   <Shot src="/images/en/deploy/16-task-targets.png" alt="Targets" caption="Adding scan targets." />

3. Step 2: engine and parameters. The NextAssets engine can also take screenshots, run directory probing (a small built-in wordlist, rate limited) and a same-origin crawler:

   <Shot src="/images/en/deploy/17-task-params.png" alt="Parameters" caption="Choosing the engine and parameters." />

4. Step 3: review the summary and dispatch:

   <Shot src="/images/en/deploy/18-task-confirm.png" alt="Confirm" caption="Dispatching the task after reviewing the summary." />

5. When the task finishes, results are on the project, task detail and asset detail pages. Tasks can be paused, resumed from a checkpoint and retried on failure. The project page can export Excel / PDF reports, and Monitoring & changes can enable scheduled rescans and notifications.

   <Shot src="/images/en/deploy/19-project-tasks.png" alt="Project tasks" caption="Tasks on the project page." />

   <Shot src="/images/en/deploy/20-task-detail.png" alt="Task detail" caption="Task detail." />

   <Shot src="/images/en/deploy/21-asset-detail.png" alt="Asset detail" caption="Asset detail." />

## 8. Troubleshooting

```bash
docker compose --profile agent ps -a                      # service status
docker compose exec -T backend wget -qO- http://nats:8222/healthz
docker compose logs --tail 50 backend                     # platform log
docker compose logs --tail 50 scanner                     # node log
```

<Shot src="/images/en/deploy/22-troubleshooting.png" alt="Troubleshooting" caption="Checking service status and recent logs." />

- **`docker compose` says a variable must be set in `.env`**: that variable is empty; go back to step 2.
- **`backend` keeps restarting with `Redis connection failed: … i/o timeout` (or a NATS timeout)**: containers cannot reach each other, usually because the host firewall blocks forwarding on the Docker bridge. Check `iptables -S FORWARD` (and `iptables-legacy -S FORWARD`) for a default DROP policy, allow forwarding for the Docker bridges (`br-*`) and restart.
- **The build fails at `pnpm install` with `ERR_PNPM_LOCKFILE_CONFIG_MISMATCH`**: the checkout is outdated; update it and rebuild.
- **A node stays "Not connected"**: check `docker compose logs scanner`. `Authorization Violation` means the ID or token is wrong (the token is shown once; reset it from the node actions, update `.env` and run `docker compose --profile agent up -d scanner`). For remote nodes also check the connect address, `NATS_BIND` and the firewall.
- **Lost the initial password**: it appears only once in the log of the first initialization. If there is no data yet, `docker compose down -v` removes the volumes and `up -d` initializes again (this deletes all data).
- **PDF reports fail**: the platform image ships a CJK font; when running a self-built binary, install a TrueType CJK font such as `wqy-zenhei` or point `NEXTASSETS_PDF_FONT` to a `.ttf` / `.ttc` file.
- **Upgrade**: `git pull && docker compose --profile agent build && docker compose --profile agent up -d`.

Business settings live in the `system_settings` table and are edited on the System Settings page. See [System configuration](/en/guide/configuration).
