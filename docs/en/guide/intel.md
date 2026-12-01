# 企业情报

The **Enterprise intel** page (`/intel`) feeds company data into the mapping workflow: query a company's **ICP filings** and send the filed domains straight to a scan, or inspect the **equity penetration** graph.

Data sources are **Qichacha** and **Tianyancha** open platforms; pick one under **System Settings → Enterprise intel**. Credentials are encrypted at rest and never echoed. Providers bill per query: the same keyword is served from a local cache for 24 hours unless you tick **Force refresh**, and every call is recorded in the query history at the bottom of the page (provider, result count, duration, user) so bills can be reconciled.

**Test Qichacha / Test Tianyancha** validates the saved credentials with a keyword that matches no record, normally free of charge.

## ICP filing lookup

Enter the filing company (for example `腾讯科技（深圳）有限公司`) to list every website it has filed; the Tianyancha source also accepts a domain to look up the filing company.

1. Enter the keyword on the **ICP filing lookup** tab and click **Query**.
2. The table lists the license number, domains (one filing may cover several), site name, filing company, nature and approval date. Domains already present in the Asset Center are tagged with the asset link and IP.
3. Click **Scan selected / Scan all domains** to send the filed domains into the task wizard and the normal scan pipeline.

Qichacha files ICP records by company; switch the provider to Tianyancha for domain-based lookups.

## Equity penetration

Enter a company and the depth to render the equity graph: Qichacha returns the **outbound-investment tree** (arrows point from the holder to the invested company with the holding percent), Tianyancha returns the **actual-control investment chains**. Click a company node to penetrate it; the path tags take you back.

## Configuration

- **Qichacha**: the `AppKey` and `SecretKey` from the open platform's Account Security page. The `Token = MD5(key + Timespan + SecretKey)` (uppercase) request header is computed by the platform.
- **Tianyancha**: the open platform's `Authorization` token.

Stored credentials are shown masked only; **Clear** deletes the saved value.
