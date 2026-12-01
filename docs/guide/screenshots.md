# 界面与完整流程

本页按一次完整测绘的顺序展示当前界面。主流程截图来自 2026 年 11 月 30 日（日本标准时间）的授权测绘：2 台腾讯云 2C2G 节点扫描团队自有域名 `gh0xe9.top`，结果回传到平台。口令与令牌已脱敏。

变化监控、通知和 AWS 同步等部分画面仍来自本机演示或本地 moto 模拟，会在对应小节标明。云账号配置与销毁步骤的细述见 [云节点下发](/guide/cloud)。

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

登录后的控制台用一行指标汇总项目、任务、资产、在线节点、指纹和风险，下面是运行中、排队、今日新增等状态。界面时间按本机时区显示。AI 助手未启用时，只在顶部显示一条提示，不会占掉右侧一列。

<Shot src="/images/live/20-home-dashboard.png" alt="控制台" caption="当前控制台首页。资产数据来自对 gh0xe9.top 的授权云上测绘，界面已按现行布局更新。" />

## 3. 接入扫描节点

可以在本机用一次性令牌接入 compose 扫描器，步骤见 [Lite 自托管部署](/guide/deploy)。要把节点开在云上时，先填写接入地址和镜像下载地址，再按可售规则下发。本次走的是腾讯云 2C2G。

<Shot src="/images/live/03-settings-scanner-node-connect-address.png" alt="节点接入地址" caption="远程节点使用的 NATS 接入地址。" />

<Shot src="/images/live/04-cloud-node-dispatch-form-2c2g.png" alt="云节点下发" caption="选择账号、2C2G 和数量后下发。" />

<Shot src="/images/live/07-nodes-cloud-nodes-online.png" alt="云节点在线" caption="两台云节点已注册并在线。" />

节点数量也可以交给 [伸缩策略](/guide/autoscale) 自动维持，该功能默认关闭。

## 4. 添加目标并下发扫描

在项目中创建任务：第一步粘贴授权目标，第二步选择引擎与参数，第三步确认后下发。可以选择一个或多个在线节点，或留空由平台分配，见 [批量操作](/guide/batch)。

<Shot src="/images/live/09-task-wizard-step1-target.png" alt="填写目标" caption="填写扫描目标。本次目标为授权域名 gh0xe9.top。" />

<Shot src="/images/live/10-task-wizard-step2-params.png" alt="任务参数" caption="端口范围、超时、目录探测与爬虫。" />

<Shot src="/images/live/11-task-wizard-step3-confirm.png" alt="确认下发" caption="确认任务名、节点和所属项目后下发。" />

## 5. 任务执行与结果

任务详情显示进度、发现的资产和日志。任务可以暂停并从断点恢复；失败后可按系统设置自动重试。节点中断后，也可以由其他在线节点续跑。

<Shot src="/images/live/13-task-list-running.png" alt="任务运行中" caption="任务中心：云节点任务运行中。" />

<Shot src="/images/live/14-task-detail-running.png" alt="任务详情运行中" caption="任务详情在扫描过程中的进度。" />

<Shot src="/images/live/15-task-detail-completed.png" alt="任务已完成" caption="任务完成，结果已回传。" />

<Shot src="/images/live/16-task-logs.png" alt="任务日志" caption="日志中的解析地址与开放端口。" />

<Shot src="/images/zh/lifecycle/settings-retry.png" alt="重试与自动恢复设置" caption="在系统设置中配置失败重试，以及节点中断后的自动恢复。该设置画面来自本机演示。" />

## 6. 复核资产

资产中心使用紧凑行高，并可统计敏感信息、API、URL 和 JS 文件数量。列显示可以自定义，见 [资产中心](/guide/assets)。

<Shot src="/images/live/18-asset-center.png" alt="资产中心" caption="资产中心中的测绘结果。" />

<Shot src="/images/live/17-project-detail-tasks.png" alt="项目详情" caption="项目详情中的任务与资产统计。" />

<div class="na-shot-grid">
<figure>

![HTTPS 详情](/images/live/19-asset-detail-https-443.png)

<figcaption>资产详情：443 端口的响应头</figcaption>
</figure>
<figure>

![指纹](/images/live/19a-asset-detail-fingerprint-tab.png)

<figcaption>指纹页签</figcaption>
</figure>
<figure>

