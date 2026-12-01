# UI and lifecycle

This page follows a complete mapping in the current UI. The main walkthrough screenshots come from an authorized scan on 30 November 2026 (Japan Standard Time): two Tencent Cloud 2C2G nodes mapped the team’s own domain `gh0xe9.top`, and results returned to the platform. Passwords and tokens are redacted.

Change monitoring, notifications and AWS sync still use a local demo or a local moto mock where noted. A finer account of dispatch and termination is in [Cloud node dispatch](/en/guide/cloud).

<div class="diagram">

![From a new project to a closed loop](/diagrams/lifecycle-en.svg)

</div>

## 1. Sign-in and language

The UI is available in Chinese and English and can be switched on the sign-in page or in the header after sign-in. Backend and startup logs are in English.

<div class="na-shot-grid">
<figure>

![Sign-in page](/images/en/ui/01-login.png)

<figcaption>Sign-in page</figcaption>
</figure>
<figure>

![Language switch](/images/en/ui/11-language-switch.png)

<figcaption>Switching the UI language in the header</figcaption>
</figure>
</div>

## 2. Dashboard

The home page uses a single KPI row for projects, tasks, assets, online nodes, fingerprints and risks, with a compact status bar underneath for running, queued and newly added items. Timestamps follow the local timezone. When the AI assistant is off, it appears as a short banner rather than a full column.

<Shot src="/images/live/20-home-dashboard-en.png" alt="Dashboard" caption="Current console home. Asset totals come from the authorized scan of gh0xe9.top; the layout matches the current UI." />

## 3. Connect scanner nodes

A local Compose scanner can be attached with a one-time token; see [Lite self-hosted deploy](/en/guide/deploy). To run nodes in the cloud, set the connect address and the image download URL, then dispatch a sellable host rule. This walkthrough used Tencent Cloud 2C2G.

<Shot src="/images/live/03-settings-scanner-node-connect-address.png" alt="Node connect address" caption="NATS connect address used by remote nodes." />

<Shot src="/images/live/04-cloud-node-dispatch-form-2c2g.png" alt="Cloud dispatch" caption="Dispatch with an account, the 2C2G rule and a count of two." />

<Shot src="/images/live/07-nodes-cloud-nodes-online-en.png" alt="Cloud nodes online" caption="Both cloud nodes have registered and are online." />

A pool of nodes can also be kept by an [auto-scaling policy](/en/guide/autoscale), which is off by default.

## 4. Add targets and dispatch a scan

Create a task in a project: paste authorized targets, choose engines and parameters, then confirm. You can pick one or more online nodes, or leave the picker empty for automatic assignment; see [Batch operations](/en/guide/batch).

<Shot src="/images/live/09-task-wizard-step1-target.png" alt="Targets" caption="Authorized targets. This walkthrough used gh0xe9.top." />

<Shot src="/images/live/10-task-wizard-step2-params.png" alt="Parameters" caption="Port range, timeout, directory probing and crawler." />

<Shot src="/images/live/11-task-wizard-step3-confirm.png" alt="Confirm dispatch" caption="Confirm the name, nodes and project, then dispatch." />

## 5. Task execution and results

Task detail shows progress, discovered assets and the log. A task can be paused and resumed from a checkpoint, and failed work can be retried from System Settings. If a node drops out, another online node can continue the work.

<Shot src="/images/live/13-task-list-running.png" alt="Tasks running" caption="Task Center while cloud-node tasks are running." />

<Shot src="/images/live/14-task-detail-running.png" alt="Task detail while running" caption="Progress on the task detail page." />

<Shot src="/images/live/15-task-detail-completed-en.png" alt="Completed task" caption="The task completed and results returned." />

<Shot src="/images/live/16-task-logs.png" alt="Task log" caption="Resolved addresses and open ports in the log." />

<Shot src="/images/en/lifecycle/settings-retry.png" alt="Retry and auto-resume settings" caption="Automatic retry and resume after an interruption, in System Settings. This settings shot is from a local demo." />

## 6. Review assets

Asset Center uses compact rows and can show counts for sensitive findings, APIs, URLs and JavaScript files. Columns are configurable; see [Asset Center](/en/guide/assets).

<Shot src="/images/live/18-asset-center-en.png" alt="Asset Center" caption="Mapping results in Asset Center." />

<Shot src="/images/live/17-project-detail-tasks.png" alt="Project detail" caption="Tasks and asset counts on the project page." />

<div class="na-shot-grid">
<figure>

![HTTPS detail](/images/live/19-asset-detail-https-443-en.png)

<figcaption>Asset detail: headers on port 443</figcaption>
</figure>
<figure>

![Fingerprint](/images/live/19a-asset-detail-fingerprint-tab.png)

<figcaption>Fingerprint tab</figcaption>
</figure>
<figure>

![Crawler](/images/live/19b-asset-detail-crawler-tab.png)

<figcaption>Crawler tab</figcaption>
</figure>
<figure>

![Certificate](/images/live/19c-asset-detail-certificate.png)

