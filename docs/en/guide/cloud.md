# Cloud node dispatch

Run scanner nodes in a cloud account you own. The platform picks a host type, installs the scanner and registers the node. This page follows a real Tencent Cloud dispatch. The screenshots were taken on 30 November 2026 (Japan Standard Time) with two pay-as-you-go 2C2G hosts in `ap-guangzhou`, scanning the authorized domain `gh0xe9.top`. Credentials appear only as “set”; no secrets are visible.

The same Cloud nodes flow can dispatch AWS EC2 once those keys are configured. This guide documents the Tencent Cloud path that has already been run end to end. Importing EC2 instances and Elastic IPs into Asset Center is a separate feature, described in [AWS asset source](/en/guide/aws).

Only scan addresses you own or are authorized to test. Cloud hosts are billed while they run; terminate them when you are done.

## 1. Save a cloud account

Open System Settings → Cloud nodes and add a Tencent Cloud account: a name, a default region (for example `ap-guangzhou`) and credentials. Secrets are write-only and are stored encrypted when `SECRET_KEY` is set.

Image, VPC, subnet and security group IDs can be left empty. The platform then selects a usable Ubuntu image and a default network in that region. The system disk defaults to 20 GB.

<Shot src="/images/live/02-settings-cloud-accounts.png" alt="Cloud account list" caption="Tencent Cloud accounts in System Settings. Credentials are shown only as set." />

## 2. Set the node connect address

Remote nodes must be able to reach the platform’s NATS server. Under System Settings → Scanner nodes, set the node connect address (`platform.public_nats_url`), for example `nats://<reachable-host>:14222`.

If the platform has no public ingress, forward the local NATS port through frp to a host that does, then use that public host and port here. See [Remote nodes and frp](/en/guide/frp). Set `NATS_BIND` so the tunnel can connect, and restrict source addresses.

<Shot src="/images/live/03-settings-scanner-node-connect-address.png" alt="Node connect address" caption="NATS connect address used by remote scanner nodes." />

## 3. Provide a scanner image download URL

Cloud hosts cannot use a Docker image that exists only on your laptop. Under System Settings → Scanner nodes, set the image download URL (`scanner.image_url`): an HTTPS URL, for example an object stored in a bucket, that yields a scanner image archive. After boot the instance downloads it, runs `docker load`, and starts the scanner.

Do not commit or screenshot a URL that embeds a secret. The setting is stored as a sensitive value.

## 4. Choose a host rule and dispatch

Open Nodes → Cloud nodes. The platform lists the sellable host rules from the cloud. In the walkthrough, 1C1G and 1C2G were not offered in Guangzhou; the lowest available rule was 2C2G (an `S5.MEDIUM2` class type). Use the live list and pick the smallest type that is enough.

<Shot src="/images/live/04a-cloud-host-rule-list.png" alt="Sellable host rules" caption="Live sellable host rules from the cloud." />

<Shot src="/images/live/04-cloud-node-dispatch-form-2c2g.png" alt="Dispatch form" caption="Account, 2C2G rule and a count of 2." />

A confirmation step warns that the instances may incur charges:

<Shot src="/images/live/05-cloud-node-dispatch-confirm.png" alt="Dispatch confirmation" caption="Confirmation with a billing warning." />

After submit, instances are created first:

<Shot src="/images/live/06-cloud-node-dispatch-submitted.png" alt="Dispatch submitted" caption="The request is submitted and instances are being created." />

## 5. Wait until the nodes are online

cloud-init installs Docker, loads the scanner image and connects to NATS with the node token. If unattended upgrades hold the `dpkg` lock, the install script waits and retries. When the nodes appear as online on the scanner list, they can take work.

<Shot src="/images/live/07-nodes-cloud-nodes-online-en.png" alt="Cloud nodes online" caption="Both cloud nodes have registered and are online." />

<Shot src="/images/live/08-cloud-instances-running.png" alt="Cloud instances running" caption="Cloud instances in the running state." />

## 6. Create a task and read the results

Create a task in a project, enter authorized targets, choose ports and probing options, and pin the new cloud nodes (or leave the selection empty for automatic assignment). Large target lists can be sliced across online nodes; see [Batch operations](/en/guide/batch).

<Shot src="/images/live/09-task-wizard-step1-target.png" alt="Task targets" caption="Step 1: authorized targets." />

<Shot src="/images/live/10-task-wizard-step2-params.png" alt="Scan parameters" caption="Step 2: port range, timeout, directory probing and crawler." />

<Shot src="/images/live/11-task-wizard-step3-confirm.png" alt="Confirm the task" caption="Step 3: name, pinned nodes and project." />

When the task finishes, assets, ports, fingerprints and certificates appear in the task detail and in Asset Center. The walkthrough of `gh0xe9.top` used real DNS on the cloud hosts, not the fake addresses of a local development resolver.

<Shot src="/images/live/15-task-detail-completed-en.png" alt="Completed task" caption="The task completed and results returned to the platform." />

<Shot src="/images/live/16-task-logs.png" alt="Task log" caption="Resolved addresses and open ports in the task log." />

The surrounding UI is also covered in [UI and lifecycle](/en/guide/screenshots).

## 7. Terminate the instances

When the scan or verification is finished, terminate the instances on the Cloud nodes tab so billing stops. Confirm the dialog, then check that the account no longer has running scanner instances.

<Shot src="/images/live/23-cloud-node-terminate-confirm.png" alt="Terminate confirmation" caption="Confirmation before terminating cloud nodes." />

<Shot src="/images/live/25-cloud-instances-after-termination.png" alt="Empty instance list" caption="The cloud instance list is empty after termination." />

To keep a pool of nodes automatically instead of dispatching by hand, see [Auto-scaling policy](/en/guide/autoscale). The policy is off by default and will not start machines on its own.