![爬虫](/images/live/19b-asset-detail-crawler-tab.png)

<figcaption>爬虫页签</figcaption>
</figure>
<figure>

![证书](/images/live/19c-asset-detail-certificate.png)

<figcaption>证书页签</figcaption>
</figure>
</div>

以下标签页的示例来自本机演示站点，用于说明界面，而不是对外部目标的检测教程：

<div class="na-shot-grid">
<figure>

![目录扫描](/images/zh/lifecycle/dirscan.png)

<figcaption>目录扫描标签（本机演示）</figcaption>
</figure>
<figure>

![CORS](/images/zh/lifecycle/cors.png)

<figcaption>CORS 标签（本机演示）</figcaption>
</figure>
</div>

## 7. 变化监控

在项目的「监控与变更」中开启定时复扫。复扫后会记录新增端口、标题变化、资产下线与恢复。下面两张图来自本机演示环境。

<Shot src="/images/zh/lifecycle/monitor-config.png" alt="定时复扫配置" caption="为本机演示地址配置定时复扫。" />

<Shot src="/images/zh/ui/06-project-monitor.png" alt="变更历史" caption="项目中的变更历史。" />

## 8. 通知

变化可以通过钉钉、飞书、企业微信或通用 Webhook 推送。密钥只以脱敏状态回显。该画面来自本机演示。

<Shot src="/images/zh/ui/08-notify-settings.png" alt="通知设置" caption="通知通道与通知语言。密钥已脱敏。" />

## 9. 导出报告

项目或任务可以导出 Excel 或 PDF。报告语言跟随当前界面。

<Shot src="/images/live/21-report-export-menu.png" alt="导出菜单" caption="在界面中选择导出 Excel 或 PDF。" />

<Shot src="/images/live/22-report-export-done.png" alt="导出完成" caption="PDF 报告导出完成。" />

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

## 11. 用完后销毁云主机

云主机按量计费，验证或扫描结束后应销毁实例。

<Shot src="/images/live/23-cloud-node-terminate-confirm.png" alt="销毁确认" caption="销毁云节点前的确认。" />

<Shot src="/images/live/25-cloud-instances-after-termination.png" alt="销毁后列表为空" caption="销毁后，云实例列表为空。" />

## 12. 后续在控制台里的页面

云上测绘跑通之后，控制台还提供这些日常操作入口，步骤见对应指南：

- [被动测绘](/guide/passive)：从 FOFA / Hunter / Quake 先查总量再拉取，并下发扫描。
- [扫描策略](/guide/schedules)：策略模板与定时扫描。
- [资产变更](/guide/changes)：对比两次扫描的新增、消失和端口变化。
- [暴露监测](/guide/monitoring)：按已有清单检查证书到期和受监视端口。
- [通知与用户](/guide/access)：通知渠道、事件和多用户权限。

## 对话式扫描与检测规则（2026 年 12 月）

用一句话向 AI 助手交代任务：自动创建项目、下发双引擎扫描并回报任务编号。

<Shot src="/images/zh/ai/08-ai-dispatch.png" alt="AI 下发扫描任务" caption="一句话创建项目并下发双引擎扫描，AI 回报任务编号。" />

扫完直接问结果：AI 汇总全部主机与漏洞，包括捕获到的弱口令凭据证据。

<Shot src="/images/zh/ai/09-ai-summary.png" alt="AI 汇总扫描结果" caption="AI 汇总扫描结果：主机、端口、漏洞名称、风险等级与凭证。" />

「检测规则」页承载用户指纹库与 Nuclei 模板库，启用内容随任务下发到扫描节点。

<Shot src="/images/capabilities/zh-rules-fingerprint.png" alt="指纹库" caption="检测规则 → 指纹库：规则列表、批量导入与离线测试。" />

<Shot src="/images/capabilities/zh-rules-nuclei.png" alt="Nuclei 模板库" caption="检测规则 → Nuclei 模板：多文档导入与启停。" />

任务向导新增 Nuclei 引擎勾选与子域名爆破开关；全部命中进入漏洞中心并关联资产。

<Shot src="/images/capabilities/zh-task-wizard.png" alt="任务向导" caption="新建任务向导：Nuclei 引擎与子域名爆破开关。" />

<Shot src="/images/capabilities/zh-vuln-center.png" alt="漏洞中心" caption="漏洞中心：命中关联到资产、项目与来源任务。" />
