# Lite 自托管部署

本指南说明如何从源码构建并启动当前版本的平台与扫描节点。截图来自一次真实的本地部署（终端与浏览器在同一桌面），口令、令牌和初始账户种子已脱敏。

请只扫描你拥有或已获授权的目标。下文中的演示目标是 compose 网络里临时启动的本机容器。

全新主机推荐执行 `./scripts/up.sh -d`。它会在缺少 `.env` 时调用 `scripts/gen-env.sh`，根据 `.env.example` 生成随机密钥和 NATS callout 密钥，再以后台方式启动 compose。`make env` 只负责生成文件；`make up` 等价于先生成再执行前台的 `docker compose up`（不会加上 `-d`）。若 `.env` 已经存在，生成脚本不会改动它。

直接执行 `docker compose up` 时，必须事先准备好 `.env`，因为 Compose 不会自行补全密钥。也可以继续手动复制 `.env.example` 后编辑。若要把扫描器开到云主机，或平台位于 NAT 之后，请接着阅读 [云节点下发](/guide/cloud) 与 [远程节点与 frp](/guide/frp)。

## 0. 环境要求

- 一台已安装 Docker 与 Compose v2 插件的 Linux 主机（`docker compose version` 能打印版本），以及 `git`、`openssl`。
- 端口：Web `18080`（所有 API 都需要登录）；NATS `14222`（默认绑定 `127.0.0.1`，只有接入远程节点时才需要对外暴露）。
- 构建镜像需要能访问 npm 和 Go 模块代理；可在 `.env` 中设置 `NPM_REGISTRY` / `GOPROXY` 使用镜像。

<Shot src="/images/zh/deploy/01-prerequisites.png" alt="环境要求" caption="部署前检查 Docker、Compose、git 和 openssl。" />

## 1. 获取源码

```bash
git clone https://github.com/Gh0xE9/NextAssets.git
cd NextAssets
```

<Shot src="/images/zh/deploy/02-clone.png" alt="克隆仓库" caption="克隆源码。若公开镜像的提交落后于最新源码，请以你实际检出的版本为准。" />

## 2. 配置 `.env`

推荐先生成，再构建并启动（`./scripts/up.sh` 会做同样的事；若要用 `-d` 后台启动，把参数传给脚本即可）：

```bash
./scripts/gen-env.sh
# 可按需修改 ADMIN_PASSWORD、WEB_BIND、NPM_REGISTRY、GOPROXY 等
docker compose --profile agent build
docker compose up -d
```

若 `.env` 已存在，`gen-env.sh` 不会改动它。生成 NATS callout 密钥需要本机有一次 Go 环境，或已经编译出 `backend/nextassets`。若要手动填写：

```bash
cp .env.example .env
# 把四个基础设施口令替换成长随机串
for k in POSTGRES_PASSWORD REDIS_PASSWORD NATS_TOKEN NATS_SYS_PASSWORD; do
  sed -i "s/^$k=.*/$k=$(openssl rand -hex 24)/" .env
done
# 用于按节点签发 NATS 凭证的账户密钥：第 1 行是种子（SA...），第 2 行是公钥（A...）
docker run --rm natsio/nats-box nk -gen account -pubout > /tmp/nk.txt
sed -i "s/^NATS_CALLOUT_SEED=.*/NATS_CALLOUT_SEED=$(sed -n 1p /tmp/nk.txt)/; s/^NATS_CALLOUT_ISSUER=.*/NATS_CALLOUT_ISSUER=$(sed -n 2p /tmp/nk.txt)/" .env
rm -f /tmp/nk.txt
# 用于加密云凭证、AI 密钥和通知 Webhook 的主密钥（请备份；没有它将无法解密已保存的密钥）
sed -i "s/^SECRET_KEY=.*/SECRET_KEY=$(openssl rand -hex 32)/" .env
```

<Shot src="/images/zh/deploy/03-env.png" alt="配置环境变量" caption="`.env` 中的口令与种子已脱敏。NATS 公钥可以出现在日志中，种子必须保密。" />

