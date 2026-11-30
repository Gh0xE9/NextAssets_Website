# Changelog

This page records the product capabilities described on this site, matching what the current self-hosted source already exposes in the UI. The product repository is tagged v0.0.1. A public GitHub mirror may lag the latest source; treat the latest source as the reference.

## 2026-11-30

- The homepage uses a wider layout, the product logo, a film poster (and an optional player), and an animation of how mapping results return to the console.
- Walkthrough screenshots from the authorized `gh0xe9.top` cloud scan on the same day replace outdated UI images, and the guides add more step-by-step operations.
- New documentation: Tencent Cloud node dispatch (including the image download URL and the node connect address), forwarding NATS with frp v0.72.0, Asset Center column picking and counts, the auto-scaling policy, and list multi-select with multi-value filters.
- The deploy guide now states that `.env` is still copied from `.env.example` before `docker compose up`. Automatic generation is a planned follow-up.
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
- Scheduled project rescans and change history; DingTalk, Feishu, WeCom and generic webhook notifications.
- Excel / PDF export of a project or a task, with the report language following the UI.
- AWS asset source: official AWS SDK for Go v2, read-only Describe APIs for EC2 and Elastic IPs, masked credentials, encrypted at rest when a master key is set.

## This site

- 2026-11-30: Wider homepage, mapping animation and demo stills, with guides updated from the same day’s real operations.
- 2026-11-30: First release of the Chinese and English product site, with features, lifecycle screenshots, Lite deploy, AWS and system configuration.
