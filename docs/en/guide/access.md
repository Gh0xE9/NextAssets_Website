# Notifications and users

Notifications and user access are both managed in **System Settings**. Notification bodies never include secrets or passwords. Roles are enforced in the UI and in the API.

## Channels and events

Open **System Settings → Notifications**. Turn **Enable notifications** on, choose a notification language (it may differ from the UI language), and select the **notification events** to send:

- Asset changes: new port, asset offline, asset back online, title change.
- Tasks and nodes: task completed, task failed, node offline.
- Risk and monitoring: new risk found, certificate expiring, critical port exposed.

Then fill in the webhook URL and signing secret for DingTalk, Feishu, WeCom or a generic webhook, as needed. These fields are write-only; the UI only shows whether a value is configured. When `SECRET_KEY` is set, values are encrypted at rest. Leaving a secret field blank on save keeps the stored value.

Each configured channel has a **Test** button that sends one message with the saved settings. The generic webhook is a `POST` of JSON that includes the event type, project, task identifier and a change list. If a signing secret is set, the request carries an `X-NextAssets-Signature` header. Do not put real tokens in documentation or in the repository.

<Shot src="/images/capabilities/en-settings-notify.png" alt="Notification settings" caption="Notification settings. Every channel is unset in this shot; the fields show only official URL placeholders, not real tokens." />

## Users and permissions

Open **System Settings → Users and permissions**. An administrator can create users and assign one of these roles:

- **Administrator** — full access.
- **Read-only** — can view, cannot change.
- **Project member** — can view and act only on assigned projects.

The existing `admin` account is kept. It cannot be locked out, and it cannot be deleted from the UI. Confirm that another account is no longer needed before you delete it.

<Shot src="/images/capabilities/en-settings-users.png" alt="Users and permissions" caption="Users and permissions. The Delete action on admin is disabled so the initial administrator cannot be locked out." />

Password changes remain under **System Settings → Account and security**. Signing in with a generated initial password still requires a password change before the rest of the console can be used.

For tokens and AI clients, see [MCP interface](/en/guide/mcp). Personal access tokens are issued under **System Settings → MCP** and use the same roles as above.
