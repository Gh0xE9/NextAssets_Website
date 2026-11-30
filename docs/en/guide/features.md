# Features

This page describes capabilities that exist in the current self-hosted product and can be used from the UI. It does not document exploits or attack procedures.

## Projects, tasks and assets

Work is organized around a project. A project can contain many scan tasks. Assets discovered by those tasks are deduplicated with an `ip|domain` style key, tagged with their source tasks, and collected in the Asset Center. The project page shows tasks, assets, findings, and Monitoring & changes.

Targets can mix IPs, CIDRs, domains and URLs; the platform detects the type. Large CIDRs and multi-target lists can be round-robin sliced across online nodes.

## Distributed nodes and NATS isolation

Scanner nodes are created on the Nodes page. The node token is shown only once; the platform stores a hash, and a lost token can only be reset. Each node uses its own NATS user (`node-<ID>`), with the node token as the password, and can only access its own task, result, heartbeat and cancel subjects. Deleting a node or resetting its token disconnects it immediately.

A local node can be started from the compose `scanner` service after the node ID and token are written to `.env`. Remote nodes need a reachable NATS address under System Settings → Scanner nodes, and `NATS_BIND` must listen on an address those nodes can reach.

## Scanning, pause and retry

A task runs until it finishes or is cancelled. It can be paused and resumed from a checkpoint. Failed tasks can be retried automatically, using the attempt count and backoff configured under System Settings → Default scan parameters. If a node goes offline or restarts mid-task, work can resume from the checkpoint on an online node.

The current engines are the NextAssets mapping engine (port and service identification, web probing, screenshots, GeoIP / ASN) and the embedded fscan engine (fingerprints, weak-credential and POC hits, selected per task). Directory probing uses a small built-in wordlist and is rate limited; the crawler stays same-origin. Enable those checks only on authorized targets.

## Asset detail

The asset detail page keeps basic inventory, the port response, certificate and HTTP headers, and tabs for API endpoints, sensitive data, JS endpoints, directory scan, crawler, CORS, Source Map and fingerprints. Findings appear on the task detail page with a severity and a link back to the source task.

## Change monitoring and notifications

The Monitoring & changes tab of a project can enable scheduled rescans, with a target list and a port range. After each rescan the platform compares results with the assets already in the project and records new ports, assets that went offline (not found again in that port range), assets that came back online, and title changes.

Notification channels are DingTalk, Feishu, WeCom and a generic webhook, configured under System Settings → Notifications. Webhook URLs and signing secrets are stored as secrets: the API returns a masked status, and values are encrypted at rest when `SECRET_KEY` is set. The notification language can be chosen independently of the UI language.

## Export

A project or a task can be exported as Excel (`.xlsx`) or PDF. Reports include the asset list, findings and a change summary, and follow the UI language. The platform image ships a CJK font. If you export PDF from a self-built binary, install a TrueType CJK font or point `NEXTASSETS_PDF_FONT` at a `.ttf` / `.ttc` file.

## AWS asset source

The platform uses the official AWS SDK for Go v2 and only calls the read-only APIs `ec2:DescribeRegions`, `ec2:DescribeInstances` and `ec2:DescribeAddresses` to import EC2 instances and Elastic IPs into the Asset Center. Importing does not scan anything. Credentials are stored only in system settings, returned masked by the API, and encrypted with AES-GCM when a master key is set. See [AWS asset source](/en/guide/aws).

## Language

The frontend is available in Chinese and English. It follows the browser language by default and can be switched on the sign-in page or in the header after sign-in. Backend, scanner and startup logs are in English.


## Cloud nodes, frp and auto-scaling

Save a Tencent Cloud account and a scanner image download URL in System Settings, then dispatch hosts from Nodes → Cloud nodes using the live sellable rules. Nodes install and register themselves after boot. If the platform has no public ingress, use frp to publish NATS. See [Cloud node dispatch](/en/guide/cloud) and [Remote nodes and frp](/en/guide/frp).

The auto-scaling policy is off by default. When enabled, it keeps a min/max pool of cloud scanners, and new nodes resume interrupted tasks from their checkpoint. See [Auto-scaling policy](/en/guide/autoscale).

## Asset lists and batch operations

Asset Center uses compact rows, a column picker, and per-asset counts for sensitive findings, API endpoints, URLs and JavaScript files. Lists support checkboxes, Shift-click ranges and batch actions. Task filters and the new-task node picker accept multiple values. See [Asset Center](/en/guide/assets) and [Batch operations](/en/guide/batch).

## Interface at a glance

<Shot src="/images/en/ui/03-assets.png" alt="Asset Center" caption="Asset Center after the authorized cloud scan of gh0xe9.top, with the UI in English." />

<Shot src="/images/en/ui/08-notify-settings.png" alt="Notification settings" caption="Notification settings. Channel secrets are shown only as a masked “set” state." />
