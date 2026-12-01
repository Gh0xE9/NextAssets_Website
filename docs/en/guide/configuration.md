# System configuration

NextAssets is configured in two places: environment variables used at deploy time, and business settings stored in the `system_settings` table and edited under System Settings after sign-in.

## Environment variables

The Lite deployment injects these values from `.env`. The product repository includes a complete `.env.example`. On a first run, `./scripts/gen-env.sh` (or `make env` / `./scripts/up.sh`) creates the file only when it is missing; an existing `.env` is never overwritten. See [Lite self-hosted deploy](/en/guide/deploy).

| Variable | Purpose |
| --- | --- |
| `POSTGRES_PASSWORD` / `REDIS_PASSWORD` | Database and Redis passwords |
| `NATS_TOKEN` | Password the platform uses to connect to NATS |
| `NATS_SYS_PASSWORD` | NATS system account password, used to disconnect a node when it is deleted or reset |
| `NATS_CALLOUT_SEED` / `NATS_CALLOUT_ISSUER` | Key pair that signs per-node NATS credentials |
| `ADMIN_USER` / `ADMIN_PASSWORD` | Initial administrator. An empty password is generated on first start |
| `SECRET_KEY` | Master key that encrypts cloud credentials, notification webhooks and related secrets |
| `WEB_BIND` / `WEB_PORT` | Web listener, default `0.0.0.0:18080` |
| `NATS_BIND` / `NATS_PORT` | NATS listener, default `127.0.0.1:14222` |
| `SCANNER_NODE_ID` / `SCANNER_NODE_TOKEN` | ID and token of the local scanner node |
| `NEXTASSETS_PDF_FONT` | Optional. Path to a CJK font file when exporting PDF from a self-built binary |
| `NPM_REGISTRY` / `GOPROXY` | Optional. Package mirrors used while building images |

Back up `SECRET_KEY`. If it is rotated or lost, settings already encrypted in the database cannot be decrypted and must be entered again.

## System Settings page

After sign-in, open System Settings. The groups are as follows.

### Default scan parameters

The new-task wizard starts from the default ports, concurrency and timeout set here. This page also controls how many times a failed task is retried, the backoff, and whether work resumes from a checkpoint when a node is interrupted.

<Shot src="/images/en/lifecycle/settings-retry.png" alt="Default scan parameters" caption="Default scan parameters, including automatic retries and auto-resume." />

### Passive mapping

Store official FOFA, Qianxin Hunter OpenAPI and 360 Quake API credentials for the Passive mapping page. Secrets are write-only and are never echoed. See [Passive mapping](/en/guide/passive).

### Notifications

Configure DingTalk, Feishu, WeCom and a generic webhook, choose the notification language, and select the events to send: task completed or failed, node offline, new risk found, certificate expiring, critical port exposed, and the existing asset-change events. When saving, leave a secret field empty to keep the stored value. Each configured channel can be tested on its own. See [Notifications and users](/en/guide/access).

<Shot src="/images/en/ui/08-notify-settings.png" alt="Notification settings" caption="Notification settings. Secrets are shown only as a masked state." />

### Exposure monitoring

When enabled, the inventory already collected is evaluated at the configured interval for certificate expiry windows and watched ports. Results appear on the Exposure monitoring page. No new public probes are sent. See [Exposure monitoring](/en/guide/monitoring).

### Scanner nodes

Set the NATS connect address used by remote nodes (`platform.public_nats_url`) and the scanner image download URL (`scanner.image_url`). Cloud hosts download that archive and load it after boot. If the platform has no public ingress, the connect address usually points at the port published by frp; see [Remote nodes and frp](/en/guide/frp).

### Cloud nodes

Tencent Cloud and similar accounts are saved here. Secrets are write-only and encrypted at rest when a master key is set. Dispatch, host selection and termination are described in [Cloud node dispatch](/en/guide/cloud). Keeping a pool automatically is described in [Auto-scaling policy](/en/guide/autoscale); that feature is off by default.

### AWS

Configure the read-only EC2 / Elastic IP sync. See [AWS asset source](/en/guide/aws).

### AI assistant

Optional. Pick a provider, fill in an OpenAI-compatible API Base, an API key and a model that supports function calling, turn on **Enable AI assistant**, save, and use **Test connection**. The API key is stored encrypted and never shown again. Once configured, the assistant operates the platform with the signed-in user's permissions. See [AI assistant](/en/guide/ai-assistant).

### AI audit

Administrators only. Lists every tool call the AI assistant made: who, which tool, redacted arguments, how it was gated, and the result.

### Account & security

Account settings, including the admin password. The first sign-in with a generated password forces a password change.

### MCP

Issue a personal access token for the current account so an AI client can connect to `/mcp`. The token is shown once and can be revoked. Permissions match the console role, and tool results never echo secrets. See [MCP interface](/en/guide/mcp).

### Users and permissions

An administrator can create users and assign the administrator, read-only or project-member role. The existing `admin` account cannot be locked out or deleted from the UI. See [Notifications and users](/en/guide/access).

## How secrets are stored

Notification webhooks, signing secrets, cloud-account keys, passive-mapping API keys and similar fields are write-only: when settings are read, the API returns a masked “set” state. When `SECRET_KEY` is present, these values are stored with AES-GCM. Without a master key they are stored in plaintext and a warning is printed at startup.

## Language-related settings

- UI language: follows the browser, or is chosen manually in the header or on the sign-in page (Chinese or English).
- Notification language: set independently under System Settings → Notifications.
- Exported reports: follow the UI language at export time.
- Backend, scanner and startup logs: English.
