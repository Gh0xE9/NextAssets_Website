# 界面与完整流程

本页按「从新建项目到闭环」的顺序展示当前产品界面。所有截图来自本地演示环境：扫描目标是本机测试服务，AWS 画面来自本地 moto 模拟端点，不是真实云账号。口令与令牌已脱敏。

<div class="diagram">

![从新建项目到闭环](/diagrams/lifecycle-zh.svg)

</div>

## 1. 登录与语言

界面提供中文和英文，可在登录页或登录后的页头切换。后端与启动日志为英文。

<div class="na-shot-grid">
<figure>

![登录页](/images/zh/ui/01-login.png)

<figcaption>登录页</figcaption>
</figure>
<figure>

![切换界面语言](/images/zh/ui/11-language-switch.png)

<figcaption>在页头切换界面语言</figcaption>
</figure>
</div>

## 2. 控制台

登录后的控制台汇总项目、任务、资产、在线节点和发现项，并提供资产检索入口。

<Shot src="/images/zh/ui/02-dashboard.png" alt="控制台" caption="控制台。演示数据来自本机环境。" />

## 3. 创建项目、接入节点

先建立项目，再在「节点」页创建扫描节点。创建对话框会给出节点 ID、一次性令牌和启动命令。每个节点使用独立的 NATS 凭证，只能访问自己的主题。

<div class="na-shot-grid">
<figure>

![新建项目](/images/zh/deploy/15-project-create.png)

<figcaption>新建项目</figcaption>
</figure>
<figure>

![创建节点](/images/zh/deploy/10-node-create.png)

<figcaption>创建扫描节点</figcaption>
</figure>
</div>

<Shot src="/images/zh/deploy/11-node-connect-info.png" alt="节点接入信息" caption="节点令牌只显示一次，截图中已脱敏。平台只保存哈希。" />

<Shot src="/images/zh/ui/07-nodes.png" alt="节点列表" caption="节点上线后会出现在节点列表中。" />

## 4. 添加目标并下发扫描

在项目中创建任务：第一步粘贴目标，第二步选择引擎与参数，第三步确认后下发。较大目标列表可以在在线节点之间分片。

<div class="na-shot-grid">
<figure>

![填写目标](/images/zh/deploy/16-task-targets.png)

<figcaption>填写扫描目标</figcaption>
</figure>
<figure>

![任务参数](/images/zh/deploy/17-task-params.png)

<figcaption>引擎与扫描参数</figcaption>
</figure>
</div>

<Shot src="/images/zh/deploy/18-task-confirm.png" alt="确认下发" caption="确认摘要后下发任务。" />

## 5. 任务执行：进度、暂停与恢复

任务详情显示进度、断点、发现的资产和日志。任务可以暂停并从断点恢复；失败后可按系统设置自动重试，节点中断后也可以自动续跑。

<Shot src="/images/zh/ui/05-task-detail.png" alt="任务详情" caption="已完成任务的详情与发现项。" />

<Shot src="/images/zh/lifecycle/task-paused.png" alt="已暂停的任务" caption="演示任务在本地网段扫描过程中被暂停，稍后可从断点恢复。" />

<Shot src="/images/zh/lifecycle/settings-retry.png" alt="重试与自动恢复设置" caption="在系统设置中配置失败重试次数、退避时间，以及节点中断后的自动恢复。" />

## 6. 复核资产与详情标签

资产中心汇总会话中的资产。详情页除了端口响应和 HTTP 证据，还包括目录扫描、爬虫、CORS、Source Map 等标签。

<Shot src="/images/zh/ui/03-assets.png" alt="资产中心" caption="资产中心。" />

<Shot src="/images/zh/ui/04-asset-detail.png" alt="资产详情" caption="资产详情页的总览与标签。" />

<div class="na-shot-grid">
<figure>

![目录扫描](/images/zh/lifecycle/dirscan.png)

<figcaption>目录扫描标签</figcaption>
</figure>
<figure>

![爬虫](/images/zh/lifecycle/crawler.png)

<figcaption>同源爬虫标签</figcaption>
</figure>
<figure>

![CORS](/images/zh/lifecycle/cors.png)

<figcaption>CORS 标签</figcaption>
</figure>
<figure>

![Source Map](/images/zh/lifecycle/sourcemap.png)

<figcaption>Source Map 标签</figcaption>
</figure>
</div>

这些发现来自本机演示站点，用于说明界面，而不是对外部目标的检测教程。

## 7. 变化监控

在项目的「监控与变更」中开启定时复扫，指定本机或授权范围内的目标与端口。复扫后会记录新增端口、标题变化、资产下线与恢复。

<Shot src="/images/zh/lifecycle/monitor-config.png" alt="定时复扫配置" caption="为本地演示地址 127.0.0.21 和 127.0.0.22 配置定时复扫。" />

<Shot src="/images/zh/ui/06-project-monitor.png" alt="变更历史" caption="项目中的变更历史：新增端口、资产下线、恢复上线和标题变化。" />

## 8. 通知

变化可以通过钉钉、飞书、企业微信或通用 Webhook 推送。密钥只以脱敏状态回显。

<Shot src="/images/zh/ui/08-notify-settings.png" alt="通知设置" caption="通知通道与通知语言。密钥已脱敏。" />

## 9. 导出报告

项目或任务可以导出 Excel 或 PDF。报告语言跟随当前界面。

<Shot src="/images/zh/lifecycle/export-menu.png" alt="导出菜单" caption="在项目页选择导出 Excel 或 PDF。" />

<Shot src="/images/zh/lifecycle/export-pdf.png" alt="PDF 报告第一页" caption="导出的项目 PDF 第一页，内容全部是本机 127.0.0.0/8 演示资产。" />

## 10. 同步 AWS 资产

AWS 源把 EC2 与 Elastic IP 以只读方式写入资产中心。本站截图中的自定义端点是本机 `127.0.0.1:4566` 上的 moto 模拟服务，不是真实 AWS 账号。

<div class="na-shot-grid">
<figure>

![AWS 设置](/images/zh/ui/09-aws-settings.png)

<figcaption>测试连接并立即同步。凭证已脱敏，端点指向本地模拟服务。</figcaption>
</figure>
<figure>

![已同步的 AWS 资产](/images/zh/ui/10-aws-assets.png)

<figcaption>同步后的 AWS 资产出现在资产中心，并带有 aws / ec2 / eip 标签。</figcaption>
</figure>
</div>

配置说明见 [AWS 资产源](/guide/aws)。
