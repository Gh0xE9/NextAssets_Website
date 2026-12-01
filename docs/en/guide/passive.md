# Passive mapping

Passive mapping pulls assets you are already allowed to query from FOFA, Qianxin Hunter OpenAPI, or 360 Quake, stores them locally, and then runs them through the same active-scan pipeline. Only query and scan targets you own or are authorized to test.

API credentials are configured under **System Settings → Passive mapping**. The mapping page itself does not store secrets.

## 1. Store official API credentials

Open **System Settings** and select the **Passive mapping** group. Fill in the fields as labelled:

- **FOFA email** and **FOFA API Key** — official FOFA API account.
- **Hunter API Key** — Qianxin Hunter OpenAPI.
- **Quake Token** — 360 Quake `X-QuakeToken`.

Credentials are encrypted at rest and are never echoed in API responses. When you save, leaving a secret field blank keeps the stored value. Count and pull requests fail until the matching credentials are saved.

## 2. Query the match count, then pull

Open **Passive mapping** in the header (`/passive`).

1. Select one or more platforms. Every selected platform needs its own query syntax; the syntax is not shared across platforms.
2. Click **Query count** to see how many records the query currently matches.
3. Enter a **Pull size**, then click **Pull assets**.

Pull jobs appear on the left with status, counts and source platform. Select a job to inspect the stored assets on the right. Check the total first, then decide how many records to keep locally.

<Shot src="/images/capabilities/zh-passive.png" alt="Passive mapping" caption="Passive mapping: query the match count, then pull a chosen number of records. The example uses official FOFA syntax for the authorized domain gh0xe9.top (Chinese UI). Secrets are not shown." />

Use each vendor’s official query language. The screenshot only illustrates FOFA’s `domain="gh0xe9.top"` form; it is not a generic syntax for Hunter or Quake.

## 3. Scan the pulled assets

There are two paths, and both use the same scan pipeline:

- On this page, select rows and use **Scan selected** or **Scan all** to dispatch a task directly.
- In **Scan tasks**, open the new-task wizard and choose **Import from passive mapping** to bring a pull job (or selected rows) into the wizard.

After import or dispatch, targets are still normalized as URLs, IPs, domains or CIDRs. Networks are split on CIDR boundaries and sharded across online nodes. Work is queued; if a node drops, the unfinished portion is requeued and resumed from its checkpoint on another online node, including a node started by the auto-scaling policy. Only the addresses you specify are scanned.

You can also apply a strategy template in the wizard. The built-in **Passive pull, then active verify** preset is meant for a follow-up probe of common web ports, with screenshots. See [Scan strategies](/en/guide/schedules).
