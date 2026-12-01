# Asset Center

Asset Center lists every asset already discovered across projects. This page covers the compact table, the column picker, per-asset counts, and how to open detail. The screenshots come from the authorized 30 November 2026 scan of `gh0xe9.top` on cloud nodes; the list may also include earlier local demo data.

Checkboxes, Shift-click ranges and batch delete are described in [Batch operations](/en/guide/batch).

## Compact rows

Each row is a single line, about 40px tall. Source tasks show one tag by default; the rest collapse to “+N”, and the full list appears on hover.

<Shot src="/images/live/18-asset-center-en.png" alt="Asset Center" caption="Compact asset rows and the summary count cards at the top." />

On a narrower window the new count columns may require horizontal scrolling. Hide columns you do not need, as described below.

## Column picker

A gear button sits next to Refresh. It selects which columns are visible. The choice is stored in the browser, and you can restore the default set in one click. The asset tables on project and task detail pages use the same control.

Keep IP, domain, port and title visible, and turn on the sensitive-info, API, URL, JavaScript and vulnerability count columns when you need them.

## Counts

The header cards total sensitive findings, API endpoints, URLs and JavaScript files. The matching table columns show the count **on that one asset**:

- A count of zero is shown in grey.
- Clicking a count opens the asset and the corresponding detail tab.

Vulnerabilities are linked to individual assets. The **Vulnerabilities** card at the top shows the total, and the matching column can be turned on in the table. Clicking a count opens that asset on the **Vulnerabilities** tab.

## Export

**Export all as CSV** and **Export all as JSON** in the table toolbar write **every asset that matches the current filters**, not only the rows already loaded on the page, up to 50,000 rows. After you select rows, you can also export a report for the selection. Project and task pages still export Excel and PDF; see [Features](/en/guide/features).

## Asset detail

The detail view keeps identity, port responses and HTTP headers, and uses tabs for fingerprints, the crawler, certificates, directory probing, CORS, Source Map, APIs, sensitive findings and vulnerabilities.

<Shot src="/images/capabilities/zh-asset-detail-vulns.png" alt="Vulnerabilities tab on asset detail" caption="The Vulnerabilities tab on asset detail (Chinese UI). The example is the local demo container 172.21.0.1:6080, used to show how a finding is attached to one asset." />

<div class="na-shot-grid">
<figure>

![HTTPS response headers](/images/live/19-asset-detail-https-443-en.png)

<figcaption>Asset detail: HTTPS headers on port 443</figcaption>
</figure>
<figure>

![Fingerprint tab](/images/live/19a-asset-detail-fingerprint-tab.png)

<figcaption>Fingerprint tab</figcaption>
</figure>
<figure>

![Crawler tab](/images/live/19b-asset-detail-crawler-tab.png)

<figcaption>Crawler tab</figcaption>
</figure>
<figure>

![Certificate](/images/live/19c-asset-detail-certificate.png)

<figcaption>Certificate tab</figcaption>
</figure>
</div>

The findings on these pages show how the product presents mapping evidence. Enable directory probing and the crawler only on authorized targets.
