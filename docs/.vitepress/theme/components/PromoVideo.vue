<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ lang?: 'zh' | 'en' }>()

const poster = withBase('/media/poster.jpg')
const webm = withBase('/media/nextassets-promo.webm')
const mp4 = withBase('/media/nextassets-promo.mp4')
const mp4Narrow = withBase('/media/nextassets-promo-720p.mp4')

const hasVideo = ref(false)

onMounted(async () => {
  for (const url of [webm, mp4]) {
    try {
      const res = await fetch(url, { method: 'HEAD' })
      if (res.ok) {
        hasVideo.value = true
        return
      }
    } catch {
      /* file not published with the site */
    }
  }
})

const label = props.lang === 'en'
  ? 'NextAssets product walkthrough, ninety-one seconds'
  : 'NextAssets 产品演示，91 秒'
const caption = props.lang === 'en'
  ? 'A 91-second walkthrough of dispatching cloud scanner nodes, running an authorized scan, and reading the results back in the console.'
  : '91 秒演示：下发云扫描节点、对授权目标执行测绘，并在控制台查看回传结果。'
const stillAlt = props.lang === 'en'
  ? 'NextAssets product film poster, Gh0xE9 team'
  : 'NextAssets 产品演示封面，Gh0xE9 团队'
</script>

<template>
  <figure class="na-video">
    <video
      v-if="hasVideo"
      class="na-video-el"
      autoplay
      muted
      loop
      playsinline
      controls
      preload="metadata"
      :poster="poster"
      width="1920"
      height="1080"
      :aria-label="label"
    >
      <source :src="webm" type="video/webm; codecs=vp9,opus" />
      <source :src="mp4Narrow" type="video/mp4" media="(max-width: 900px)" />
      <source :src="mp4" type="video/mp4" />
    </video>
    <img
      v-else
      class="na-video-el"
      :src="poster"
      :alt="stillAlt"
      width="1920"
      height="1080"
    />
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>
