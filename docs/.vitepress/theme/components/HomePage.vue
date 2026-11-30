<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import PromoVideo from './PromoVideo.vue'
import AssetMapAnimation from './AssetMapAnimation.vue'

const props = defineProps<{ lang?: 'zh' | 'en' }>()
const isEn = computed(() => props.lang === 'en')
const prefix = computed(() => (isEn.value ? '/en' : ''))

const t = computed(() =>
  isEn.value
    ? {
        kicker: 'Gh0xE9  ·  Self-hosted ASM',
        title: 'NextAssets',
        subtitle: 'Attack surface management you run yourself',
        lead: 'Build projects, dispatch scanner nodes in your own cloud, and keep a single inventory of ports, fingerprints and evidence — on infrastructure you control.',
        note: 'NextAssets is an attack-surface management and asset-mapping platform. It is not a SAST product, and it is not an automated-attack tool. Only scan addresses you own or are authorized to test.',
        ctaStart: 'Lite deploy guide',
        ctaCloud: 'Cloud nodes',
        ctaShots: 'Full walkthrough',
        ctaGithub: 'GitHub repository',
        featTitle: 'What the current product covers',
        featLead: 'The walkthrough screenshots on this site were taken on 30 November 2026 against the team’s own domain gh0xe9.top, using two Tencent Cloud 2C2G scanner nodes. Secrets are redacted. A few settings pages still use a local demo or a local AWS mock, and are labelled as such.',
        features: [
          { n: '01', t: 'Projects, tasks and assets', d: 'Work is organized as project, task and asset. Targets can be IPs, CIDRs, domains or URLs, and can be pinned to one node or sliced across many.' },
          { n: '02', t: 'Cloud scanner nodes', d: 'Save a Tencent Cloud account, publish a scanner image URL, and dispatch the cheapest suitable host rule (for example 2C2G). Nodes install themselves and register over NATS.' },
          { n: '03', t: 'Auto-scaling policy', d: 'On the Nodes page, a policy can keep a min/max pool of cloud scanners. It is off by default. New nodes resume interrupted tasks from their checkpoint.' },
          { n: '04', t: 'Asset Center', d: 'Compact rows, a column picker, and per-asset counts for sensitive findings, API endpoints, URLs and JavaScript files. Counts link through to the matching detail tab.' },
          { n: '05', t: 'Batch operations', d: 'Lists support checkboxes, Shift-click ranges and a selection bar. Task filters and the new-task node picker accept multiple values.' },
          { n: '06', t: 'Evidence, change and export', d: 'Each asset keeps HTTP, certificate, crawler, CORS and fingerprint evidence. Projects can rescan on a schedule, notify, and export Excel or PDF.' },
        ],
        stillTitle: 'The product, as it runs',
        stillLead: 'These stills are from the same authorized walkthrough: node dispatch, an online cloud pool, the scan of gh0xe9.top, and the results in Asset Center.',
        stills: [
          { src: '/images/live/20-home-dashboard-en.png', alt: 'NextAssets dashboard after the cloud scan', cap: 'Dashboard' },
          { src: '/images/live/04-cloud-node-dispatch-form-2c2g.png', alt: 'Dispatch form for two 2C2G cloud scanner nodes', cap: 'Cloud dispatch' },
          { src: '/images/live/07-nodes-cloud-nodes-online-en.png', alt: 'Two cloud scanner nodes online', cap: 'Nodes online' },
          { src: '/images/live/18-asset-center-en.png', alt: 'Asset Center with compact rows and count columns', cap: 'Asset Center' },
          { src: '/images/live/15-task-detail-completed-en.png', alt: 'Completed task detail with discovered assets', cap: 'Task results' },
          { src: '/images/live/19-asset-detail-https-443-en.png', alt: 'Asset detail for HTTPS on port 443', cap: 'Asset detail' },
        ],
        deployTitle: 'Start on your own machine',
        deployLead: 'Copy .env.example, fill in the required secrets, then run docker compose up. Automatic .env generation is a planned follow-up, not in this build. When the platform sits behind NAT, use frp so remote nodes can reach NATS.',
        deployCta: 'Read the deploy guide',
        frpCta: 'Remote nodes and frp',
        filmTitle: 'See the path end to end',
      }
    : {
        kicker: 'Gh0xE9  ·  自托管攻击面管理',
        title: 'NextAssets',
        subtitle: '由你自己运行的攻击面管理与资产测绘',
        lead: '在自己的基础设施上建立项目、在自有云账号里下发扫描节点，并把端口、指纹和证据汇总到同一份资产清单。',
        note: 'NextAssets 是攻击面管理与资产测绘平台，不是 SAST，也不是自动化攻击工具。请只扫描你拥有或已获授权的目标。',
        ctaStart: 'Lite 部署指南',
        ctaCloud: '云节点下发',
        ctaShots: '完整流程',
        ctaGithub: 'GitHub 仓库',
        featTitle: '当前版本覆盖的能力',
        featLead: '本站流程截图拍摄于 2026 年 11 月 30 日：使用 2 台腾讯云 2C2G 扫描节点，对团队自有域名 gh0xe9.top 做了一次授权测绘。密钥均已脱敏。少量设置页仍来自本机演示或本地 AWS 模拟，文中会单独标明。',
        features: [
          { n: '01', t: '项目、任务与资产', d: '以项目、任务、资产为工作流。目标可以是 IP、网段、域名或 URL，既可指定单节点，也可在多个在线节点之间分片。' },
          { n: '02', t: '云扫描节点', d: '保存腾讯云账号，配置扫描器镜像下载地址，再按可售规则（例如 2C2G）下发。节点开机后自动安装并经 NATS 注册。' },
          { n: '03', t: '伸缩策略', d: '在节点页可配置最少 / 最多在线节点。默认关闭。新节点上线后，会从断点继续未完成的任务。' },
          { n: '04', t: '资产中心', d: '单行紧凑列表、可记住的列显示设置，以及敏感信息、API 接口、URL、JS 文件的数量统计。点击数字可进入对应详情页签。' },
          { n: '05', t: '批量操作', d: '资产、任务、项目和节点列表支持勾选、Shift 连选和批量操作条。任务筛选与新建任务时的节点选择支持多值。' },
          { n: '06', t: '证据、变化与导出', d: '资产详情保留 HTTP、证书、爬虫、CORS 与指纹等证据。项目可定时复扫、发送通知，并导出 Excel 或 PDF。' },
        ],
        stillTitle: '实际运行中的产品',
        stillLead: '这些画面来自同一次授权测绘：下发云节点、节点上线、扫描 gh0xe9.top，以及资产中心里的结果。',
        stills: [
          { src: '/images/live/20-home-dashboard.png', alt: '云上扫描完成后的 NextAssets 控制台', cap: '控制台' },
          { src: '/images/live/04-cloud-node-dispatch-form-2c2g.png', alt: '下发 2 台 2C2G 云扫描节点的表单', cap: '云节点下发' },
          { src: '/images/live/07-nodes-cloud-nodes-online.png', alt: '两台云扫描节点已在线', cap: '节点在线' },
          { src: '/images/live/18-asset-center.png', alt: '带紧凑行高与数量列的资产中心', cap: '资产中心' },
          { src: '/images/live/15-task-detail-completed.png', alt: '已完成任务的详情与发现资产', cap: '任务结果' },
          { src: '/images/live/19-asset-detail-https-443.png', alt: '443 端口 HTTPS 资产详情', cap: '资产详情' },
        ],
        deployTitle: '从自己的机器开始',
        deployLead: '复制 .env.example，填好必要密钥，然后执行 docker compose up。自动生成 .env 仍是后续计划，当前版本需要手动准备。若平台位于 NAT 之后，可用 frp 让远程节点访问 NATS。',
        deployCta: '阅读部署指南',
        frpCta: '远程节点与 frp',
        filmTitle: '把整条链路看完',
      }
)
</script>

