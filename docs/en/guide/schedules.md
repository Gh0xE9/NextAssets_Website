# Scan strategies

The **Scan strategies** page (`/schedules`) has two tabs: **Scheduled scans** and **Strategy templates**. Use it to store reusable scan parameters and to create tasks on a schedule in a timezone you choose. Only the targets you specify are scanned.

<Shot src="/images/capabilities/zh-schedules.png" alt="Scheduled scans" caption="Scheduled scan list (Chinese UI): enable or disable a plan, run it now, and inspect history and the next run time. The example is a local demo plan; keep targets within your authorization." />

## Strategy templates

Open the **Strategy templates** tab. The page lists **built-in presets** and **My templates**.

Built-in names are shown in English in the UI:

- **Common ports** — host discovery on widely used service ports; a balanced first pass for a network or CIDR.
- **Web** — common HTTP/HTTPS ports, with screenshots, directory listing and site crawl enabled by default.
- **Passive pull, then active verify** — use after a FOFA / Hunter / Quake pull to probe common web ports, with screenshots.

<Shot src="/images/capabilities/zh-schedules-templates.png" alt="Strategy templates" caption="Built-in strategy templates (Chinese UI). Enable directory listing and crawling only on authorized targets." />

**Save as template** stores the ports, engines (NextAssets and/or fscan), fscan options and node policy you are using as a custom template. Built-in templates cannot be deleted; custom templates can be edited or removed.

In the new-task wizard on **Scan tasks**, choose **Use a strategy template** to apply ports, engine and options in one click, then adjust them if needed. fscan options appear as switches, selects and inputs — you do not assemble a command line. This documentation does not describe exploits or attack payloads.

## Scheduled scans

On the **Scheduled scans** tab, click **New scheduled scan** and fill in:

- A **name**, and whether the plan is **enabled**.
- A **timezone**. The options are `Asia/Shanghai (UTC+8)`, `UTC`, `America/New_York` and `Europe/London`. The default is `Asia/Shanghai`. The next run is computed in this timezone and shown in the list.
- A **schedule type**: a **fixed interval** (minimum 5 minutes) or a **cron expression** (five fields: minute hour day month weekday; for example `0 2 * * *` is 02:00 every day).
- An optional **project** and an optional **strategy template**. The template supplies ports, engine and options when a task is created.
- **Targets**: URLs, IPs, domains or CIDRs, with the same rules as an ordinary scan task.

After saving, the row offers **Run now**, **History**, **Edit** and **Delete**, and a switch to enable or disable the plan. History records each run; **Next run** shows the following scheduled time.

Tasks created by a schedule use the same pipeline as manually created tasks: target normalization, CIDR splitting, multi-node sharding, queuing, and resume from a checkpoint if a node drops.
