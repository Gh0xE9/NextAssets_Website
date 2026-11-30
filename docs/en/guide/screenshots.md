# UI and lifecycle

This page follows the product from a new project through a closed loop. Every screenshot is from a local demo: scan targets are test services on the same machine, and AWS screenshots use a local moto mock endpoint, not a real cloud account. Passwords and tokens are redacted.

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

The dashboard summarizes projects, tasks, assets, online scanners and findings, and provides an entry point for asset search.

<Shot src="/images/en/ui/02-dashboard.png" alt="Dashboard" caption="Dashboard of the local demo, with the UI in English." />

## 3. Create a project and connect a node

Create a project first, then add a scanner node on the Nodes page. The dialog shows the node ID, a one-time token and the start command. Each node uses its own NATS credentials and can only reach its own subjects.

<div class="na-shot-grid">
<figure>

![Create a project](/images/en/deploy/15-project-create.png)

<figcaption>Creating a project</figcaption>
</figure>
<figure>

![Add a node](/images/en/deploy/10-node-create.png)

<figcaption>Adding a scanner node</figcaption>
</figure>
</div>

<Shot src="/images/en/deploy/11-node-connect-info.png" alt="Node connect information" caption="The node token is shown only once and is redacted here. The platform stores only a hash." />

<Shot src="/images/en/ui/07-nodes.png" alt="Nodes" caption="An online node in the node list." />

## 4. Add targets and dispatch a scan

Creating a task is a three-step wizard: paste targets, choose the engine and parameters, then review the summary and dispatch. Large target lists can be sliced across online nodes.

<div class="na-shot-grid">
<figure>

![Task targets](/images/en/deploy/16-task-targets.png)

<figcaption>Adding scan targets</figcaption>
</figure>
<figure>

![Task parameters](/images/en/deploy/17-task-params.png)

<figcaption>Engine and scan parameters</figcaption>
</figure>
</div>

<Shot src="/images/en/deploy/18-task-confirm.png" alt="Confirm dispatch" caption="Review the summary and dispatch the task." />

## 5. Task execution: progress, pause and resume

Task detail shows progress, the checkpoint, discovered assets and logs. A task can be paused and resumed from its checkpoint. Failed tasks can be retried automatically; interrupted work can resume on an online node.

<Shot src="/images/en/ui/05-task-detail.png" alt="Task detail" caption="A completed task, including findings and a recorded checkpoint." />

<Shot src="/images/en/lifecycle/settings-retry.png" alt="Retry and auto-resume settings" caption="Automatic retries, backoff, and auto-resume after a node interruption are configured in System Settings." />

## 6. Review assets and detail tabs

The Asset Center collects inventory from the project. The detail page keeps the port response and HTTP evidence, with tabs for directory scan, crawler, CORS, Source Map and related results.

<Shot src="/images/en/ui/03-assets.png" alt="Asset Center" caption="Asset Center." />

<Shot src="/images/en/ui/04-asset-detail.png" alt="Asset detail" caption="Asset detail in English, including the tab bar for directory scan, crawler, CORS, Source Map and fingerprints. The counts in the overview come from a local demo portal." />

Those tabs inspect a local demo site. They are shown here to document the interface, not as a guide for testing third-party systems.

## 7. Change monitoring

On Monitoring & changes, enable scheduled rescans for addresses in your authorized scope and choose a port range. After each rescan the platform records new ports, title changes, and assets that went offline or came back.

<Shot src="/images/en/ui/06-project-monitor.png" alt="Change history" caption="Change history for a local monitoring demo on 127.0.0.21 and 127.0.0.22: new ports, assets going offline or coming back, and a title change." />

## 8. Notifications

Changes can be sent to DingTalk, Feishu, WeCom or a generic webhook. Secrets are written only and shown as a masked “set” state.

<Shot src="/images/en/ui/08-notify-settings.png" alt="Notification settings" caption="Notification channels and notification language, with secrets redacted." />

## 9. Export a report

A project or a task can be exported as Excel or PDF. The report follows the UI language.

<Shot src="/images/en/lifecycle/export-menu.png" alt="Export menu" caption="Export Excel or PDF from a project page." />

## 10. Sync AWS assets

The AWS source imports EC2 instances and Elastic IPs into the Asset Center with read-only APIs. The custom endpoint in these screenshots is a moto mock on `127.0.0.1:4566`, not a real AWS account.

<div class="na-shot-grid">
<figure>

![AWS settings](/images/en/ui/09-aws-settings.png)

<figcaption>Test connection and Sync now. Credentials are masked; the endpoint points at the local mock.</figcaption>
</figure>
<figure>

![Synced AWS assets](/images/en/ui/10-aws-assets.png)

<figcaption>Imported AWS assets appear in the Asset Center with aws / ec2 / eip tags.</figcaption>
</figure>
</div>

See [AWS asset source](/en/guide/aws) for the IAM policy and import rules.
