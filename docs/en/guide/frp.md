# Remote nodes and frp

Remote scanner nodes receive work and send results over NATS. By default the platform binds NATS to `127.0.0.1:14222`, which is enough for a node on the same machine. Scanners on another host or in the cloud need a reachable NATS address.

When the platform itself has no public ingress, use [frp](https://github.com/fatedier/frp) on a server that does: a public TCP port is forwarded to `127.0.0.1:14222` on the platform host. Then set the node connect address under System Settings → Scanner nodes to `nats://<frps-public-ip>:<remote-port>`.

Expose NATS only to addresses that run scanners, not to the whole internet. frps and frpc must run the **same version**. The example below uses **frp v0.72.0** (a version written as `0.0.72.0` refers to this upstream release).

## 1. Run frps on a host with a public IP

Download the `frp_0.72.0` package for that operating system from the [frp GitHub Releases](https://github.com/fatedier/frp/releases), unpack it, and write `frps.toml`:

```toml
# frps.toml
bindPort = 7000
auth.token = "replace-with-a-long-random-token"
```

`bindPort` is the frp control port, not the NATS port. Replace `auth.token` with a long random string and give it to frpc only over a channel you trust. Start the server:

```bash
./frps -c ./frps.toml
```

Open `bindPort` and the remote port you will map to NATS (`14222` in the example) on the firewall. Where you can, restrict sources to the platform host and the scanner nodes.

## 2. Run frpc on the platform host

Download the **same** `frpc` version on the machine that runs NextAssets, and write `frpc.toml`:

```toml
# frpc.toml
serverAddr = "YOUR_FRPS_PUBLIC_IP"
serverPort = 7000
auth.token = "replace-with-a-long-random-token"

[[proxies]]
name = "nats"
type = "tcp"
localIP = "127.0.0.1"
localPort = 14222
remotePort = 14222
```

`serverPort` must match `bindPort` on frps, and the token must be identical. `remotePort` is the public port scanners will connect to. Start the client:

```bash
./frpc -c ./frpc.toml
```

When the log shows the proxy is running, `YOUR_FRPS_PUBLIC_IP:14222` should accept connections from another host. Do not commit a configuration file that contains a real token.

## 3. Set the connect address in NextAssets

Under System Settings → Scanner nodes, set the node connect address to:

```text
nats://YOUR_FRPS_PUBLIC_IP:14222
```

<Shot src="/images/live/03-settings-scanner-node-connect-address.png" alt="Node connect address" caption="Point the node connect address at the NATS port exposed by frps." />

If scanners can reach a public IP on the platform directly, use `nats://<platform-public-ip>:14222` instead, set `NATS_BIND=0.0.0.0` in `.env`, and run `docker compose up -d nats`. Still restrict sources with a firewall.

## 4. Dispatch or attach scanners

A local Compose node still uses the internal network and does not need frp. Cloud nodes and manually started remote nodes use the connect address above. See [Cloud node dispatch](/en/guide/cloud). Once a node is online it can take work. Interrupted tasks resume as described in [Auto-scaling policy](/en/guide/autoscale) and in the automatic-resume setting under System Settings.
