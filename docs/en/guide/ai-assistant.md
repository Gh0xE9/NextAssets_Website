# AI assistant

The console's built-in AI assistant operates the platform for you. Connect a model that supports function calling, then describe the job in one sentence, for example "run a full scan of example.com and rescan weekly" or "connect Tencent Cloud and provision 2 nodes". The assistant plans the steps, calls platform tools, and shows each step in the chat.

It uses the same tool registry as the [MCP interface](/en/guide/mcp), executed in-process, with no separate permission layer. It acts as the signed-in user, so roles, project scope and secret redaction match the console.

## Configure the model

1. Open **System Settings → AI Assistant**.
2. Pick a provider: OpenAI, DeepSeek, Ollama (local), or any other OpenAI-compatible endpoint. All of them use the OpenAI Chat Completions API, and the model must support function calling (tools).
3. Fill in the API Base (including `/v1`), the API key and the model name. The API Base must use https; a local model may use `http://localhost`.
4. Turn on **Enable AI assistant**, save, then click **Test connection**. The test sends one fixed probe with no platform data and checks whether the model calls a tool.

The API key is encrypted with the deployment's master key and is never shown again after saving, not even its last characters. **Max tool steps per reply** limits how many tools the assistant may chain in one reply (default 12).

If no model is configured, the AI Assistant page explains how to set it up and links to System Settings.

<Shot src="/images/en/ai/07-empty-state-en.png" alt="AI assistant empty state" caption="The AI assistant page in English, with example prompts and the conversation list." />

## What it can do

The assistant can use every platform tool the current account is allowed to use, including:

- Look up projects, assets, the Vulnerability Center, scan tasks, nodes and overview data
- Create projects, scan tasks (NextAssets / fscan, one engine or both), scan templates and schedules
- Pause, resume, cancel or retry scan tasks
- Connect Tencent Cloud or AWS accounts, provision or terminate cloud scanner nodes, and change the auto-scaling policy
- Configure FOFA / Hunter / Quake keys and notification channels
- Manage users and system settings (administrators only)

Chats are listed on the left of the AI Assistant page, and each user sees only their own. Replies stream in, and **Stop** cancels generation. A compact version of the same assistant is on the home page.

Every tool call appears as a collapsible step with the tool name, a redacted argument summary and its status.

## Actions that need confirmation

These actions show a confirmation card in the chat and run only after you click **Confirm**. **Cancel** skips the action, and the assistant does not retry it:

- **Billable**: provisioning cloud nodes, changing the auto-scaling policy
- **Delete or terminate**: deleting tasks, projects, assets, nodes, templates, schedules or cloud accounts, terminating cloud nodes, disabling nodes, and batch operations
- **Permissions and settings**: creating, changing or deleting users, changing system settings or cloud accounts
- **Unstated scan targets**: if scan arguments include a target you did not write in the chat, you confirm it first. The assistant never adds or widens targets on its own.

Look-ups and low-risk actions, such as listing projects or creating a scan task on targets you gave, run directly. The rule lives in code, and new delete-style tools are gated automatically.

## Secure secret input

When a step needs a credential, such as a Tencent Cloud SecretId / SecretKey, an AWS access key, a FOFA / Hunter / Quake key or a notification webhook, the assistant shows a secure input card with masked fields.

- What you submit goes straight to the platform's existing encrypted settings or cloud-account API. It never passes through the model.
- Secrets are not written to chat history, the audit log or service logs, and are never shown again.
- The model only receives "configured" plus non-secret details such as the account id.
- The model cannot put secrets into tool arguments itself. If you paste something that looks like a secret into the chat, the platform removes it before the message reaches the model and asks you to use secure input instead.

Personal MCP tokens can only be issued under **System Settings → MCP**, so the assistant never handles raw tokens. A one-time node enroll token returned when a node is created is shown only on the current page. It is not sent to the model or saved in the chat.

## Permissions

The assistant has exactly the current account's permissions and never escalates:

- **Admin**: all tools; sensitive actions still need confirmation.
- **Read-only**: the model is given look-up tools only. If it tries a mutating tool anyway, the call is refused and audited.
- **Project member**: limited to assigned projects.

## Audit

Administrators can review every assistant tool call under **System Settings → AI audit**: time, user, tool, redacted arguments, gate (direct, confirm, secure input), the user's decision and the result. Calls blocked by policy are recorded too.

## Example: dispatch a scan in one sentence

Describe the job in the chat box; the assistant calls the platform tools and reports the task number back:

<Shot src="/images/zh/ai/08-ai-dispatch.png" alt="AI dispatching a scan" caption="One sentence creates the project and dispatches a dual-engine scan; the AI reports the task number." />

When the scan finishes, ask for the outcome and the assistant summarizes every host and finding, including the captured weak-credential evidence:

<Shot src="/images/zh/ai/09-ai-summary.png" alt="AI summarizing findings" caption="AI summary: hosts, ports, vulnerability names, severity and credentials." />

## Boundaries

Scan only assets you own or are authorized to inventory. The assistant does not provide exploit code, attack payloads or attack instructions. Provisioning cloud nodes creates instances in your own cloud account and may incur charges.
