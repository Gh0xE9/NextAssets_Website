# Exposure monitoring

Exposure monitoring checks **the inventory already collected** for certificate expiry and watched open ports. It does not send new probes to the public internet. Results appear under **Asset Center → Exposure monitoring** (`/monitoring`). Alerts use the channels configured in **System Settings → Notifications**.

## Turn it on and set the rules

Open **System Settings → Exposure monitoring**:

- **Enable exposure monitoring** — the master switch.
- **Evaluation interval (minutes)** — default 60, range 15–1440.
- **Certificate reminder windows (days)** — for example `30,14,7`. A new alert is sent only when a tighter window is entered.
- **Watched ports** — alert when these ports are open on a known asset, for example `22,3389,445,6379`.
- **Alert cooldown (hours)** — the same finding is not sent again during the cooldown; the default is 24 hours.

<Shot src="/images/capabilities/en-settings-watch.png" alt="Exposure monitoring settings" caption="Exposure monitoring settings. The evaluator only reads the stored inventory; it does not probe the public internet." />

## Review findings

The **Exposure monitoring** page summarizes open findings, certificates that are about to expire, and critical ports. You can **Evaluate now**, or open **Monitoring settings** to return to the form above.

When the feature is on, the platform evaluates the inventory at the configured interval. The page shows the current interval and cooldown. Certificate expiry and critical ports have separate tabs.

<Shot src="/images/capabilities/en-monitoring.png" alt="Exposure monitoring results" caption="Exposure monitoring results from ports already collected on the local compose demo network (172.21.0.0/16). This is not an extra probe of the public internet." />

To send certificate-expiry or critical-port alerts to an external channel, select those events under **System Settings → Notifications** and configure a channel first. See [Notifications and users](/en/guide/access).