<figcaption>Certificate tab</figcaption>
</figure>
</div>

The following tab examples come from a local demo site and explain the UI; they are not a tutorial for testing third-party systems:

<div class="na-shot-grid">
<figure>

![Directory probing](/images/zh/lifecycle/dirscan.png)

<figcaption>Directory probing tab (local demo, Chinese UI)</figcaption>
</figure>
<figure>

![CORS](/images/zh/lifecycle/cors.png)

<figcaption>CORS tab (local demo, Chinese UI)</figcaption>
</figure>
</div>

## 7. Change monitoring

Enable scheduled rescans on a project’s Monitoring & changes tab. After a rescan the platform records new ports, title changes, and assets going offline or coming back. The two shots below are from a local demo.

<Shot src="/images/zh/lifecycle/monitor-config.png" alt="Scheduled rescan configuration" caption="Scheduled rescans configured for local demo addresses (Chinese UI)." />

<Shot src="/images/en/ui/06-project-monitor.png" alt="Change history" caption="Change history on a project." />

## 8. Notifications

Changes can be pushed to DingTalk, Feishu, WeCom or a generic webhook. Secrets are shown only in a masked state. This shot is from a local demo.

<Shot src="/images/en/ui/08-notify-settings.png" alt="Notification settings" caption="Notification channels and language. Secrets are redacted." />

## 9. Export reports

A project or a task can be exported as Excel or PDF. The report language follows the current UI language.

<Shot src="/images/live/21-report-export-menu.png" alt="Export menu" caption="Choose Excel or PDF export." />

<Shot src="/images/live/22-report-export-done.png" alt="Export finished" caption="A PDF report has been exported." />

## 10. Sync AWS assets

The AWS source writes EC2 instances and Elastic IPs into Asset Center with read-only APIs. The custom endpoint in these screenshots is a moto mock on `127.0.0.1:4566`, not a real AWS account.

<div class="na-shot-grid">
<figure>

![AWS settings](/images/en/ui/09-aws-settings.png)

<figcaption>Test connection and sync now. Credentials are redacted; the endpoint points at the local mock.</figcaption>
</figure>
<figure>

![Synced AWS assets](/images/en/ui/10-aws-assets.png)

<figcaption>Synced AWS assets appear in Asset Center, tagged aws / ec2 / eip.</figcaption>
</figure>
</div>

Configuration details are in [AWS asset source](/en/guide/aws).

## 11. Terminate cloud hosts when finished

Cloud hosts are billed while they run. Terminate them when the scan or verification is done.

<Shot src="/images/live/23-cloud-node-terminate-confirm.png" alt="Terminate confirmation" caption="Confirmation before terminating cloud nodes." />

<Shot src="/images/live/25-cloud-instances-after-termination.png" alt="Empty instance list" caption="The cloud instance list is empty after termination." />

## 12. Later console pages

After the cloud walkthrough, these pages cover day-to-day operations. Each has its own guide:

- [Passive mapping](/en/guide/passive) — query a FOFA / Hunter / Quake match count, pull assets, and dispatch a scan.
- [Scan strategies](/en/guide/schedules) — templates and scheduled scans.
- [Asset changes](/en/guide/changes) — compare two scans for additions, removals and port changes.
- [Exposure monitoring](/en/guide/monitoring) — certificate expiry and watched ports from the existing inventory.
- [Notifications and users](/en/guide/access) — channels, events and multi-user access.

## AI-assisted dispatch and detection rules (December 2026)

Describe a job in one sentence; the assistant creates the project, dispatches the dual-engine scan and reports back the task number.

<Shot src="/images/zh/ai/08-ai-dispatch.png" alt="AI dispatching a scan" caption="One sentence creates the project and dispatches a dual-engine scan; the AI reports the task number." />

When the scan finishes, ask for the outcome and the assistant summarizes every host and finding, including the captured weak-credential evidence.

<Shot src="/images/zh/ai/09-ai-summary.png" alt="AI summarizing findings" caption="AI summary: hosts, ports, vulnerability names, severity and credentials." />

The Detection rules page keeps the user fingerprint library and the Nuclei template library; enabled content ships with every scan task.

<Shot src="/images/capabilities/zh-rules-fingerprint.png" alt="Fingerprint library" caption="Detection rules → Fingerprints: rule list, bulk import and offline testing." />

<Shot src="/images/capabilities/zh-rules-nuclei.png" alt="Nuclei template library" caption="Detection rules → Nuclei templates: multi-document import and enable / disable." />

The task wizard gains a Nuclei engine checkbox and a subdomain brute-force switch; every hit lands in the Vulnerability Center linked to its asset.

<Shot src="/images/capabilities/zh-task-wizard.png" alt="Task wizard" caption="Task wizard: Nuclei engine and subdomain brute-force switch." />

<Shot src="/images/capabilities/zh-vuln-center.png" alt="Vulnerability Center" caption="Vulnerability Center: hits linked to assets, projects and source tasks." />
