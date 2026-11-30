<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ lang?: 'zh' | 'en' }>()
const en = computed(() => props.lang === 'en')

const t = computed(() =>
  en.value
    ? {
        kicker: 'How mapping works',
        title: 'From the console to a living inventory',
        lead: 'The platform dispatches work to scanner nodes over NATS. Nodes probe authorized targets and stream ports, fingerprints and evidence back into Asset Center.',
        console: 'Console',
        dispatch: 'Dispatch task',
        nats: 'NATS',
        node1: 'Cloud node A',
        node2: 'Cloud node B',
        region: 'Your region',
        inventory: 'Asset Center',
        row1h: 'gh0xe9.top',
        row1s: 'Domain · authorized target',
        row2h: '104.21.53.235:443',
        row2s: 'HTTPS · TLS with SNI',
        row3h: '172.67.219.236:80',
        row3s: 'HTTP · open port',
        row4h: 'Cloudflare',
        row4s: 'Fingerprint + certificate',
        step1: '1  Create a task',
        step2: '2  Nodes scan',
        step3: '3  Results return',
        step4: '4  Inventory updates',
      }
    : {
        kicker: '资产测绘如何发生',
        title: '从控制台到持续更新的资产清单',
        lead: '平台通过 NATS 把任务下发到扫描节点。节点只对授权目标探测，再把端口、指纹和证据流式回传到资产中心。',
        console: '控制台',
        dispatch: '下发任务',
        nats: 'NATS',
        node1: '云节点 A',
        node2: '云节点 B',
        region: '所在地域',
        inventory: '资产中心',
        row1h: 'gh0xe9.top',
        row1s: '域名 · 授权目标',
        row2h: '104.21.53.235:443',
        row2s: 'HTTPS · 带 SNI 的 TLS',
        row3h: '172.67.219.236:80',
        row3s: 'HTTP · 开放端口',
        row4h: 'Cloudflare',
        row4s: '指纹与证书',
        step1: '1  创建任务',
        step2: '2  节点测绘',
        step3: '3  结果回传',
        step4: '4  清单更新',
      }
)
</script>

<template>
  <div class="na-map" role="img" :aria-label="t.title">
    <div class="na-map-copy">
      <p class="na-map-kicker">{{ t.kicker }}</p>
      <h2>{{ t.title }}</h2>
      <p class="na-map-lead">{{ t.lead }}</p>
    </div>

    <div class="na-map-stage">
      <div class="na-map-grid" aria-hidden="true" />

      <article class="na-map-card console">
        <header>
          <span class="dot" /><span class="dot" /><span class="dot" />
          <strong>{{ t.console }}</strong>
        </header>
        <div class="body">
          <div class="bar" />
          <div class="bar short" />
          <div class="chip">{{ t.dispatch }}</div>
        </div>
      </article>

      <div class="na-map-bus">
        <span class="bus-label">{{ t.nats }}</span>
        <svg viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="8" x2="220" y2="8" />
          <circle class="pkt pkt-a" cx="0" cy="8" r="3.5" />
          <circle class="pkt pkt-b" cx="0" cy="8" r="3.5" />
        </svg>
      </div>

      <div class="na-map-nodes">
        <article class="na-map-card node n1">
          <header>
            <span class="status" />
            <strong>{{ t.node1 }}</strong>
          </header>
          <p>{{ t.region }}</p>
        </article>
        <article class="na-map-card node n2">
          <header>
            <span class="status" />
            <strong>{{ t.node2 }}</strong>
          </header>
          <p>{{ t.region }}</p>
        </article>
      </div>

      <div class="na-map-return">
        <svg viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="8" x2="220" y2="8" />
          <circle class="pkt pkt-c" cx="220" cy="8" r="3.5" />
        </svg>
      </div>

      <article class="na-map-card inventory">
        <header>
          <strong>{{ t.inventory }}</strong>
        </header>
        <ul>
          <li class="row r1">
            <span class="mark" />
            <span>
              <b>{{ t.row1h }}</b>
              <small>{{ t.row1s }}</small>
            </span>
          </li>
          <li class="row r2">
            <span class="mark port" />
            <span>
              <b>{{ t.row2h }}</b>
              <small>{{ t.row2s }}</small>
            </span>
          </li>
          <li class="row r3">
            <span class="mark port" />
            <span>
              <b>{{ t.row3h }}</b>
              <small>{{ t.row3s }}</small>
            </span>
          </li>
          <li class="row r4">
            <span class="mark fp" />
            <span>
              <b>{{ t.row4h }}</b>
              <small>{{ t.row4s }}</small>
            </span>
          </li>
        </ul>
      </article>
    </div>

    <ol class="na-map-steps">
      <li>{{ t.step1 }}</li>
      <li>{{ t.step2 }}</li>
      <li>{{ t.step3 }}</li>
      <li>{{ t.step4 }}</li>
    </ol>
  </div>
</template>

<style scoped>
.na-map {
  --panel: #070c16;
  --line: rgba(253, 208, 0, 0.28);
  --ink: #e8edf7;
  --muted: #9aa6b8;
  --gold: #fdd000;
  --navy: #7aa6ff;
  color: var(--ink);
}

.na-map-copy {
  max-width: 46rem;
  margin: 0 0 28px;
}

.na-map-kicker {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
}

.na-map-copy h2 {
  margin: 0 0 10px;
  font-size: clamp(26px, 3vw, 36px);
  letter-spacing: -0.03em;
  color: #fff;
}

.na-map-lead {
  margin: 0;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.65;
}

