<!--
  活动卡组编辑器预览：等宽横向卡片（左侧角标/标题/说明，右侧 104px 图片），按卡片数与组件宽度自动列数并换行。
  结构与样式需与买家端 buyer/src/components/indexDecorate/components/PromoGroup.vue 保持一致。
-->
<template>
  <div class="promo-group">
    <div v-if="!cards.length" class="promo-empty">请在右侧添加活动卡</div>
    <div v-else class="promo-grid" :style="gridStyle">
      <div
        v-for="(card, idx) in cards"
        :key="idx"
        class="promo-card"
        :class="{ 'no-image': !card.image, 'has-bg-img': !!card.bgImg }"
        :style="cardStyle(card)"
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
          :alt="card.title || '活动图片'"
          :style="{ borderRadius: `${radius}px` }"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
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
</script>

<style lang="scss" scoped>
.promo-group {
  width: 100%;
  box-sizing: border-box;
  user-select: none;
}

.promo-empty {
  padding: 32px 0;
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  background: #f8fafc;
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
  cursor: pointer;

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
  color: #999999;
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
</style>
