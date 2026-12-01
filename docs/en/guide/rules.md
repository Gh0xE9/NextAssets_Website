# Detection rules

The **Detection rules** page (`/rules`) hosts two kinds of user-maintained detection content: the **fingerprint library** and the **Nuclei template library**. Whatever is enabled ships with every scan task; subdomain brute force and result import ride the same pipeline. Writes on this page are administrator-only; reads are open to every role.

## Fingerprint library

Custom web fingerprint rules run alongside the built-in NextAssets rules. One rule combines the following conditions with **AND** (every provided condition must match):

- **Header**: a header name plus a header regex (for example `Server` + `(?i)nginx`).
- **Body regex**: for example `(?i)wp-content|wp-includes`.
- **Title regex**: for example `(?i)grafana`.
- **favicon MD5**: matched exactly against the page favicon, comma-separated values allowed.
- **Version regex**: extracts a version from the matched content; the first capture group is the version (for example `nginx/([\d.]+)`).

Regexes use Go regexp syntax (RE2, no backtracking). Create, bulk import (a YAML list or a JSON array), enable / disable and delete rules on this page. **Test rules** validates the enabled rules offline against a pasted HTTP response without sending any request.

<Shot src="/images/capabilities/zh-rules-fingerprint.png" alt="Fingerprint library" caption="Detection rules → Fingerprints: rule list, bulk import and offline testing." />

Rules are packaged with each task: at task start the node loads the rules carried by the task and uses them in place of the built-in set. Disabling a rule therefore takes effect on the next scan.

## Nuclei template library

Maintain Nuclei YAML templates: paste multiple templates at once (multi-document, separated by `---`), deduplicated by `template id + content`, with per-template enable / disable and severity filtering. Hits land in the Vulnerability Center linked to their assets.

<Shot src="/images/capabilities/zh-rules-nuclei.png" alt="Nuclei template library" caption="Detection rules → Nuclei templates: import, severity, enable / disable." />

When the task wizard selects the **Nuclei** engine, the currently enabled templates are packaged into the task (at most 768 KB of template content per task; anything beyond that is reported in the task log). The node image bundles the nuclei binary; the engine runs the templates against the targets' web services and every hit lands in the Vulnerability Center.

<Shot src="/images/capabilities/zh-task-wizard.png" alt="Task wizard" caption="Task wizard: the Nuclei engine checkbox and the subdomain brute-force switch." />

Only import templates you have legally obtained and are allowed to run against your authorized targets.

## Subdomain brute force

The task wizard's NextAssets group has a **Subdomain brute force** switch. When enabled:

- The node first brute-forces subdomains of every **domain target** (built-in dictionary of roughly 100k words, optional custom words, `subdomain_max` caps the count).
- Resolved subdomains are reported as assets immediately (with the parent domain recorded) and **join the same scan** for port and service discovery.
- The stage is cancellable; wildcard DNS is detected automatically (IPs answered by random probe subdomains are filtered out).

Tasks without domain targets skip this stage and say so in the log.

## Import scan results

The **Import results** dialog in the Asset Center writes third-party scan results back into the platform:

- One target per line (IP, domain, `host:port`, URL), plus automatic recognition of **fscan text output, Nuclei JSONL and nmap XML**.
- Parsed rows are archived under a completed placeholder task (optionally linked to a project), so imported assets carry a source and respect project permissions.
- Tick **Dispatch a rescan over the parsed targets** to run them through the normal scan pipeline (engines and ports match the wizard).
- Domain-only rows are not stored (the asset table requires an IP); they are counted, still included in the rescan targets, and the skip count is shown.

<Shot src="/images/capabilities/zh-import.png" alt="Import scan results" caption="Asset Center → Import results: paste content, detected format, optional rescan." />

Only import results for targets you are authorized to test.
