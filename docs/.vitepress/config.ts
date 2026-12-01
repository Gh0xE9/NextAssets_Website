import { defineConfig, type DefaultTheme } from 'vitepress'

const github = 'https://github.com/Gh0xE9/NextAssets'

const zhNav: DefaultTheme.NavItem[] = [
  { text: '介绍', link: '/guide/introduction' },
  {
    text: '指南',
    items: [
      { text: '功能说明', link: '/guide/features' },
      { text: '界面与完整流程', link: '/guide/screenshots' },
      { text: 'Lite 自托管部署', link: '/guide/deploy' },
      { text: '云节点下发', link: '/guide/cloud' },
      { text: '远程节点与 frp', link: '/guide/frp' },
      { text: '被动测绘', link: '/guide/passive' },
      { text: '检测规则', link: '/guide/rules' },
      { text: '企业情报', link: '/guide/intel' },
      { text: '扫描策略', link: '/guide/schedules' },
      { text: '资产中心', link: '/guide/assets' },
      { text: '资产变更', link: '/guide/changes' },
      { text: '暴露监测', link: '/guide/monitoring' },
      { text: '通知与用户', link: '/guide/access' },
      { text: 'AI 助手', link: '/guide/ai-assistant' },
      { text: 'MCP 接口', link: '/guide/mcp' },
      { text: '伸缩策略', link: '/guide/autoscale' },
      { text: '批量操作', link: '/guide/batch' },
      { text: 'AWS 资产源', link: '/guide/aws' },
    ],
  },
  { text: '配置', link: '/guide/configuration' },
  { text: '更新日志', link: '/guide/changelog' },
  { text: 'GitHub', link: github, target: '_blank', rel: 'noopener noreferrer' },
]

const enNav: DefaultTheme.NavItem[] = [
  { text: 'Introduction', link: '/en/guide/introduction' },
  {
    text: 'Guides',
    items: [
      { text: 'Features', link: '/en/guide/features' },
      { text: 'UI and lifecycle', link: '/en/guide/screenshots' },
      { text: 'Lite self-hosted deploy', link: '/en/guide/deploy' },
      { text: 'Cloud node dispatch', link: '/en/guide/cloud' },
      { text: 'Remote nodes and frp', link: '/en/guide/frp' },
      { text: 'Passive mapping', link: '/en/guide/passive' },
      { text: 'Detection rules', link: '/en/guide/rules' },
      { text: 'Enterprise intel', link: '/en/guide/intel' },
      { text: 'Scan strategies', link: '/en/guide/schedules' },
      { text: 'Asset Center', link: '/en/guide/assets' },
      { text: 'Asset changes', link: '/en/guide/changes' },
      { text: 'Exposure monitoring', link: '/en/guide/monitoring' },
      { text: 'Notifications and users', link: '/en/guide/access' },
      { text: 'AI assistant', link: '/en/guide/ai-assistant' },
      { text: 'MCP interface', link: '/en/guide/mcp' },
      { text: 'Auto-scaling policy', link: '/en/guide/autoscale' },
      { text: 'Batch operations', link: '/en/guide/batch' },
      { text: 'AWS asset source', link: '/en/guide/aws' },
    ],
  },
  { text: 'Configuration', link: '/en/guide/configuration' },
  { text: 'Changelog', link: '/en/guide/changelog' },
  { text: 'GitHub', link: github, target: '_blank', rel: 'noopener noreferrer' },
]

const zhSidebar: DefaultTheme.Sidebar = [
  {
    text: '开始',
    items: [
      { text: '产品介绍', link: '/guide/introduction' },
      { text: '功能说明', link: '/guide/features' },
      { text: 'Lite 自托管部署', link: '/guide/deploy' },
    ],
  },
  {
    text: '使用指南',
    items: [
      { text: '界面与完整流程', link: '/guide/screenshots' },
      { text: '云节点下发', link: '/guide/cloud' },
      { text: '远程节点与 frp', link: '/guide/frp' },
      { text: '被动测绘', link: '/guide/passive' },
      { text: '检测规则', link: '/guide/rules' },
      { text: '企业情报', link: '/guide/intel' },
      { text: '扫描策略', link: '/guide/schedules' },
      { text: '资产中心', link: '/guide/assets' },
      { text: '资产变更', link: '/guide/changes' },
      { text: '暴露监测', link: '/guide/monitoring' },
      { text: '通知与用户', link: '/guide/access' },
      { text: 'AI 助手', link: '/guide/ai-assistant' },
      { text: 'MCP 接口', link: '/guide/mcp' },
      { text: '伸缩策略', link: '/guide/autoscale' },
      { text: '批量操作', link: '/guide/batch' },
      { text: 'AWS 资产源', link: '/guide/aws' },
    ],
  },
  {
    text: '参考',
    items: [
      { text: '系统配置', link: '/guide/configuration' },
      { text: '更新日志', link: '/guide/changelog' },
    ],
  },
]

