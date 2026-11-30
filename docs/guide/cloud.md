# 云节点下发

把扫描器开在你自己的云账号里，由平台完成选型、安装和注册。本页以腾讯云为例，按一次真实下发的顺序说明。截图拍摄于 2026 年 11 月 30 日（日本标准时间），使用广州地域 2 台按量计费的 2C2G 主机，对授权域名 `gh0xe9.top` 做测绘。凭证只显示为「已设置」，截图中没有密钥。

AWS 密钥到位后，也可以用同样的「云节点」流程下发 EC2；当前文档以已经跑通的腾讯云为准。导入 EC2 / Elastic IP 到资产中心是另一件事，见 [AWS 资产源](/guide/aws)。

请只对你拥有或已获授权的目标发起扫描。云主机会产生按量费用，用完请及时销毁。

## 1. 保存云账号

打开「系统设置 → 云节点」，添加一个腾讯云账号：填写名称、默认地域（例如 `ap-guangzhou`）和密钥。密钥只写，接口只回传「已设置」；配置了 `SECRET_KEY` 时会加密保存。

镜像、VPC、子网和安全组都可以留空。留空时，平台会在该地域自动选择可用的 Ubuntu 镜像和默认网络。系统盘默认 20 GB。

<Shot src="/images/live/02-settings-cloud-accounts.png" alt="云账号列表" caption="系统设置中的腾讯云账号。凭证只显示「已设置」。" />

## 2. 填写节点接入地址

远程节点必须能连上平台的 NATS。在「系统设置 → 扫描节点」填写「节点接入地址」，也就是 `platform.public_nats_url`，例如 `nats://<平台可达地址>:14222`。

若平台本身没有公网入口，需要先用 frp 把本地 NATS 端口转到一台有公网 IP 的服务器，再把这个地址填成 frps 那一侧的主机和端口。步骤见 [远程节点与 frp](/guide/frp)。同时把部署环境中的 `NATS_BIND` 按需要改为允许该隧道访问，并限制来源地址。

<Shot src="/images/live/03-settings-scanner-node-connect-address.png" alt="节点接入地址" caption="远程扫描节点使用的 NATS 接入地址。" />

## 3. 提供扫描器镜像下载地址

云主机通常拿不到你本机的 Docker 镜像。在「系统设置 → 扫描节点」填写「镜像下载地址」（`scanner.image_url`）：一个可匿名或可预签名访问的 HTTPS 地址，指向扫描器镜像的归档包（例如放在对象存储中的 `.tar`）。实例开机后会下载并 `docker load`，再启动扫描器。

请不要把带密钥的下载地址写进仓库或截图。地址本身按敏感配置保存。

## 4. 选择机型并下发

打开「分布式节点 → 云节点」。平台会从云上拉取当前可售主机规则。本次实机验证时，广州地域没有 1C1G 或 1C2G，最低可售规则是 2C2G（对应 `S5.MEDIUM2` 这类规格）。请按页面上的实时规则选择，尽量选够用的最低档。

<Shot src="/images/live/04a-cloud-host-rule-list.png" alt="可售主机规则" caption="从云上实时拉取的可售主机规则。" />

<Shot src="/images/live/04-cloud-node-dispatch-form-2c2g.png" alt="下发表单" caption="选择账号、2C2G 规则和数量 2。" />

确认前会提示可能产生费用：

<Shot src="/images/live/05-cloud-node-dispatch-confirm.png" alt="开通确认" caption="下发确认，提醒按量计费。" />

提交后，实例先处于创建中：

<Shot src="/images/live/06-cloud-node-dispatch-submitted.png" alt="已提交" caption="下发已提交，实例创建中。" />

## 5. 等待节点上线

cloud-init 会安装 Docker、加载扫描器镜像，并用节点令牌连接 NATS。首次安装若碰到系统自动更新占用 `dpkg` 锁，安装脚本会等待后重试。节点出现在「扫描节点」列表且状态为在线后，就可以下发任务。

<Shot src="/images/live/07-nodes-cloud-nodes-online.png" alt="云节点在线" caption="两台云节点已自动注册并在线。" />

<Shot src="/images/live/08-cloud-instances-running.png" alt="云实例运行中" caption="云节点列表中的实例处于运行状态。" />

## 6. 创建任务并查看回传

在项目中新建任务，填写授权目标，选择端口与探测选项，并指定刚上线的云节点（或留空由平台分配）。较大目标列表可以在多个在线节点之间分片，见 [批量操作](/guide/batch)。

<Shot src="/images/live/09-task-wizard-step1-target.png" alt="填写目标" caption="第 1 步：填写授权扫描目标。" />

<Shot src="/images/live/10-task-wizard-step2-params.png" alt="扫描参数" caption="第 2 步：端口范围、超时、目录探测与爬虫。" />

<Shot src="/images/live/11-task-wizard-step3-confirm.png" alt="确认任务" caption="第 3 步：任务名、指定节点和所属项目。" />

任务完成后，资产、端口、指纹和证书会出现在任务详情与资产中心。本次对 `gh0xe9.top` 的测绘使用云主机上的真实 DNS，而不是开发环境里的假 IP。

<Shot src="/images/live/15-task-detail-completed.png" alt="任务完成" caption="任务完成，结果已回传到平台。" />

<Shot src="/images/live/16-task-logs.png" alt="任务日志" caption="日志中的解析地址与开放端口。" />

完整的界面步骤还写在 [界面与完整流程](/guide/screenshots)。

## 7. 销毁云主机

验证或扫描结束后，在「云节点」中销毁实例，避免继续计费。销毁前会再次确认。销毁后请核对该云账号下已无正在运行的扫描实例。

<Shot src="/images/live/23-cloud-node-terminate-confirm.png" alt="销毁确认" caption="销毁云节点前的确认。" />

<Shot src="/images/live/25-cloud-instances-after-termination.png" alt="销毁后列表为空" caption="销毁后，云实例列表为空。" />

若希望节点数量按规则自动维持，而不是每次手工下发，见 [伸缩策略](/guide/autoscale)。策略默认关闭，不会自动开机器。
