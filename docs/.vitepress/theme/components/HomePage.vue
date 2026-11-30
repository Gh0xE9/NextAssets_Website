<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ lang?: 'zh' | 'en' }>()
const isEn = computed(() => props.lang === 'en')

const t = computed(() =>
  isEn.value
    ? {
        kicker: 'Self-hosted ASM',
        title: 'NextAssets',
        subtitle: 'Self-hosted attack surface management',
        lead: 'Build projects, connect scanner nodes, inventory assets, and keep watching for change — on infrastructure you control.',
        note: 'NextAssets is an attack-surface management and asset-mapping platform. It is not a SAST product, and it is not an automated-attack tool. Only scan addresses you own or are authorized to test.',
        ctaStart: 'Lite deploy guide',
        ctaFeatures: 'Features',
        ctaShots: 'UI and lifecycle',
        ctaGithub: 'GitHub repository',
        heroAlt: 'NextAssets dashboard in English, running in a local demo',
        featTitle: 'What the current product covers',
        featLead: 'The pages and screenshots on this site were taken from the current self-hosted build, against local demo services and a local AWS mock.',
        features: [
          { n: '01', t: 'Projects, nodes and targets', d: 'Work is organized as project, task and asset. Targets can be IPs, CIDRs, domains or URLs in the same list, and can be sliced across online nodes.' },
          { n: '02', t: 'Distributed scanning', d: 'Scanner nodes register over NATS JetStream. Each node receives its own credentials and can only reach its own task, result, heartbeat and cancel subjects.' },
          { n: '03', t: 'Pause, resume and retry', d: 'A task records a checkpoint. You can pause and resume it, retry a failed task, and automatically resume work when a node returns.' },
          { n: '04', t: 'Asset detail', d: 'Each asset keeps HTTP evidence plus tabs for directory probing, the same-origin crawler, CORS, Source Map, fingerprints and related findings.' },
          { n: '05', t: 'Change monitoring', d: 'A project can run scheduled rescans and keep a history of new ports, title changes, assets going offline and assets coming back online.' },
          { n: '06', t: 'Notifications', d: 'Changes can be pushed to DingTalk, Feishu, WeCom or a generic webhook. The notification language is set independently of the UI language.' },
          { n: '07', t: 'Excel and PDF export', d: 'A project or a task can be exported as xlsx or PDF. The report follows the UI language.' },
          { n: '08', t: 'AWS asset source', d: 'EC2 instances and Elastic IPs are imported with the official AWS SDK for Go v2 through read-only Describe APIs. Credentials are masked in the API and encrypted at rest when a master key is set.' },
          { n: '09', t: 'Chinese and English UI', d: 'The interface follows the browser language and can be switched in the header. Backend, scanner and startup logs are in English.' },
        ],
        lifeTitle: 'From a new project to a closed loop',
        lifeLead: 'Create a project, connect nodes, add targets, dispatch a scan, review assets, watch for change, then notify or export. AWS inventory can join the same Asset Center without scanning.',
        lifeAlt: 'Flowchart of the NextAssets project lifecycle',
        lifeCta: 'See the screenshots',
        deployTitle: 'Lite self-hosted deployment',
        deployLead: 'Images are built from source. docker compose starts PostgreSQL, Redis, NATS and the platform; a scanner node is added from the UI and connected with a one-time token.',
        deployCta: 'Read the deploy guide',
        foot: 'Source is published at GitHub under Gh0xE9/NextAssets. This site documents the current product, including the English interface and the AWS asset source. If a public mirror is a commit behind, treat this documentation as describing the product you build from the latest source. Author site: Gh0xE9.',
      }
    : {
        kicker: '自托管攻击面管理',
        title: 'NextAssets',
        subtitle: '自托管攻击面管理与资产测绘',
        lead: '在自己的基础设施上建立项目、连接扫描节点、盘点资产，并对变化保持持续可见。',
        note: 'NextAssets 是攻击面管理与资产测绘平台，不是 SAST，也不是自动化攻击工具。请只扫描你拥有或已获授权的目标。',
        ctaStart: 'Lite 部署指南',
        ctaFeatures: '功能说明',
        ctaShots: '界面与流程',
        ctaGithub: 'GitHub 仓库',
        heroAlt: '本地演示环境中的 NextAssets 英文控制台',
        featTitle: '当前版本覆盖的能力',
        featLead: '本站页面与截图均来自当前的自托管构建，扫描目标是本机演示服务，AWS 数据来自本地模拟端点。',
        features: [
          { n: '01', t: '项目、节点与目标', d: '以项目、任务、资产为工作流。目标可以是 IP、网段、域名或 URL，并可在在线节点之间分片下发。' },
          { n: '02', t: '分布式扫描', d: '扫描节点通过 NATS JetStream 注册。每个节点使用独立凭证，只能访问自己的任务、结果、心跳与取消主题。' },
          { n: '03', t: '暂停、恢复与重试', d: '任务会记录断点。你可以暂停并恢复，对失败任务重试，并在节点重新上线后自动续跑。' },
          { n: '04', t: '资产详情', d: '每个资产保留 HTTP 证据，并提供目录探测、同源爬虫、CORS、Source Map、指纹及相关发现的标签页。' },
          { n: '05', t: '变化监控', d: '项目可以定时复扫，并记录新增端口、标题变化、资产下线与重新上线的历史。' },
          { n: '06', t: '通知', d: '变化可推送到钉钉、飞书、企业微信或通用 Webhook。通知语言可与界面语言分开设置。' },
          { n: '07', t: 'Excel 与 PDF 导出', d: '项目或任务可导出为 xlsx 或 PDF，报告语言跟随当前界面语言。' },
          { n: '08', t: 'AWS 资产源', d: '通过官方 AWS SDK for Go v2，以只读 Describe 接口导入 EC2 实例与 Elastic IP。凭证在接口中脱敏，并在配置了主密钥时静态加密。' },
          { n: '09', t: '中英文界面', d: '界面默认跟随浏览器语言，也可在页头切换。后端、扫描器和启动日志为英文。' },
        ],
        lifeTitle: '从新建项目到闭环',
        lifeLead: '新建项目、接入节点、添加目标、下发扫描、复核资产、监控变化，再通知或导出。AWS 资产可以进入同一资产中心，导入过程本身不会发起扫描。',
        lifeAlt: 'NextAssets 项目生命周期流程图',
        lifeCta: '查看界面截图',
        deployTitle: 'Lite 自托管部署',
        deployLead: '镜像由源码本地构建。docker compose 启动 PostgreSQL、Redis、NATS 与平台；扫描节点在界面中创建，并用一次性令牌接入。',
        deployCta: '阅读部署指南',
        foot: '源代码发布在 GitHub 的 Gh0xE9/NextAssets。本站描述的是当前产品，包括英文界面与 AWS 资产源。若公开镜像的提交落后于最新源码，请以最新源码构建的产品为准。作者站点：Gh0xE9。',
      }
)