<template>
  <div class="na-home">
    <section class="na-hero">
      <div class="na-hero-bg" aria-hidden="true" />
      <div class="na-hero-inner">
        <div class="na-hero-copy">
          <div class="na-wordmark">
            <img :src="withBase('/brand/icon.png')" width="72" height="72" alt="" />
            <span class="na-wordmark-text">NEXT<span>ASSETS</span></span>
          </div>
          <div class="na-kicker">{{ t.kicker }}</div>
          <h1>
            {{ t.title }}
            <span>{{ t.subtitle }}</span>
          </h1>
          <p class="lead">{{ t.lead }}</p>
          <p class="note">{{ t.note }}</p>
          <div class="na-actions">
            <a class="na-btn primary" :href="withBase(prefix + '/guide/deploy')">{{ t.ctaStart }}</a>
            <a class="na-btn ghost" :href="withBase(prefix + '/guide/cloud')">{{ t.ctaCloud }}</a>
            <a class="na-btn ghost" :href="withBase(prefix + '/guide/screenshots')">{{ t.ctaShots }}</a>
            <a
              class="na-btn ghost"
              href="https://github.com/Gh0xE9/NextAssets"
              target="_blank"
              rel="noopener noreferrer"
            >{{ t.ctaGithub }}</a>
          </div>
        </div>
        <div class="na-hero-film">
          <p class="na-film-label">{{ t.filmTitle }}</p>
          <PromoVideo :lang="isEn ? 'en' : 'zh'" />
        </div>
      </div>
    </section>

    <section class="na-band na-band-dark">
      <div class="na-wrap">
        <AssetMapAnimation :lang="isEn ? 'en' : 'zh'" />
      </div>
    </section>

    <section class="na-section">
      <h2>{{ t.stillTitle }}</h2>
      <p class="sec-lead">{{ t.stillLead }}</p>
      <div class="na-stills">
        <figure v-for="shot in t.stills" :key="shot.src">
          <img :src="withBase(shot.src)" :alt="shot.alt" loading="lazy" />
          <figcaption>{{ shot.cap }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="na-section">
      <h2>{{ t.featTitle }}</h2>
      <p class="sec-lead">{{ t.featLead }}</p>
      <div class="na-grid">
        <article v-for="item in t.features" :key="item.n" class="na-card">
          <div class="num">{{ item.n }}</div>
          <h3>{{ item.t }}</h3>
          <p>{{ item.d }}</p>
        </article>
      </div>
    </section>

    <section class="na-section na-deploy">
      <h2>{{ t.deployTitle }}</h2>
      <p class="sec-lead">{{ t.deployLead }}</p>
      <div class="na-actions">
        <a class="na-btn primary" :href="withBase(prefix + '/guide/deploy')">{{ t.deployCta }}</a>
        <a class="na-btn ghost" :href="withBase(prefix + '/guide/frp')">{{ t.frpCta }}</a>
      </div>
    </section>

    <p class="na-home-foot">
      <template v-if="isEn">
        Source is published at
        <a href="https://github.com/Gh0xE9/NextAssets" target="_blank" rel="noopener noreferrer">GitHub.com/Gh0xE9/NextAssets</a>.
        This site describes the current product. If a public mirror is a commit behind, treat the documentation as describing the product you build from the latest source.
        Author site:
        <a href="https://gh0xe9.top" target="_blank" rel="noopener noreferrer">gh0xe9.top</a>.
      </template>
      <template v-else>
        源代码发布在
        <a href="https://github.com/Gh0xE9/NextAssets" target="_blank" rel="noopener noreferrer">GitHub.com/Gh0xE9/NextAssets</a>。
        本站描述的是当前产品。若公开镜像的提交落后于最新源码，请以最新源码构建的产品为准。作者站点：
        <a href="https://gh0xe9.top" target="_blank" rel="noopener noreferrer">gh0xe9.top</a>。
      </template>
    </p>
  </div>
</template>
