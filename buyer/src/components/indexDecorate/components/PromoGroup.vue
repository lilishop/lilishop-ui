<!--
  活动卡组买家端渲染：等宽横向卡片（左侧角标/标题/说明，右侧 104px 图片），按卡片数与组件宽度自动列数并换行，点击整卡跳转。
  结构与样式需与管理端编辑器预览 manager/src/views/page-decoration/pc/template/TplPromoGroup.vue 保持一致；无卡片时不渲染。
-->
<template>
  <section v-if="cards.length" class="promo-group">
    <div class="promo-grid" :style="gridStyle">
      <component
        :is="card.url ? 'button' : 'article'"
        v-for="(card, idx) in cards"
        :key="idx"
        :type="card.url ? 'button' : undefined"
        class="promo-card"
        :class="{ 'no-image': !card.image, 'has-link': !!card.url, 'has-bg-img': !!card.bgImg }"
        :style="cardStyle(card)"
        @click="card.url && handleClickCard(card)"
      >
        <div class="promo-info">
          <span v-if="card.tag" class="promo-tag" :style="{ backgroundColor: card.themeColor }">{{ card.tag }}</span>
          <div class="promo-title" :title="card.title">{{ card.title }}</div>
          <div v-if="card.desc" class="promo-desc" :title="card.desc">{{ card.desc }}</div>
        </div>
        <img
          v-if="card.image"
          class="promo-img"
          :src="card.image"
          width="104"
          height="104"
          loading="lazy"
          decoding="async"
          alt=""
          :style="{ borderRadius: `${radius}px` }"
        />
      </component>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { navigateDecorateLink } from '../decorateLink';
import {
  DEFAULT_PROMO_GAP,
  DEFAULT_PROMO_RADIUS,
  normalizePromoCards,
  promoCardBackground,
  resolvePromoColumns,
  toNonNegativeNumber
} from './promoGroupUtils';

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

/** 路由实例，用于站内链接跳转 */
const router = useRouter();

const cards = computed(() => normalizePromoCards(props.options));

const radius = computed(() => toNonNegativeNumber(props.options?.radius, DEFAULT_PROMO_RADIUS));

const gridStyle = computed(() => {
  const columns = resolvePromoColumns(cards.value.length, props.options, props.componentStyle);
  return {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
    gap: `${toNonNegativeNumber(props.options?.gap, DEFAULT_PROMO_GAP)}px`
  };
});

/**
 * 生成单张卡片的背景与圆角样式
 * @param {Object} card 归一化后的卡片
 * @returns {Object} 内联样式
 */
function cardStyle(card) {
  return { ...promoCardBackground(card), borderRadius: `${radius.value}px` };
}

/**
 * 点击整卡跳转：未配置链接时不跳转
 * @param {Object} card 归一化后的卡片
 */
function handleClickCard(card) {
  if (!card.url) return;
  navigateDecorateLink(router, card.url, '');
}
</script>

<style lang="scss" scoped>
.promo-group {
  width: 100%;
  box-sizing: border-box;
}

.promo-grid {
  display: grid;
}

.promo-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 104px;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 16px;
  box-sizing: border-box;
  overflow: hidden;
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &.no-image {
    grid-template-columns: minmax(0, 1fr);
  }

  &.has-bg-img {
    &.no-image {
      min-height: 136px;
    }

    .promo-title {
      color: #ffffff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
    }

    .promo-desc {
      color: rgba(255, 255, 255, 0.88);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
    }
  }

  &.has-link {
    width: 100%;
    border: 0;
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    }

    &:focus-visible {
      outline: 2px solid #e11d48;
      outline-offset: 2px;
    }
  }
}

.promo-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.promo-tag {
  max-width: 100%;
  padding: 2px 8px;
  margin-bottom: 8px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 16px;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
}

.promo-title {
  max-width: 100%;
  font-size: 18px;
  font-weight: 700;
  line-height: 26px;
  color: #333333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.promo-desc {
  max-width: 100%;
  margin-top: 4px;
  font-size: 13px;
  line-height: 20px;
  color: #606266;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.promo-img {
  display: block;
  width: 104px;
  height: 104px;
  object-fit: contain;
}

@media (prefers-reduced-motion: reduce) {
  .promo-card {
    transition: none;

    &.has-link:hover {
      transform: none;
    }
  }
}
</style>