const prefix = computed(() => (isEn.value ? '/en' : ''))
const dash = computed(() => (isEn.value ? '/images/en/ui/02-dashboard.png' : '/images/zh/ui/02-dashboard.png'))
const flow = computed(() => (isEn.value ? '/diagrams/lifecycle-en.svg' : '/diagrams/lifecycle-zh.svg'))
</script>

<template>
  <div class="na-home">
    <section class="na-hero">
      <div>
        <div class="na-kicker">{{ t.kicker }}</div>
        <h1>{{ t.title }}<span>{{ t.subtitle }}</span></h1>
        <p class="lead">{{ t.lead }}</p>
        <p class="note">{{ t.note }}</p>
        <div class="na-actions">
          <a class="na-btn primary" :href="withBase(prefix + '/guide/deploy')">{{ t.ctaStart }}</a>
          <a class="na-btn ghost" :href="withBase(prefix + '/guide/features')">{{ t.ctaFeatures }}</a>
          <a class="na-btn ghost" :href="withBase(prefix + '/guide/screenshots')">{{ t.ctaShots }}</a>
          <a
            class="na-btn ghost"
            href="https://github.com/Gh0xE9/NextAssets"
            target="_blank"
            rel="noopener noreferrer"
          >{{ t.ctaGithub }}</a>
        </div>
      </div>
      <div class="na-hero-visual">
        <img :src="withBase(dash)" :alt="t.heroAlt" />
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

    <section class="na-section">
      <h2>{{ t.lifeTitle }}</h2>
      <p class="sec-lead">{{ t.lifeLead }}</p>
      <div class="na-diagram">
        <img :src="withBase(flow)" :alt="t.lifeAlt" />
      </div>
      <div class="na-cta-row">
        <a class="na-btn primary" :href="withBase(prefix + '/guide/screenshots')">{{ t.lifeCta }}</a>
        <a class="na-btn ghost" :href="withBase(prefix + '/guide/deploy')">{{ t.deployCta }}</a>
      </div>
    </section>

    <section class="na-section">
      <h2>{{ t.deployTitle }}</h2>
      <p class="sec-lead">{{ t.deployLead }}</p>
    </section>

    <p class="na-home-foot">
      <template v-if="isEn">
        Source is published at
        <a href="https://github.com/Gh0xE9/NextAssets" target="_blank" rel="noopener noreferrer">GitHub.com/Gh0xE9/NextAssets</a>.
        This site documents the current product, including the English interface and the AWS asset source.
        If a public mirror is a commit behind, treat this documentation as describing the product you build from the latest source.
        Author site:
        <a href="https://gh0xe9.top" target="_blank" rel="noopener noreferrer">gh0xe9.top</a>.
      </template>
      <template v-else>
        源代码发布在
        <a href="https://github.com/Gh0xE9/NextAssets" target="_blank" rel="noopener noreferrer">GitHub.com/Gh0xE9/NextAssets</a>。
        本站描述的是当前产品，包括英文界面与 AWS 资产源。若公开镜像的提交落后于最新源码，请以最新源码构建的产品为准。作者站点：
        <a href="https://gh0xe9.top" target="_blank" rel="noopener noreferrer">gh0xe9.top</a>。
      </template>
    </p>
  </div>
</template>