| 变量 | 作用 |
| --- | --- |
| `POSTGRES_PASSWORD` / `REDIS_PASSWORD` | 数据库与 Redis 口令，必填 |
| `NATS_TOKEN` | 平台连接 NATS 的口令（用户 `platform`），必填 |
| `NATS_SYS_PASSWORD` | NATS 系统账户口令，删除或重置节点时用于断开连接，必填 |
| `NATS_CALLOUT_SEED` / `NATS_CALLOUT_ISSUER` | 按节点签发凭证的密钥，必填。若已安装 Go，也可以在 `backend` 目录运行 `go run . gen-nats-key` |
| `ADMIN_USER` / `ADMIN_PASSWORD` | 管理员账户。若 `ADMIN_PASSWORD` 为空，首次启动会生成随机口令，并要求第一次登录时修改 |
| `SECRET_KEY` | 加密敏感配置的主密钥，建议设置 |
| `WEB_BIND` / `WEB_PORT` | Web 监听地址，默认 `0.0.0.0:18080`；若只需本机访问可改为 `127.0.0.1` |
| `NATS_BIND` / `NATS_PORT` | NATS 监听地址，默认 `127.0.0.1:14222` |
| `SCANNER_NODE_ID` / `SCANNER_NODE_TOKEN` | 本机扫描节点凭证，在第 6 步填写 |

## 3. 构建镜像

全部镜像由本地源码构建（`nextassets-platform` 包含前端和后端，`nextassets-scanner` 是扫描节点），不依赖预先发布的 Docker Hub 镜像。

```bash
docker compose --profile agent build
docker images | grep nextassets
```

<Shot src="/images/zh/deploy/04-build-images.png" alt="构建镜像" caption="本地构建平台镜像与扫描器镜像。" />

## 4. 启动平台

```bash
docker compose up -d
docker compose ps
```

平台包含 4 个服务：PostgreSQL 16、Redis 7、NATS 2（JetStream + 按节点鉴权）和平台后端。首次启动会自动建表并执行迁移。

<Shot src="/images/zh/deploy/05-compose-up.png" alt="启动服务" caption="四个平台服务启动后的状态。" />

## 5. 首次登录并修改口令

当 `ADMIN_PASSWORD` 为空时，初始口令只出现在第一次启动的后端日志中：

```bash
docker compose logs backend | grep -A2 "admin account initialized"
```

<Shot src="/images/zh/deploy/06-admin-password-log.png" alt="初始口令日志" caption="初始口令只在首次初始化日志中出现，截图已脱敏。" />

打开 `http://<服务器 IP>:18080`，使用 `admin` 和初始口令登录：

<Shot src="/images/zh/deploy/07-login.png" alt="登录" caption="使用初始管理员账户登录。" />

使用生成的口令登录后，必须先完成「修改管理员口令」才能继续：

<div class="na-shot-grid">
<figure>

![强制修改口令](/images/zh/deploy/08-force-change-password.png)

<figcaption>首次登录强制修改口令</figcaption>
</figure>
<figure>

![控制台](/images/zh/deploy/09-dashboard.png)

<figcaption>修改口令后进入控制台</figcaption>
</figure>
</div>

## 6. 添加并接入扫描节点

1. 在「节点」页点击「添加节点」，填写名称后创建并生成接入命令。

   <Shot src="/images/zh/deploy/10-node-create.png" alt="添加节点" caption="创建扫描节点。" />

2. 对话框给出节点 ID、节点令牌和启动命令。**令牌只显示一次**；平台只保存哈希，丢失后需要从节点操作中重置。每个节点使用独立的 NATS 凭证，只能访问自己的主题；删除节点或重置令牌会立即断开连接。

   <Shot src="/images/zh/deploy/11-node-connect-info.png" alt="接入信息" caption="节点令牌已脱敏。" />

3. **本机节点**（与平台在同一台机器、走 compose 网络）：把节点 ID 和令牌写入 `.env`，再启动 `scanner` 服务。

   ```bash
   # .env
   SCANNER_NODE_ID=<对话框中的节点 ID>
   SCANNER_NODE_TOKEN=<对话框中的令牌>

   docker compose --profile agent up -d scanner
   docker compose logs scanner | tail
   ```

   日志显示已连接 NATS 并订阅 `scan.tasks.<ID>` 后，节点即已接入：

   <Shot src="/images/zh/deploy/12-scanner-up.png" alt="启动本机节点" caption="本机扫描器已连接 NATS。" />

   回到「节点」页，节点状态为在线：

   <Shot src="/images/zh/deploy/13-node-online.png" alt="节点在线" caption="节点显示为在线。" />

4. **远程节点**：在「系统设置 → 扫描节点」填写节点接入地址（例如 `nats://<平台公网 IP>:14222`），把 `.env` 中的 `NATS_BIND` 改为 `0.0.0.0`，执行 `docker compose up -d nats`，并在防火墙中只放行扫描器 IP。然后在扫描机上执行对话框中的 Docker 或二进制启动命令。

