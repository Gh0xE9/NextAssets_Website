# Changelog

This page records the product capabilities described on this site, matching what the current self-hosted source already exposes in the UI. The product repository is tagged v0.0.3. A public GitHub mirror may lag the latest source; treat the latest source as the reference.

## 2026-12-01 (v0.0.3)

- New **Detection rules** page: a user fingerprint library (header / body / title / favicon-hash AND conditions, version extraction, YAML / JSON bulk import, offline testing) and a Nuclei template library (multi-document import, content dedupe, enable / disable, 768 KB task bundle cap).
- The engine list expands to `nextassets,fscan,nuclei`: Nuclei templates ride the task payload to the node, hits land in the Vulnerability Center linked to assets; the node image bundles the nuclei binary.
- Subdomain brute force becomes a task option: a built-in ~100k dictionary with cancellation, wildcard-DNS filtering, custom words and a size cap; discovered subdomains join the same scan.
- The Asset Center gains **Import results**: plain lines, fscan text, Nuclei JSONL and nmap XML are auto-detected, archived under the project, with one-click rescan.
- New **Enterprise intel** page with Qichacha / Tianyancha open-platform access: ICP filing lookup (domains compared against the Asset Center, one-click dispatch) and the equity penetration graph; billed providers get a 24-hour cache and a query history.
- The AI assistant gains nine tools (fingerprint library, Nuclei templates, result import and more), and Markdown tables in assistant replies now render correctly.
- Weak-credential passwords are no longer masked; findings record and display them exactly as found.

## 2026-12-01

- A scan task can now run the NextAssets and fscan engines together against the same targets, merging results onto the same assets. The wizard explains what each engine writes. A dedicated NextAssets POC scanning module remains planned for a later release; the Lite fscan engine already has an on/off POC option.
- Task Center can delete dispatched scan tasks, including in batch: a running task is cancelled first, then deleted, and discovered assets stay in Asset Center. Long names and target lists are truncated, with the full text on hover.
- Documentation now matches the current console: passive mapping, scan strategies and scheduled scans, asset-change comparison, exposure monitoring, notification events, multi-user access, and first-run `.env` generation.
- `./scripts/up.sh` / `make env` / `gen-env.sh` generate random secrets and NATS keys only when `.env` is missing; an existing file is never overwritten. Plain `docker compose up` still needs a prepared `.env`.
- Asset Center links vulnerabilities to each asset and can export every matching row; node batch-delete can force-remove a busy node and requeue unfinished work.
- Home and the new console pages were recaptured from the current UI. The promo film is still not committed to git.

## 2026-11-30

- The homepage uses a wider layout, the product logo, a film poster (and an optional player), and an animation of how mapping results return to the console.
- Walkthrough screenshots from the authorized `gh0xe9.top` cloud scan on the same day replace outdated UI images, and the guides add more step-by-step operations.
- New documentation: Tencent Cloud node dispatch (including the image download URL and the node connect address), forwarding NATS with frp v0.72.0, Asset Center column picking and counts, the auto-scaling policy, and list multi-select with multi-value filters.
- The deploy guide at the time still said `.env` had to be copied from `.env.example` before `docker compose up`. Automatic generation is documented as current behaviour as of 2026-12-01.
- The product itself gained, in the same period: a viewport-adaptive console, compact asset tables with a column picker, cloud nodes that load a scanner image from an archive URL, an auto-scaling policy (off by default; new nodes resume interrupted tasks), and batch actions on lists.

## Capabilities covered by the current documentation

- Lite self-hosted deploy: build images from source, start PostgreSQL, Redis, NATS and the platform with `docker compose`, then attach scanner nodes from the UI.
- Chinese and English UI, switchable on the sign-in page and in the header; backend, scanner and startup logs in English.
- Projects, tasks, targets and Asset Center; targets can be sliced across online nodes.
- Per-node NATS credentials and isolated subjects; the token is shown only once.
- Dispatch of scanner nodes in a Tencent Cloud account you own; frp can publish NATS when the platform has no public ingress.
- Auto-scaling policy (off by default): keep a min/max pool of cloud scanners, and resume interrupted tasks from a checkpoint on new nodes.
- Compact Asset Center rows, a column picker, and per-asset counts for sensitive findings, APIs, URLs and JavaScript files.
- Multi-select, Shift-click ranges, batch actions, and multi-value filters.
- Pause, resume from a checkpoint, retry on failure, and continue after a node interruption.
- Asset detail tabs for directory probing, the same-origin crawler, CORS, Source Map, fingerprints and certificates.
- First-run `./scripts/up.sh` or `make env` generates secrets when `.env` is missing; an existing file is left untouched.
- Passive mapping: FOFA / Hunter / Quake count-then-pull, with import or direct dispatch into the existing scan pipeline.
- Scan strategy templates and timezone-aware cron or interval schedules.
- Asset-change comparison; exposure monitoring of certificate expiry and watched ports from the inventory, with no extra public probes.
- Notification events for task completed or failed, node offline, new risk, certificate expiry, critical ports, and asset changes; channels can be tested individually.
- Multi-user access with administrator, read-only and project-member roles; the existing `admin` account cannot be locked out.
- Official MCP interface: `/mcp` on the same UI port (Streamable HTTP), with revocable personal tokens issued in Settings, the same RBAC as the console, and no secrets in tool results.
- Vulnerabilities linked to assets; full filtered export of assets, tasks and projects.
- Scheduled project rescans and change history; DingTalk, Feishu, WeCom and generic webhook notifications.
- Excel / PDF export of a project or a task, with the report language following the UI.
- AWS asset source: official AWS SDK for Go v2, read-only Describe APIs for EC2 and Elastic IPs, masked credentials, encrypted at rest when a master key is set. AWS scanner-node dispatch is not documented as a finished walkthrough.

## This site

- 2026-12-01: MCP interface guide added, covering token issuance, client connection, and how administrator / read-only / project-member roles apply to tool calls.
- 2026-12-01: Guides added for passive mapping, scan strategies, asset changes, exposure monitoring, notifications and users, and first-run `.env` generation corrected to match the product.
- 2026-11-30: Wider homepage, mapping animation and demo stills, with guides updated from the same day’s real operations.
- 2026-11-30: First release of the Chinese and English product site, with features, lifecycle screenshots, Lite deploy, AWS and system configuration.
