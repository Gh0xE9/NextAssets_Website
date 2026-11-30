# Auto-scaling policy

Nodes → Auto-scaling keeps a pool of cloud scanner nodes without dispatching them by hand. **The policy is off by default** and will not create or terminate any machine until you turn it on.

Configure a [cloud account, image download URL and node connect address](/en/guide/cloud) first. The policy uses the account, region and host rule you select (for example `2C2G`).

The screenshots on this page were taken against the simulated cloud (`NEXTASSETS_AUTOSCALE_FAKE=1`) so the UI and dry run can be shown without a cloud bill. For a real dispatch, verify the account and network with [Cloud node dispatch](/en/guide/cloud) while the policy is still off.

## Rules you can set

- **Min / max nodes**: the controller starts machines when fewer than *min* cloud nodes are online (nodes still booting count), and terminates idle policy nodes when more than *max* are online. When *min* is 0 it still starts one node if tasks are waiting and no node can run them.
- **Instance cap** (default 3): the most instances the policy may own at once. It must be at least *max* nodes.
- **Scale-up cooldown**: the minimum gap between scale-ups. Provider errors back off exponentially. Billing, quota and credential errors (for example `InsufficientBalance`) start at 30 minutes and are shown on the tab. Saving the policy again clears the backoff and retries immediately.
- **Scale down when idle / idle timeout**: optionally terminate policy nodes that have been idle longer than the timeout while the pool is above *min*.
- **Active hours** (optional, `HH:MM`–`HH:MM`): no new nodes are started outside the window.

<Shot src="/images/autoscale/policy-off-zh.png" alt="Policy switched off" caption="Policy settings and current status, disabled by default. The screenshot used the simulated cloud; the test-mode banner was removed." />

## How the controller behaves

About every 45 seconds the controller, holding a Redis leader lock so only one backend replica acts, compares the policy with online nodes and the account’s instance list:

- Below *min*, it creates nodes with the selected configuration.
- Above *max*, or after the idle timeout, it only stops nodes **the policy created** that have no running task.
- Manually dispatched cloud nodes and local nodes are never terminated.

If a policy node’s instance disappears or stops, never heartbeats within 15 minutes of creation, or stays offline for 10 minutes, the node is marked offline and replaced. Dispatched or running tasks on that node are kept as *interrupted* and requeued. Another online node (usually the new one) resumes from the checkpoint: completed targets are skipped, and late results from the old attempt are discarded. While the policy is on, interrupted tasks resume even if `scan.auto_resume` is off in System Settings.

<Shot src="/images/autoscale/policy-on-en.png" alt="Policy switched on" caption="Status, policy-managed nodes and scaling events after the policy is enabled. Screenshot from the simulated cloud." />

## Dry run and events

**Dry run** shows what the controller would do with the saved rules, without creating or terminating anything. Use it to check min, max, cap and cooldown before you enable the switch.

<Shot src="/images/autoscale/dry-run-zh.png" alt="Dry-run result" caption="A dry run only previews the next actions. When the policy is off, the preview is what would happen once it is enabled." />

The events table records every scale-up, scale-down, replacement and error. Problems such as insufficient balance appear on the tab and extend the retry interval.

## Use it carefully

- Leave the switch off until a manual dispatch has proved the account, the image URL and NATS connectivity.
- Set the instance cap to a number whose cost you accept.
- Turn the policy off when you are done, and check that no policy instances remain in the cloud account.
- To explore the UI without a bill, start the backend with `NEXTASSETS_AUTOSCALE_FAKE=1`. The cloud pages and the controller then use an in-memory simulated cloud.
