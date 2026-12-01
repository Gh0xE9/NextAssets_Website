# 系统配置

NextAssets 的配置分成两部分：部署时的环境变量，以及登录后在「系统设置」里保存的业务配置。业务配置存放在数据库的 `system_settings` 表中。

## 环境变量

Lite 部署通过 `.env` 注入这些值，完整示例见产品仓库中的 `.env.example`。首次部署可用 `./scripts/gen-env.sh`（或 `make env` / `./scripts/up.sh`）在文件不存在时自动生成；已有 `.env` 不会被覆盖。详见 [Lite 自托管部署](/guide/deploy)。

| 变量 | 说明 |
| --- | --- |
| `POSTGRES_PASSWORD` / `REDIS_PASSWORD` | 数据库与 Redis 口令 |
| `NATS_TOKEN` | 平台连接 NATS 的口令 |
| `NATS_SYS_PASSWORD` | NATS 系统账户口令，用于在删除或重置节点时断开连接 |
| `NATS_CALLOUT_SEED` / `NATS_CALLOUT_ISSUER` | 按节点签发 NATS 凭证的密钥对 |
| `ADMIN_USER` / `ADMIN_PASSWORD` | 初始管理员。口令为空时由首次启动生成 |
| `SECRET_KEY` | 用于加密云凭证、通知 Webhook 和相关密钥的主密钥 |
| `WEB_BIND` / `WEB_PORT` | Web 监听，默认 `0.0.0.0:18080` |
| `NATS_BIND` / `NATS_PORT` | NATS 监听，默认 `127.0.0.1:14222` |
| `SCANNER_NODE_ID` / `SCANNER_NODE_TOKEN` | 本机扫描节点的 ID 与令牌 |
| `NEXTASSETS_PDF_FONT` | 可选。自行编译二进制导出 PDF 时指定 CJK 字体文件 |
| `NPM_REGISTRY` / `GOPROXY` | 可选。构建镜像时使用的包镜像 |

`SECRET_KEY` 需要备份。更换或丢失后，已经加密保存的设置将无法解密，需要重新填写。

## 系统设置页

登录后打开「系统设置」，分组如下。

### 默认扫描参数

新任务向导会使用这里的默认端口、并发和超时。这里也可以设置失败重试次数、退避时间，以及节点中断后是否从断点自动恢复。

<Shot src="/images/zh/lifecycle/settings-retry.png" alt="默认扫描参数" caption="默认扫描参数，包括自动重试与中断后恢复。" />

### 被动测绘

保存 FOFA、奇安信 Hunter OpenAPI 和 360 Quake 的官方 API 凭证，供「被动测绘」页查询数量并拉取资产。密钥只写，接口不回显。步骤见 [被动测绘](/guide/passive)。

### 通知

配置钉钉、飞书、企业微信和通用 Webhook，选择通知语言，并勾选要推送的事件：任务完成或失败、节点离线、新发现风险、证书即将过期、高危端口暴露，以及原有的资产变化事件。保存时，留空的密钥字段表示保持原值不变。每个已配置渠道都可以单独测试。完整说明见 [通知与用户](/guide/access)。

<Shot src="/images/zh/ui/08-notify-settings.png" alt="通知设置" caption="通知设置。密钥只以脱敏状态显示。" />

### 暴露监测

启用后按设定间隔评估已采集资产的证书到期窗口和受监视端口，结果在「暴露监测」页查看。不会对公网发起新的探测。详见 [暴露监测](/guide/monitoring)。

### 扫描节点

设置远程节点使用的 NATS 接入地址（`platform.public_nats_url`），以及扫描器镜像下载地址（`scanner.image_url`）。云主机开机后会从该地址下载镜像归档并加载。若平台没有公网入口，接入地址通常指向 frp 暴露的端口，见 [远程节点与 frp](/guide/frp)。

### 云主机节点

在此保存腾讯云等云账号。密钥只写，并在设置了主密钥时加密保存。下发步骤、机型选择和销毁见 [云节点下发](/guide/cloud)。自动维持节点数量见 [伸缩策略](/guide/autoscale)，该功能默认关闭。

### AWS

配置 EC2 / Elastic IP 只读同步。详见 [AWS 资产源](/guide/aws)。

### AI 助手

可选。填写兼容的接口地址、密钥和模型后，控制台中的助手才可用。不填写时，界面会显示助手未启用。本站不把该功能作为核心能力宣传。

### 账户与安全

修改管理员口令等账户相关设置。首次使用生成口令登录时，会先强制修改口令。

### 用户与权限

管理员可以在此创建用户，并分配管理员、只读或项目成员角色。现有 `admin` 账号不会被锁定，也不能删除自己。详见 [通知与用户](/guide/access)。

## 密钥如何保存

通知 Webhook、签名密钥、云账号密钥、被动测绘 API 密钥以及同类敏感字段都是只写的：读取设置时，接口只返回「已设置」的脱敏状态。当 `SECRET_KEY` 存在时，这些值使用 AES-GCM 加密后写入数据库。没有主密钥时会明文存储，并在启动日志中警告。

## 语言相关设置

- 界面语言：跟随浏览器，或在页头 / 登录页手动选择中文或英文。
- 通知语言：在「系统设置 → 通知」中单独设置。
- 导出报告：跟随导出时的界面语言。
- 后端、扫描器和启动日志：英文。
