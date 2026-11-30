# 远程节点与 frp

远程扫描节点通过 NATS 领取任务并回传结果。平台默认把 NATS 绑在 `127.0.0.1:14222`，只供本机节点使用。若扫描器运行在另一台机器或云主机上，它们必须能连到一个可达的 NATS 地址。

当平台所在主机没有公网入口时，可以用 [frp](https://github.com/fatedier/frp) 在一台有公网 IP 的服务器上做 TCP 转发：公网端口指向平台本机的 `127.0.0.1:14222`。然后把「系统设置 → 扫描节点」中的节点接入地址设为 `nats://<frps 公网 IP>:<远程端口>`。

请只把 NATS 暴露给扫描器所在的地址，不要对整个互联网开放。frps 与 frpc 必须使用**同一版本**。下面的示例使用 **frp v0.72.0**（你如果看到「0.0.72.0」这样的写法，对应的就是这个上游版本）。

## 1. 在有公网 IP 的主机上运行 frps

从 [frp 的 GitHub Releases](https://github.com/fatedier/frp/releases) 下载 `frp_0.72.0` 的对应系统包，解压后编写 `frps.toml`：

```toml
# frps.toml
bindPort = 7000
auth.token = "replace-with-a-long-random-token"
```

`bindPort` 是 frp 控制端口，不是 NATS 端口。`auth.token` 请换成足够长的随机串，并只通过安全渠道交给 frpc。然后启动：

```bash
./frps -c ./frps.toml
```

在防火墙中放行 `bindPort`，以及你准备映射给 NATS 的远程端口（下面示例使用 `14222`）。如有条件，把来源限制为平台主机和扫描节点的地址。

## 2. 在平台主机上运行 frpc

在运行 NextAssets 的机器上下载**同一版本**的 `frpc`，编写 `frpc.toml`：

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

`serverPort` 必须与 frps 的 `bindPort` 一致，`auth.token` 必须相同。`remotePort` 是扫描器实际连接的公网端口。启动：

```bash
./frpc -c ./frpc.toml
```

日志显示代理已运行后，从另一台机器探测 `YOUR_FRPS_PUBLIC_IP:14222` 应能连上。不要把含真实令牌的配置文件提交到 Git。

## 3. 在 NextAssets 中填写接入地址

打开「系统设置 → 扫描节点」，把节点接入地址写成：

```text
nats://YOUR_FRPS_PUBLIC_IP:14222
```

<Shot src="/images/live/03-settings-scanner-node-connect-address.png" alt="节点接入地址" caption="把节点接入地址指向 frps 暴露的 NATS 端口。" />

如果扫描器直连平台公网 IP、不经过 frp，就把这里写成平台自己的 `nats://<公网 IP>:14222`，并把 `.env` 中的 `NATS_BIND` 改为 `0.0.0.0`，然后执行 `docker compose up -d nats`。仍然建议用防火墙限制来源。

## 4. 下发或接入扫描器

本机 compose 节点仍然走内部网络，不必经过 frp。云节点和手工启动的远程节点会使用上面的接入地址。下发步骤见 [云节点下发](/guide/cloud)。节点上线后即可领取任务；任务中断后的续跑见 [伸缩策略](/guide/autoscale) 与系统设置中的自动恢复选项。
