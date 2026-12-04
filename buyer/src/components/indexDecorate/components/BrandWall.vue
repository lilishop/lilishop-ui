<template>
  <section v-if="brandList.length > 0" class="decor-brand-wall" aria-label="品牌墙" :style="customStyle">
    <div
      class="brand-grid"
      :style="{
        gridTemplateColumns: `repeat(${actualColumns}, 1fr)`,
        gap: `${options.gap ?? 12}px`
      }"
    >
      <button
        v-for="(item, idx) in brandList"
        :key="idx"
        type="button"
        class="brand-card"
        :aria-label="item.title || item.name || `品牌 ${idx + 1}`"
        @click="handleLink(item.url)"
      >
        <img
          v-if="item.img"
          :src="item.img"
          loading="lazy"
          decoding="async"
          alt=""
          class="brand-img"
        />
        <div v-else class="brand-placeholder">
          <span>{{ item.title || item.name || '品牌' }}</span>
        </div>
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { DEFAULT_GOODS_LIST_PATH, navigateDecorateLink } from '../decorateLink.js';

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

const router = useRouter();

/**
 * 品牌卡片跳转（支持外链新窗口打开）
 * @param {string} url 品牌链接
 */
function handleLink(url) {
  navigateDecorateLink(router, url, DEFAULT_GOODS_LIST_PATH);
}

// 买家端不再用演示品牌兜底，运营清空列表后前台隐藏
const brandList = computed(() => {
  return Array.isArray(props.options?.items) ? props.options.items : [];
});

const actualColumns = computed(() => {
  const baseCols = Number(props.options?.columns) || 4;
  const ratio = props.componentStyle?.widthRatio || '100%';
  if (ratio === '33.33%' || ratio === '33.3%') {
    return Math.min(baseCols, 2);
  }
  if (ratio === '50%') {
    return Math.min(baseCols, 2);
  }
  if (ratio === '66.67%' || ratio === '66.6%' || ratio === '66.7%') {
    return Math.min(baseCols, 3);
  }
  return baseCols;
});

const customStyle = computed(() => {
  const s = props.componentStyle || {};
  return {
    backgroundColor: s.backgroundColor || 'transparent',
  };
});
</script>

<style lang="scss" scoped>
.decor-brand-wall {
  width: 100%;
  box-sizing: border-box;

  .brand-grid {
    max-width: 1600px;
    margin: 0 auto;
    display: grid;
    width: 100%;

    .brand-card {
      padding: 0;
      font: inherit;
      background: #ffffff;
      border: 1px solid #f1f5f9;
      border-radius: 8px;
      overflow: hidden;
      aspect-ratio: 2 / 1;
      width: 100%;
      height: auto;
      min-height: 80px;
      max-height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        border-color: #e2e8f0;

        .brand-img {
          transform: scale(1.03);
        }
      }

      &:focus-visible {
        outline: 2px solid #e11d48;
        outline-offset: 2px;
      }

      .brand-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.25s ease;
      }

      .brand-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8fafc;
        color: #64748b;
        font-size: 14px;
        font-weight: 500;
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-brand-wall {
    .brand-grid .brand-card,
    .brand-grid .brand-card .brand-img {
      transition: none;
    }

    .brand-grid .brand-card:hover,
    .brand-grid .brand-card:hover .brand-img {
      transform: none;
    }
  }
}
</style>
