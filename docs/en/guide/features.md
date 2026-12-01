# Features

This page describes capabilities that exist in the current self-hosted product and can be used from the UI. It does not document exploits or attack procedures.

## Projects, tasks and assets

Work is organized around a project. A project can contain many scan tasks. Assets discovered by those tasks are deduplicated with an `ip|domain` style key, tagged with their source tasks, and collected in the Asset Center. The project page shows tasks, assets, findings, and Monitoring & changes.

Targets can mix IPs, CIDRs, domains and URLs; the platform detects the type. Large CIDRs and multi-target lists can be round-robin sliced across online nodes.

## Distributed nodes and NATS isolation

Scanner nodes are created on the Nodes page. The node token is shown only once; the platform stores a hash, and a lost token can only be reset. Each node uses its own NATS user (`node-<ID>`), with the node token as the password, and can only access its own task, result, heartbeat and cancel subjects. Deleting a node or resetting its token disconnects it immediately. A node can also be disabled without being deleted. Disabled nodes are not assigned new work (the queue, dispatch and auto-scaling skip them). In-flight dispatched or running tasks finish on that node; pending work is returned to the queue. Enabling the node returns it to the pool. The UI warns if disabling it would leave zero usable nodes. The same enable and disable actions are available over MCP with the same RBAC.

A local node can be started from the compose `scanner` service after the node ID and token are written to `.env`. Remote nodes need a reachable NATS address under System Settings → Scanner nodes, and `NATS_BIND` must listen on an address those nodes can reach.

## Scanning, pause and retry

A task runs until it finishes or is cancelled. It can be paused and resumed from a checkpoint. Failed tasks can be retried automatically, using the attempt count and backoff configured under System Settings → Default scan parameters. If a node goes offline or restarts mid-task, work can resume from the checkpoint on an online node.

The current engines are the NextAssets mapping engine (port and service identification, web probing, screenshots, GeoIP / ASN, plus collection of sensitive information and API / JS endpoints; directory probing and same-origin crawling are optional) and the embedded fscan engine (fingerprinting, plus optional weak-credential and bundled POC checks). A task can run one engine or both at once against the same targets; results merge onto the same assets. fscan hits go to the vulnerability store and do not fill the Sensitive information or API columns in Asset Center. The new-task wizard shows a short remark for what each engine is responsible for. fscan options appear as switches, selects and inputs; you do not assemble a command line. Directory probing uses a small built-in wordlist and is rate limited; the crawler stays same-origin. Enable those checks only on authorized targets. Create-task, templates and schedules expose POC scanning as a first-class option (off by default). When it is on, the bundled fscan check set runs, and weak-credential checks run if that toggle is also on, including in dual-engine tasks. Lite does not ship a separately maintained NextAssets POC pack, and the UI never shows payloads.

## Asset detail

The asset detail page keeps basic inventory, the port response, certificate and HTTP headers, and tabs for API endpoints, sensitive data, JS endpoints, directory scan, crawler, CORS, Source Map, fingerprints and vulnerabilities.

Vulnerability Center (`/vulns`) lists corroborated findings across all assets, such as SSH weak credentials, default logins and bundled POC names, together with severity, asset / IP / port / service, project, source task, time and status. The page supports filters, search, sort and pagination; a row opens the finding or its asset, and results can be exported as CSV without payloads. Weak-credential and unauthenticated-access hits are recorded only when a service fingerprint or an identifying response supports that service. Generic HTTP 200 or empty responses are not stored as default passwords or weak credentials, and exact duplicates on the same asset, port, type and evidence are merged. Asset Center counts and the asset-detail Vulnerabilities tab use the same store. Read-only accounts can view the list; project members only see findings in their projects.

## Passive mapping and scan strategies

Store official FOFA, Qianxin Hunter OpenAPI or 360 Quake credentials under **System Settings → Passive mapping**. On the Passive mapping page, select platforms, enter each vendor’s query syntax, request the match count, then pull a chosen number of assets. You can dispatch a scan from that page or import the job into the new-task wizard. See [Passive mapping](/en/guide/passive).

**Scan strategies** holds built-in and saved templates, plus cron or interval schedules. The new-task wizard can apply a template in one click. See [Scan strategies](/en/guide/schedules).

## Change, monitoring and notifications

**Asset Center → Asset Changes** compares two completed scans and shows added or disappeared assets and port or service changes. The older Monitoring & changes view on a project still records scheduled-rescan results. See [Asset changes](/en/guide/changes).