const enSidebar: DefaultTheme.Sidebar = [
  {
    text: 'Start',
    items: [
      { text: 'Introduction', link: '/en/guide/introduction' },
      { text: 'Features', link: '/en/guide/features' },
      { text: 'Lite self-hosted deploy', link: '/en/guide/deploy' },
    ],
  },
  {
    text: 'Guides',
    items: [
      { text: 'UI and lifecycle', link: '/en/guide/screenshots' },
      { text: 'Cloud node dispatch', link: '/en/guide/cloud' },
      { text: 'Remote nodes and frp', link: '/en/guide/frp' },
      { text: 'Passive mapping', link: '/en/guide/passive' },
      { text: 'Detection rules', link: '/en/guide/rules' },
      { text: 'Enterprise intel', link: '/en/guide/intel' },
      { text: 'Scan strategies', link: '/en/guide/schedules' },
      { text: 'Asset Center', link: '/en/guide/assets' },
      { text: 'Asset changes', link: '/en/guide/changes' },
      { text: 'Exposure monitoring', link: '/en/guide/monitoring' },
      { text: 'Notifications and users', link: '/en/guide/access' },
      { text: 'AI assistant', link: '/en/guide/ai-assistant' },
      { text: 'MCP interface', link: '/en/guide/mcp' },
      { text: 'Auto-scaling policy', link: '/en/guide/autoscale' },
      { text: 'Batch operations', link: '/en/guide/batch' },
      { text: 'AWS asset source', link: '/en/guide/aws' },
    ],
  },
  {
    text: 'Reference',
    items: [
      { text: 'System configuration', link: '/en/guide/configuration' },
      { text: 'Changelog', link: '/en/guide/changelog' },
    ],
  },
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'NextAssets',
  description: '自托管攻击面管理与资产测绘平台',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: false,
  head: [
    ['link', { rel: 'icon', href: '/favicon.png', type: 'image/png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#003894' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'NextAssets' }],
    ['meta', { property: 'og:image', content: '/media/poster.jpg' }],
  ],
  themeConfig: {
    logo: { src: '/brand/logo-nav.png', alt: 'NextAssets' },
    siteTitle: false,
    socialLinks: [
      { icon: 'github', link: github },
    ],
    outline: { level: [2, 3] },
    externalLinkIcon: true,
  },
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
  },
  locales: {
    root: {
      label: '中文',
      lang: 'zh-CN',
      title: 'NextAssets',
      description: '自托管攻击面管理与资产测绘平台',
      themeConfig: {
        nav: zhNav,
        sidebar: zhSidebar,
        outlineTitle: '本页目录',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色',
        darkModeSwitchTitle: '切换到深色',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '回到顶部',
        langMenuLabel: '语言',
        docFooter: { prev: '上一页', next: '下一页' },
        footer: {
          message: '仅用于获得授权的资产盘点与攻击面管理。不是 SAST，也不是自动化攻击工具。',
          copyright: 'NextAssets · <a href="https://gh0xe9.top" target="_blank" rel="noopener noreferrer">Gh0xE9</a>',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'NextAssets',
      description: 'Self-hosted attack surface management and asset mapping',
      themeConfig: {
        nav: enNav,
        sidebar: enSidebar,
        outlineTitle: 'On this page',
        langMenuLabel: 'Language',
        docFooter: { prev: 'Previous', next: 'Next' },
        footer: {
          message: 'For authorized asset inventory and attack-surface management only. Not a SAST product, and not an automated-attack tool.',
          copyright: 'NextAssets · <a href="https://gh0xe9.top" target="_blank" rel="noopener noreferrer">Gh0xE9</a>',
        },
      },
    },
  },
})
