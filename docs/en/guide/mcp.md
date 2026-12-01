# MCP interface

NextAssets exposes an official [Model Context Protocol](https://modelcontextprotocol.io) interface so an AI client can perform the same operator actions already available in the console, including listing assets and Vulnerability Center findings, creating and controlling scan tasks (including the bundled POC option), enabling or disabling nodes, and dispatching or terminating official cloud scanner nodes. Authorization reuses the console roles; there is no second permission matrix.

## Enable and issue a token

The MCP endpoint is `/mcp` on the same port as the console, for example the Lite default `http://127.0.0.1:18080/mcp`. The transport is official Streamable HTTP, so no extra service port is required. First-run `.env` generation never overwrites an existing file.

Open **System Settings → MCP** and create a personal access token for the **current account**. The raw token is shown only once, the platform stores a hash, and the token can be revoked at any time. A read-only user may issue and revoke their own tokens, but cannot issue tokens for other people.

Every request must include:

```
Authorization: Bearer na_mcp_your_token
```

Replace `na_mcp_your_token` with the value shown at creation. Do not put a real token in a repository or in public documentation.

## Connect a client

Clients that support remote MCP, such as Cursor or Claude Desktop, can use a configuration like this (replace the URL and token with your own):

```json
{
  "mcpServers": {
    "nextassets": {
      "url": "http://127.0.0.1:18080/mcp",
      "headers": {
        "Authorization": "Bearer na_mcp_your_token"
      }
    }
  }
}
```

If a client only supports standard input and output, use the in-repo `nextassets-mcp` helper (also shipped in the platform image, or run `nextassets mcp-stdio`). Set `NEXTASSETS_URL` to the platform base URL and `NEXTASSETS_MCP_TOKEN` to the personal token. The helper only forwards official JSON-RPC and does not bypass RBAC.

## How RBAC applies

The token inherits the issuing account's console role:

- **Administrator**: the same operator tools as the console, including listing and creating nodes, dispatching or terminating official scanner nodes on saved cloud accounts, creating and controlling (pause, resume, cancel, retry, delete) scan tasks, and managing users and settings.
- **Read-only**: list, get, and export tools that the console already allows. Cannot create, update, delete, start scans, provision or terminate nodes, or change settings or users.
- **Project member**: only assigned projects, and only the actions that role can already perform in the console.

The existing `admin` account cannot be locked out through MCP. The auto-scaling policy stays off unless the caller explicitly enables it.

Tool results never include Tencent Cloud or AWS secret keys, NATS tokens or seeds, user passwords, FOFA / Hunter / Quake vendor keys, or raw token values after they have been shown once. Settings tools report whether a secret is configured, not its value.

Only scan assets you own or are authorized to inventory. Provisioning cloud nodes creates instances in your own cloud account and may incur cost; do not call provision tools unless you intend to create those instances.