**Exposure monitoring** evaluates certificate expiry and watched ports from the inventory already collected. It does not send new public probes. See [Exposure monitoring](/en/guide/monitoring).

Notification channels are DingTalk, Feishu, WeCom and a generic webhook, configured under System Settings → Notifications, with a test button on each channel. Wired events include task completed or failed, node offline, new risk found, certificate expiring, critical port exposed, and the existing asset-change events. Webhook URLs and signing secrets are stored as secrets; notification bodies never include secrets. See [Notifications and users](/en/guide/access).

## Export

Asset Center can export every row that matches the current filters as CSV or JSON (up to 50,000 rows), or export a report for the selected assets. A project or a task can still be exported as Excel (`.xlsx`) or PDF. Reports include the asset list, findings and a change summary, and follow the UI language. The platform image ships a CJK font. If you export PDF from a self-built binary, install a TrueType CJK font or point `NEXTASSETS_PDF_FONT` at a `.ttf` / `.ttc` file.

## AWS asset source

The platform uses the official AWS SDK for Go v2 and only calls the read-only APIs `ec2:DescribeRegions`, `ec2:DescribeInstances` and `ec2:DescribeAddresses` to import EC2 instances and Elastic IPs into the Asset Center. Importing does not scan anything. Credentials are stored only in system settings, returned masked by the API, and encrypted with AES-GCM when a master key is set. See [AWS asset source](/en/guide/aws).

## Language

The frontend is available in Chinese and English. It follows the browser language by default and can be switched on the sign-in page or in the header after sign-in. Backend, scanner and startup logs are in English.


## Cloud nodes, frp and auto-scaling

Save a Tencent Cloud account and a scanner image download URL in System Settings, then dispatch hosts from Nodes → Cloud nodes using the live sellable rules. Nodes install and register themselves after boot. If the platform has no public ingress, use frp to publish NATS. See [Cloud node dispatch](/en/guide/cloud) and [Remote nodes and frp](/en/guide/frp).

The auto-scaling policy is off by default. When enabled, it keeps a min/max pool of cloud scanners, and new nodes resume interrupted tasks from their checkpoint. See [Auto-scaling policy](/en/guide/autoscale).

## Asset lists, batch operations and access

Asset Center uses compact rows, a column picker, and per-asset counts for sensitive findings, API endpoints, URLs, JavaScript files and vulnerabilities. Lists support checkboxes, Shift-click ranges and batch actions. Task filters and the new-task node picker accept multiple values. When a node still has unfinished work, you can confirm a force-delete and the work is requeued. See [Asset Center](/en/guide/assets) and [Batch operations](/en/guide/batch).

**System Settings → Users and permissions** provides administrator, read-only and project-member roles. The existing `admin` account cannot be locked out or deleted. See [Notifications and users](/en/guide/access). An official MCP interface lets an AI client perform the same operator actions under that RBAC, including dispatching official scanner nodes. See [MCP interface](/en/guide/mcp).

## Detection rules

The **Detection rules** page (`/rules`) hosts the user fingerprint library and the Nuclei template library: fingerprint rules combine header / body / title / favicon-hash conditions with version extraction and ship with every task; Nuclei templates are imported as multi-document YAML, deduplicated by content, and tasks that select the Nuclei engine carry the enabled templates to the node, with hits landing in the Vulnerability Center linked to assets. Subdomain brute force is a task-wizard switch (~100k dictionary, wildcard filtering, custom words); the Asset Center's import dialog parses fscan text, Nuclei JSONL, nmap XML and plain lines with one-click rescan. See [Detection rules](/en/guide/rules).

## Enterprise intel

The **Enterprise intel** page (`/intel`) connects the Qichacha or Tianyancha open platforms: query ICP filings by company (license number, domains, site name, filing company), compare filed domains against the Asset Center and send them to a scan in one click; the equity penetration graph shows a company's holdings, and clicking a node penetrates that company. Providers bill per query, the same keyword is cached for 24 hours, and every call is recorded. See [Enterprise intel](/en/guide/intel).

## Interface at a glance

<Shot src="/images/capabilities/en-home.png" alt="Console home" caption="Current console home: a single KPI row and a compact status bar. When the AI assistant is off, it is a short banner, not a full column." />

<Shot src="/images/en/ui/03-assets.png" alt="Asset Center" caption="Asset Center after the authorized cloud scan of gh0xe9.top, with the current English UI." />

<Shot src="/images/en/ui/08-notify-settings.png" alt="Notification settings" caption="Notification settings. Channel secrets are shown only as a masked “set” state." />
