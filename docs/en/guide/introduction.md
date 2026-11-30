# Introduction

NextAssets is [Gh0xE9](https://gh0xe9.top)'s self-hosted attack surface management (ASM) and asset-mapping platform. It is meant for inventorying assets on infrastructure you control, organizing distributed mapping tasks, and keeping a durable record of change.

It is not a SAST product, and it is not an automated-attack tool. The platform records assets and mapping results inside a scope you authorize; it does not stand in for unauthorized testing of third-party systems.

The source is published at [GitHub.com/Gh0xE9/NextAssets](https://github.com/Gh0xE9/NextAssets). This site describes the current product, including the Chinese and English interface and the AWS asset source. If a public mirror is a commit behind, treat the product you build from the latest source as the reference.

## What it is for

- Create projects for assets you are authorized to review, and keep IPs, domains, ports and web evidence in one place.
- Connect one or more scanner nodes, slice targets across them, and collect results in a single Asset Center.
- Inspect directory probing, the same-origin crawler, CORS, Source Map and fingerprint data on an asset detail page.
- Schedule rescans, track new ports, title changes, and assets going offline or coming back, and push those events to DingTalk, Feishu, WeCom or a webhook.
- Export a project or a task as Excel or PDF.
- Import EC2 instances and Elastic IPs from AWS as a read-only asset source.
- Dispatch scanner nodes in your own Tencent Cloud account, and use frp when the platform has no public ingress so remote nodes can reach NATS.
- Optionally keep a min/max pool of cloud scanners with an auto-scaling policy (off by default). New nodes resume interrupted tasks from their checkpoint.

## What it is not

- It is not a static application security testing (SAST) product.
- It is not an exploit framework, and this site does not document payloads or attack procedures.
- It does not replace your judgement about scope, authorization and rate. Only scan addresses you own or are authorized to test.

## How the current product is organized

Work is organized as **project → task → asset**. The platform is a Go backend with an embedded frontend. It dispatches tasks, aggregates results, stores settings and builds reports. Scanner nodes run separately, receive work over NATS JetStream and return results on their own subjects. Each node is issued its own NATS credentials and can only reach its own task, result, heartbeat and cancel subjects.

<div class="diagram">

![Platform, message bus and scanner nodes](/diagrams/architecture-en.svg)

</div>

The UI is available in Chinese and English. It follows the browser language by default and can be switched in the header or on the sign-in page. Backend, scanner and startup logs are in English. Exported reports follow the UI language; the notification language is set under System Settings → Notifications.

The Lite deployment builds images from source and starts PostgreSQL, Redis, NATS and the platform with `docker compose`. You still prepare `.env` from `.env.example`; automatic generation is a planned follow-up. See [Lite self-hosted deploy](/en/guide/deploy). Cloud nodes, frp and auto-scaling have their own guides.

## About the screenshots

Most walkthrough screenshots come from an authorized mapping on 30 November 2026: two Tencent Cloud 2C2G nodes scanned the team’s own domain `gh0xe9.top`, and results returned to the platform over NATS. Credentials and tokens are redacted.

Some settings and change-monitoring shots still come from a local demo. AWS sync shots use a local moto mock, not a real cloud account. The surrounding text says which is which.

## Use boundary

Use NextAssets only for authorized inventory and mapping, and keep responsibility for the host, any published ports, and secret storage. The web UI listens on `18080` by default; NATS binds to `127.0.0.1` unless you publish it for remote nodes, in which case you should restrict source addresses yourself.
