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
        s1: 'Console',
        s1d: 'Create and dispatch a task',
        s2: 'NATS',
        s2d: 'Queue and isolate each node',
        s3: 'Cloud nodes',
        s3d: 'Node A and Node B scan in your region',
        s4: 'Asset Center',
        s4d: 'Ports, fingerprints and evidence arrive',
        rows: [
          { h: 'gh0xe9.top', s: 'Domain' },
          { h: '104.21.53.235:443', s: 'HTTPS' },
          { h: '172.67.219.236:80', s: 'HTTP' },
          { h: 'Cloudflare', s: 'Fingerprint' },
        ],
      }
    : {
        kicker: '资产测绘如何发生',
        title: '从控制台到持续更新的资产清单',
        lead: '平台通过 NATS 把任务下发到扫描节点。节点只对授权目标探测，再把端口、指纹和证据流式回传到资产中心。',
        s1: '控制台',
        s1d: '创建并下发任务',
        s2: 'NATS',
        s2d: '按节点隔离投递',
        s3: '云节点',
        s3d: '节点 A、B 在所在地域探测',
        s4: '资产中心',
        s4d: '端口、指纹与证据回传入库',
        rows: [
          { h: 'gh0xe9.top', s: '域名' },
          { h: '104.21.53.235:443', s: 'HTTPS' },
          { h: '172.67.219.236:80', s: 'HTTP' },
          { h: 'Cloudflare', s: '指纹' },
        ],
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

    <ol class="na-flow">
      <li>
        <span class="idx">01</span>
        <strong>{{ t.s1 }}</strong>
        <p>{{ t.s1d }}</p>
      </li>
      <li>
        <span class="idx">02</span>
        <strong>{{ t.s2 }}</strong>
        <p>{{ t.s2d }}</p>
      </li>
      <li>
        <span class="idx">03</span>
        <strong>{{ t.s3 }}</strong>
        <p>{{ t.s3d }}</p>
      </li>
      <li>
        <span class="idx">04</span>
        <strong>{{ t.s4 }}</strong>
        <p>{{ t.s4d }}</p>
      </li>
    </ol>

    <ul class="na-flow-result">
      <li v-for="(row, i) in t.rows" :key="row.h" :style="{ animationDelay: `${0.15 * i}s` }">
        <b>{{ row.h }}</b>
        <span>{{ row.s }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.na-map-copy {
  max-width: 44rem;
  margin: 0 0 20px;
}

.na-map-kicker {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--na-muted);
}

.na-map-copy h2 {
  margin: 0 0 8px;
  font-size: clamp(22px, 2.4vw, 28px);
  letter-spacing: -0.02em;
  font-weight: 650;
  color: var(--na-ink);
}

.na-map-lead {
  margin: 0;
  color: var(--na-muted);
  font-size: 15px;
  line-height: 1.6;
}

.na-flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--na-line);
  border-bottom: 1px solid var(--na-line);
}

.na-flow li {
  padding: 14px 18px 14px 0;
  min-width: 0;
}

.na-flow li + li {
  padding-left: 18px;
  border-left: 1px solid var(--na-line);
}

.na-flow .idx {
  display: block;
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--na-muted);
  font-variant-numeric: tabular-nums;
}

.na-flow strong {
  display: block;
  font-size: 15px;
  font-weight: 650;
  color: var(--na-ink);
}

.na-flow p {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--na-muted);
}

.na-flow-result {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
}

.na-flow-result li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 13px;
  line-height: 1.4;
  animation: appear 8s ease-in-out infinite;
}

.na-flow-result b {
  font-weight: 600;
  font-variant-ligatures: none;
  color: var(--na-ink);
}

.na-flow-result span {
  color: var(--na-muted);
}

@keyframes appear {
  0%, 8% { opacity: 0.35; }
  18%, 82% { opacity: 1; }
  92%, 100% { opacity: 0.35; }
}

@media (max-width: 800px) {
  .na-flow {
    grid-template-columns: 1fr 1fr;
  }

  .na-flow li:nth-child(3),
  .na-flow li:nth-child(4) {
    border-top: 1px solid var(--na-line);
  }

  .na-flow li:nth-child(odd) {
    border-left: 0;
    padding-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .na-flow-result li {
    animation: none;
    opacity: 1;
  }
}
</style>