**GeoLite2**：受 MaxMind EULA 限制，仓库不附带 GeoLite2-City.mmdb / GeoLite2-ASN.mmdb。如需 ASN 与地理位置数据，请自行下载并放到 `./scanner/mmdb/`（在扫描容器内只读挂载为 `/app/mmdb`）。没有这些文件也可以扫描。

## 7. 第一个项目和扫描

> 只扫描你拥有或已获授权的目标。下面的演示目标是 compose 网络中的临时 nginx 容器。

```bash
docker run -d --name demo-web --network nextassets_default nginx:alpine
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' demo-web
```

<Shot src="/images/zh/deploy/14-demo-target.png" alt="演示目标" caption="在 compose 网络中启动临时演示站点，并查看其容器 IP。" />

1. 「项目」→「新建项目」。

   <Shot src="/images/zh/deploy/15-project-create.png" alt="新建项目" caption="新建项目。" />

2. 打开项目并创建任务。第一步粘贴目标（IP、网段、域名和 URL 可混合，平台会自动识别）：

   <Shot src="/images/zh/deploy/16-task-targets.png" alt="填写目标" caption="填写扫描目标。" />

3. 第二步选择引擎和参数。NextAssets 引擎还可以截图、做目录探测（内置小词表、有速率限制）以及同源爬虫：

   <Shot src="/images/zh/deploy/17-task-params.png" alt="任务参数" caption="选择引擎与参数。" />

4. 第三步确认摘要并下发：

   <Shot src="/images/zh/deploy/18-task-confirm.png" alt="确认下发" caption="确认后下发任务。" />

5. 任务完成后，可在项目、任务详情和资产详情中查看结果。任务支持暂停、从断点恢复和失败重试；项目页可以导出 Excel / PDF，并在「监控与变更」中开启定时复扫与通知。

   <Shot src="/images/zh/deploy/19-project-tasks.png" alt="项目任务列表" caption="项目中的任务列表。" />

   <Shot src="/images/zh/deploy/20-task-detail.png" alt="任务详情" caption="任务详情。" />

   <Shot src="/images/zh/deploy/21-asset-detail.png" alt="资产详情" caption="资产详情。" />

## 8. 排障

```bash
docker compose --profile agent ps -a                      # 服务状态
docker compose exec -T backend wget -qO- http://nats:8222/healthz
docker compose logs --tail 50 backend                     # 平台日志
docker compose logs --tail 50 scanner                     # 节点日志
```

<Shot src="/images/zh/deploy/22-troubleshooting.png" alt="排障" caption="查看服务状态与近期日志。" />

- **`docker compose` 提示某个变量必须在 `.env` 中设置**：该变量为空，回到第 2 步。
- **`backend` 不断重启并出现 `Redis connection failed: … i/o timeout`（或 NATS 超时）**：容器之间不通，常见原因是主机防火墙丢弃了 Docker 网桥转发。检查 `iptables -S FORWARD`（以及 `iptables-legacy -S FORWARD`）是否为默认 DROP，为 Docker 网桥（`br-*`）放行转发后重启。
- **构建在 `pnpm install` 时失败并出现 `ERR_PNPM_LOCKFILE_CONFIG_MISMATCH`**：检出的代码过旧，先更新再重新构建。
- **节点一直显示「未连接」**：查看 `docker compose logs scanner`。`Authorization Violation` 表示 ID 或令牌不正确（令牌只显示一次；从节点操作中重置，更新 `.env` 后执行 `docker compose --profile agent up -d scanner`）。远程节点还要检查接入地址、`NATS_BIND` 和防火墙。
- **丢失了初始口令**：它只出现在第一次初始化的日志中。如果还没有业务数据，可以用 `docker compose down -v` 删除数据卷后再 `up -d`（这会删除全部数据）。
- **PDF 导出失败**：平台镜像已内置 CJK 字体；若使用自行编译的二进制，请安装如 `wqy-zenhei` 的 TrueType 中文字体，或把 `NEXTASSETS_PDF_FONT` 指向 `.ttf` / `.ttc` 文件。
- **升级**：`git pull && docker compose --profile agent build && docker compose --profile agent up -d`。

业务配置保存在 `system_settings` 表中，在「系统设置」页编辑。详见 [系统配置](/guide/configuration)。