.na-map-stage {
  position: relative;
  display: grid;
  grid-template-columns: minmax(160px, 0.9fr) 88px minmax(160px, 0.85fr) 88px minmax(220px, 1.15fr);
  gap: 0 8px;
  align-items: center;
  background: var(--panel);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 28px 24px 24px;
  overflow: hidden;
  min-height: 280px;
}

.na-map-grid {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(122, 166, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(122, 166, 255, 0.05) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse at center, #000 40%, transparent 80%);
}

.na-map-card {
  position: relative;
  z-index: 1;
  background: rgba(16, 24, 38, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 12px 14px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);
}

.na-map-card header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
}

.na-map-card header strong {
  font-size: 13px;
  font-weight: 650;
}

.na-map-card .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3b4558;
}

.na-map-card .dot:nth-child(1) { background: #ff5f57; }
.na-map-card .dot:nth-child(2) { background: #febc2e; }
.na-map-card .dot:nth-child(3) { background: #28c840; }

.console .body .bar {
  height: 6px;
  border-radius: 99px;
  background: rgba(122, 166, 255, 0.25);
  margin-bottom: 8px;
}
.console .body .bar.short { width: 62%; }

.chip {
  display: inline-block;
  margin-top: 4px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 650;
  color: #111;
  background: var(--gold);
  animation: pulse 12s ease-in-out infinite;
}

.na-map-bus,
.na-map-return {
  position: relative;
  z-index: 1;
}

.bus-label {
  display: block;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--gold);
  margin-bottom: 4px;
}

.na-map-bus svg,
.na-map-return svg {
  display: block;
  width: 100%;
  height: 16px;
}

.na-map-bus line,
.na-map-return line {
  stroke: rgba(253, 208, 0, 0.45);
  stroke-width: 1.5;
  stroke-dasharray: 3 4;
}

.pkt {
  fill: var(--gold);
}

.pkt-a { animation: go-right 12s ease-in-out infinite; }
.pkt-b { animation: go-right 12s ease-in-out infinite; animation-delay: 0.45s; }
.pkt-c { animation: go-left 12s ease-in-out infinite; }

.na-map-nodes {
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 1;
}

.node p {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

.status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #5b6578;
  box-shadow: 0 0 0 0 rgba(40, 200, 64, 0.0);
}

.n1 { animation: node-on 12s ease-in-out infinite; }
.n2 { animation: node-on 12s ease-in-out infinite; animation-delay: 0.35s; }
.n1 .status,
.n2 .status { animation: live 12s ease-in-out infinite; }
.n2 .status { animation-delay: 0.35s; }

.inventory ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  opacity: 0;
  transform: translateY(6px);
}

.row span:last-child {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.row b {
  font-size: 12.5px;
  font-weight: 650;
  font-variant-ligatures: none;
}

.row small {
  font-size: 11px;
  color: var(--muted);
}

.mark {
  width: 8px;
  height: 8px;
  margin-top: 5px;
  border-radius: 50%;
  background: var(--navy);
  flex: none;
}
.mark.port { background: var(--gold); }
.mark.fp { background: #62d0a6; }

.r1 { animation: row-in 12s ease-in-out infinite; }
.r2 { animation: row-in 12s ease-in-out infinite; animation-delay: 0.55s; }
.r3 { animation: row-in 12s ease-in-out infinite; animation-delay: 1.05s; }
.r4 { animation: row-in 12s ease-in-out infinite; animation-delay: 1.55s; }

.na-map-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
}

.na-map-steps li {
  padding: 10px 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

@keyframes go-right {
  0%, 8% { transform: translateX(0); opacity: 0; }
  12% { opacity: 1; }
  32% { transform: translateX(220px); opacity: 1; }
  36%, 100% { transform: translateX(220px); opacity: 0; }
}

@keyframes go-left {
  0%, 36% { transform: translateX(0); opacity: 0; }
  42% { opacity: 1; }
  62% { transform: translateX(-220px); opacity: 1; }
  66%, 100% { transform: translateX(-220px); opacity: 0; }
}

@keyframes pulse {
  0%, 8% { filter: brightness(0.85); }
  14%, 30% { filter: brightness(1.15); }
  40%, 100% { filter: brightness(1); }
}

@keyframes node-on {
  0%, 10% { border-color: rgba(255, 255, 255, 0.1); }
  20%, 80% { border-color: rgba(40, 200, 64, 0.55); }
  90%, 100% { border-color: rgba(255, 255, 255, 0.1); }
}

@keyframes live {
  0%, 12% { background: #5b6578; box-shadow: none; }
  22%, 80% { background: #28c840; box-shadow: 0 0 0 4px rgba(40, 200, 64, 0.18); }
  90%, 100% { background: #5b6578; box-shadow: none; }
}

@keyframes row-in {
  0%, 42% { opacity: 0; transform: translateY(6px); }
  52%, 88% { opacity: 1; transform: translateY(0); }
  96%, 100% { opacity: 0; transform: translateY(0); }
}

@media (max-width: 900px) {
  .na-map-stage {
    grid-template-columns: 1fr;
    gap: 16px;
    min-height: 0;
  }
  .na-map-bus,
  .na-map-return {
    transform: rotate(90deg);
    width: 72px;
    margin: 0 auto;
  }
  .na-map-steps {
    grid-template-columns: 1fr 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pkt,
  .chip,
  .n1,
  .n2,
  .n1 .status,
  .n2 .status,
  .row {
    animation: none !important;
  }
  .row { opacity: 1; transform: none; }
  .n1, .n2 { border-color: rgba(40, 200, 64, 0.55); }
  .status { background: #28c840; }
}
</style>
