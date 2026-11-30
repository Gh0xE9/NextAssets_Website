# Changelog

This page records the product capabilities described on this site — features that are already available in the current self-hosted source and visible in the UI. The product repository is marked v0.0.1. A public GitHub mirror may lag behind the latest source; treat the latest source as the reference for the English interface and the AWS asset source.

## Capabilities covered by this documentation

- Lite self-hosted deployment: images are built from source, `docker compose` starts PostgreSQL, Redis, NATS and the platform, and scanner nodes are connected from the UI.
- Chinese and English UI, switchable on the sign-in page and in the header; backend, scanner and startup logs in English.
- Projects, tasks, targets and the Asset Center; targets can be sliced across online nodes.
- Per-node NATS credentials and isolated subjects; the node token is shown only once.
- Task pause, resume from a checkpoint, failure retry, and automatic resume after a node interruption.
- Asset detail tabs including directory scan, the same-origin crawler, CORS and Source Map.
- Project-level scheduled rescans and change history; DingTalk, Feishu, WeCom and generic webhook notifications.
- Excel / PDF export for a project or a task, with the report language following the UI.
- AWS asset source: official AWS SDK for Go v2, read-only Describe APIs for EC2 and Elastic IP, masked credentials, encrypted at rest when a master key is set.

## This website

- 2026-11-30: Published the Chinese / English product site, with feature documentation, screenshots of the full project lifecycle, the Lite deploy guide, and AWS and system-configuration notes.
