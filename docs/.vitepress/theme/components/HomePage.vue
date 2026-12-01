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
        featLead: 'Cloud walkthrough screenshots were taken on 30 November 2026 against the team’s own domain gh0xe9.top, using two Tencent Cloud 2C2G scanner nodes. Console pages added later were recaptured from the current UI. Secrets are redacted. A few settings pages still use a local demo or a local AWS mock, and are labelled as such.',
        features: [
          { n: '01', t: 'Projects, tasks and assets', d: 'Work is organized as project, task and asset. Targets can be IPs, CIDRs, domains or URLs, and can be pinned to one node or sliced across many.' },
          { n: '02', t: 'Cloud scanner nodes', d: 'Save a Tencent Cloud account, publish a scanner image URL, and dispatch a sellable host rule such as 2C2G. Nodes can be enabled or disabled without being deleted: a disabled node is not assigned new work, while in-flight tasks finish on that node. An optional auto-scaling policy (off by default) keeps a min/max pool; new nodes resume interrupted work.' },
          { n: '03', t: 'Passive mapping', d: 'Store official FOFA, Hunter or Quake credentials, query a match count, then pull a chosen number of assets and scan them through the same pipeline.' },
          { n: '04', t: 'Scan strategies', d: 'Apply built-in or saved templates in the task wizard. Schedule cron or interval scans in a chosen timezone, with run-now, history and next-run times.' },
          { n: '05', t: 'Asset Center and Vulnerability Center', d: 'Compact rows, a column picker, and per-asset counts. Vulnerability Center lists corroborated findings across assets (filters, export, and links back to the asset). Weak-credential and unauthenticated-access hits need a supporting fingerprint or identifying response; generic HTTP 200 results are not stored as default passwords.' },
          { n: '06', t: 'Change, monitoring and access', d: 'Compare two scans, watch certificate expiry and critical ports from the inventory, notify on task and risk events, and assign administrator, read-only or project-member roles.' },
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
        deployLead: 'On a fresh host, run ./scripts/up.sh -d (or make env, then docker compose up -d). If .env is missing, scripts/gen-env.sh creates it with random secrets and NATS keys; an existing file is never overwritten. Plain docker compose up still needs a prepared .env. When the platform sits behind NAT, use frp so remote nodes can reach NATS.',
        deployCta: 'Read the deploy guide',
        frpCta: 'Remote nodes and frp',
        filmTitle: 'See the path end to end',
        starTitle: 'Star History',
        starLead: 'GitHub star history for Gh0xE9/NextAssets, from the official Star History chart.',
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
        featLead: '云上测绘流程截图拍摄于 2026 年 11 月 30 日：使用 2 台腾讯云 2C2G 扫描节点，对团队自有域名 gh0xe9.top 做了一次授权测绘。控制台后续页面已按当前界面重新截取。密钥均已脱敏。少量设置页仍来自本机演示或本地 AWS 模拟，文中会单独标明。',
        features: [
          { n: '01', t: '项目、任务与资产', d: '以项目、任务、资产为工作流。目标可以是 IP、网段、域名或 URL，既可指定单节点，也可在多个在线节点之间分片。' },
          { n: '02', t: '云扫描节点', d: '保存腾讯云账号，配置扫描器镜像下载地址，再按可售规则（例如 2C2G）下发。节点可停用而不必删除：停用后不再分配新任务，进行中的任务会跑完。可选的伸缩策略默认关闭，新节点会从断点继续未完成的任务。' },
          { n: '03', t: '被动测绘', d: '在设置中保存 FOFA、Hunter 或 Quake 的官方凭据，先查询命中数量，再按指定条数拉取到本地，并用同一条扫描链路复核。' },
          { n: '04', t: '扫描策略', d: '在新建任务向导中套用内置或自定义模板。可按所选时区做 Cron 或固定间隔的定时扫描，并查看立即运行、历史和下次运行时间。' },
          { n: '05', t: '资产中心与漏洞中心', d: '紧凑行高、可自定义列，并按资产统计数量。漏洞中心汇总已证实的命中，可筛选、导出并跳转到对应资产。弱口令和未授权类命中需要指纹或可识别响应支持，纯 HTTP 200 不会记为默认密码。' },
          { n: '06', t: '变更、监测与权限', d: '对比两次扫描，按已有清单检查证书到期和高危端口，按事件发送通知，并以管理员、只读或项目成员分配权限。' },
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
        deployLead: '全新主机可执行 ./scripts/up.sh -d（或先 make env，再 docker compose up -d）。若缺少 .env，scripts/gen-env.sh 会生成随机密钥和 NATS 密钥；已有文件不会被覆盖。直接执行 docker compose up 时，仍需事先准备好 .env。若平台位于 NAT 之后，可用 frp 让远程节点访问 NATS。',
        deployCta: '阅读部署指南',
        frpCta: '远程节点与 frp',
        filmTitle: '把整条链路看完',
        starTitle: 'Star History',
        starLead: '以 GitHub 仓库 Gh0xE9/NextAssets 为准，图表来自官方 Star History。',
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

    <section class="na-band">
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

    <section class="na-section na-star-history" aria-labelledby="star-history-heading">
      <h2 id="star-history-heading">{{ t.starTitle }}</h2>
      <p class="sec-lead">{{ t.starLead }}</p>
      <a
        href="https://www.star-history.com/#Gh0xE9/NextAssets&Date"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="https://api.star-history.com/svg?repos=Gh0xE9/NextAssets&type=Date"
          alt="Star History Chart for Gh0xE9/NextAssets"
          loading="lazy"
        />
      </a>
    </section>
  </div>
</template>
