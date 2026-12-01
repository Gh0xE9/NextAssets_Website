# Asset changes

**Asset Center → Asset Changes** (`/changes`) compares the inventories of two completed scans and shows assets that were added or disappeared, as well as port or service changes.

The page has two tabs:

- **Scan comparison** — pick two completed tasks in a project and click **Compare**.
- **Rescan history** — review changes recorded by scheduled project rescans.

<Shot src="/images/capabilities/en-changes.png" alt="Asset Changes" caption="Scan comparison. The screenshot is a local demo comparison, included to show the page layout, not a particular production change set." />

The summary cards count added assets, disappeared assets, port or service changes, and unchanged assets. The table under each tab lists the matching assets, services and titles.

The older **Monitor and changes** view on a project still records new ports, assets that went offline (not found again within the current port range), assets that came back online, and title changes from scheduled rescans. Those events can also be sent through notification channels; see [Notifications and users](/en/guide/access).

Comparison uses scan results already stored on the platform. It does not send new probes to the targets.
