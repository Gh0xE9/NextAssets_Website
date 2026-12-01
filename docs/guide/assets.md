# 资产中心

资产中心汇总所有项目中已经发现的资产。下面说明当前版本里的列表形态、列显示设置、数量统计，以及如何从一条资产进入详情。截图来自 2026 年 11 月 30 日对授权域名 `gh0xe9.top` 的云上测绘；列表里也可能包含更早的本机演示数据。

批量勾选、Shift 连选和批量删除见 [批量操作](/guide/batch)。

## 紧凑列表

每一行压缩为单行，高度大约 40px。来源任务默认只显示一个标签，其余收成「+N」，指针悬停可以看到完整列表。

<Shot src="/images/live/18-asset-center.png" alt="资产中心" caption="紧凑行高的资产列表，以及顶部的数量统计卡片。" />

在较窄的窗口里，新增的统计列可能需要横向滚动。可以把不常用的列隐藏掉，见下一节。

## 自定义显示列

刷新按钮旁边有一个齿轮按钮。打开后可以勾选要显示的列，设置会保存在本机浏览器中，也可以一键恢复默认。项目详情和任务详情里的资产表使用同样的列设置入口。

建议保留 IP、域名、端口和标题，并按需要打开敏感信息、API 接口、URL、JS 文件、漏洞等统计列。

## 数量统计

资产中心顶部增加了敏感信息、API 接口、URL、JS 文件的汇总卡片。表格中对应的列显示**这一条资产**上已经发现的数量：

- 数量为 0 时显示为灰色。
- 点击数字会进入该资产详情，并打开对应的页签。

漏洞已经关联到单条资产。顶部的「漏洞」卡片显示总数，表格中也可以打开漏洞列；点击数字会进入该资产详情的「漏洞」页签。

## 导出

列表右上角提供「导出全部 CSV」和「导出全部 JSON」。导出的是**当前筛选条件匹配的全部资产**，不是只导出已经加载到当前页的行，最多 50,000 条。勾选若干行后，还可以导出选中资产的报告。项目页和任务页仍然可以导出 Excel 和 PDF，见 [功能说明](/guide/features)。

## 资产详情

详情页保留基本信息、端口响应、HTTP 头，并按页签展示指纹、爬虫、证书、目录探测、CORS、Source Map、API、敏感信息和漏洞等证据。

<Shot src="/images/capabilities/zh-asset-detail-vulns.png" alt="资产详情中的漏洞页签" caption="资产详情的「漏洞」页签。此画面来自本机演示容器 172.21.0.1:6080，用于说明漏洞如何关联到单条资产。" />

<div class="na-shot-grid">
<figure>

![HTTPS 响应头](/images/live/19-asset-detail-https-443.png)

<figcaption>资产详情：HTTPS 443 的响应头</figcaption>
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

这些页面上的发现用于说明产品如何呈现测绘结果。请只对授权目标启用目录探测和爬虫。
