<template>
  <div class="tpl-hot-zone" :style="customStyle">
    <div class="zone-wrap" v-if="displayImageUrl">
      <img :src="displayImageUrl" alt="hotzone" />
      <div
        v-for="(zone, idx) in displayZones"
        :key="idx"
        class="zone-mask"
        :style="{
          top: `${zone.top !== undefined ? zone.top : ((zone.topPer || 0) * 100)}%`,
          left: `${zone.left !== undefined ? zone.left : ((zone.leftPer || 0) * 100)}%`,
          width: `${zone.width !== undefined ? zone.width : ((zone.widthPer || 0.1) * 100)}%`,
          height: `${zone.height !== undefined ? zone.height : ((zone.heightPer || 0.1) * 100)}%`
        }"
      >
        <span class="zone-label">{{ zone.title || `热区 ${idx + 1}` }}</span>
      </div>
    </div>
    <div v-else class="hotzone-empty">
      <span>热区图待配置底图</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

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

const displayImageUrl = computed(() => {
  return props.options?.imageUrl || 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/hot-zone/hotzone_default.png';
});

const displayZones = computed(() => {
  if (Array.isArray(props.options?.zones) && props.options.zones.length > 0) {
    return props.options.zones;
  }
  return defaultZones;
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
</script>

<style lang="scss" scoped>
.tpl-hot-zone {
  width: 100%;
  position: relative;
  user-select: none;
  box-sizing: border-box;

  .zone-wrap {
    position: relative;
    width: 100%;
    border-radius: inherit;
    overflow: hidden;

    img {
      width: 100%;
      display: block;
      border-radius: inherit;
      object-fit: cover;
    }

    .zone-mask {
      position: absolute;
      /* 常态下不加蓝色底色蒙层，保持底图原色；仅保留轻描边，悬停时高亮热区范围与名称 */
      background: transparent;
      border: 1px dashed rgba(255, 255, 255, 0.55);
      color: #ffffff;
      border-radius: 8px;
      display: flex;
      align-items: flex-start;
      justify-content: flex-end;
      padding: 8px;
      box-sizing: border-box;
      transition: background-color 0.2s ease, border-color 0.2s ease;

      &:hover {
        background: rgba(37, 99, 235, 0.14);
        border: 1.5px dashed #3b82f6;

        .zone-label {
          opacity: 1;
        }
      }

      .zone-label {
        font-size: 11px;
        font-weight: 600;
        padding: 2px 8px;
        background: rgba(15, 23, 42, 0.72);
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        max-width: 90%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.2s ease;
      }
    }
  }

  .hotzone-empty {
    padding: 40px;
    background: #f8fafc;
    border: 1px dashed #cbd5e1;
    text-align: center;
    color: #94a3b8;
    font-size: 13px;
  }
}
</style>
