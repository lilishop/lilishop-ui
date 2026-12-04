<template>
  <section v-if="displayImageUrl" class="decor-hot-zone" :style="customStyle">
    <div class="hot-zone-wrap" v-if="displayImageUrl">
      <img :src="displayImageUrl" loading="lazy" decoding="async" alt="" class="base-image" />
      <button
        v-for="(zone, idx) in displayZones"
        :key="idx"
        type="button"
        class="zone-link"
        :aria-label="zone.title || `活动热区 ${idx + 1}`"
        :style="{
          top: `${zone.top !== undefined ? zone.top : ((zone.topPer || 0) * 100)}%`,
          left: `${zone.left !== undefined ? zone.left : ((zone.leftPer || 0) * 100)}%`,
          width: `${zone.width !== undefined ? zone.width : ((zone.widthPer || 0.1) * 100)}%`,
          height: `${zone.height !== undefined ? zone.height : ((zone.heightPer || 0.1) * 100)}%`
        }"
        :title="zone.title"
        @click="handleClickZone(zone)"
      />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const props = defineProps({
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

const defaultZones = [
  { title: '大促主会场 · 领券中心', url: '/coupon', left: 3.5, top: 12, width: 28.5, height: 76 },
  { title: '数码潮电馆 · 爆款直降', url: '/goodsList?category=1', left: 35.5, top: 12, width: 28.5, height: 76 },
  { title: '美妆奢品馆 · 5折特惠', url: '/goodsList?category=2', left: 67.5, top: 12, width: 29, height: 76 }
];

// 买家端不再用默认演示图与默认热区兜底，运营清空后前台尊重配置
const displayImageUrl = computed(() => {
  return props.options?.imageUrl ? String(props.options.imageUrl).trim() : '';
});

const displayZones = computed(() => {
  return Array.isArray(props.options?.zones) ? props.options.zones : [];
});

const customStyle = computed(() => {
  const s = props.componentStyle || {};
  return {
    backgroundColor: s.backgroundColor || 'transparent',
    borderRadius: Array.isArray(s.radius)
      ? `${s.radius[0]}px ${s.radius[1]}px ${s.radius[2]}px ${s.radius[3]}px`
      : '8px',
    overflow: 'hidden'
  };
});

function handleClickZone(zone) {
  const url = (zone?.url || zone?.link) ? String(zone.url || zone.link).trim() : '';
  if (!url) return;
  if (/^https?:\/\//i.test(url)) {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    router.push(url);
  }
}
</script>

<style lang="scss" scoped>
.decor-hot-zone {
  width: 100%;
  box-sizing: border-box;

  .hot-zone-wrap {
    position: relative;
    width: 100%;
    max-width: 1600px;
    margin: 0 auto;
    border-radius: inherit;
    overflow: hidden;

    .base-image {
      display: block;
      width: 100%;
      height: auto;
      user-select: none;
      pointer-events: none;
    }

    .zone-link {
      position: absolute;
      display: block;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;
      z-index: 2;
      transition: background-color 0.2s, box-shadow 0.2s;

      &:hover {
        background: rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.4);
      }

      &:focus-visible {
        outline: 2px solid #ffffff;
        outline-offset: -2px;
        background: rgba(255, 255, 255, 0.16);
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-hot-zone .hot-zone-wrap .zone-link {
    transition: none;
  }
}
</style>
