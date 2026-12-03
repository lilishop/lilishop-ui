<!--
  商品卡片（goodsCard）画布预览：横向小卡片网格（左 1:1 方图 + 右侧标题/价格/扩展信息）。
  已选真实商品显示选择时的快照，未选商品的商品位显示占位卡；结构与样式需与买家端 GoodsCard.vue 保持一致。
  @author Bulbasaur
  @since 2026-12-02
-->
<template>
  <div class="goods-card-block">
    <div v-if="!cards.length" class="gc-empty">请在右侧添加商品位</div>
    <div v-else class="gc-grid" :style="gridStyle">
      <div
        v-for="card in cards"
        :key="card.key"
        class="gc-card"
        :class="{ 'is-placeholder': card.placeholder }"
      >
        <div class="gc-thumb" :class="{ 'is-logo-placeholder': card.placeholder && !card.thumbnail }" :style="thumbStyle">
          <img v-if="card.thumbnail" :src="card.thumbnail" :alt="card.name" class="gc-thumb-img" />
          <img v-else :src="platformLogo" alt="平台 Logo" class="placeholder-logo" />
        </div>
        <div class="gc-info">
          <template v-if="card.placeholder && !card.thumbnail">
            <div class="skeleton-line long"></div>
            <div class="skeleton-line short"></div>
          </template>
          <div v-else class="gc-title" :title="card.name">{{ card.name }}</div>
          <div class="gc-tags" v-if="(view.fields.tag && card.tag) || (view.fields.promotion && card.promotions.length)">
            <span v-if="view.fields.tag && card.tag" class="gc-tag">{{ card.tag }}</span>
            <template v-if="view.fields.promotion">
              <span v-for="promo in card.promotions" :key="promo" class="gc-promo">{{ promo }}</span>
            </template>
          </div>
          <div class="gc-meta" v-if="card.metas.length">
            <span v-for="meta in card.metas" :key="meta">{{ meta }}</span>
          </div>
          <div class="gc-store" v-if="view.fields.store && card.storeName">{{ card.storeName }}</div>
          <div class="gc-bottom" v-if="view.fields.price || view.fields.cart">
            <div class="gc-price" v-if="view.fields.price">
              <template v-if="card.price">
                <span class="gc-symbol" v-if="card.priceIsNumber">¥</span>
                <span class="gc-price-val">{{ card.price }}</span>
              </template>
              <span class="gc-orig" v-if="view.fields.originalPrice && card.originalPrice">¥{{ card.originalPrice }}</span>
            </div>
            <button v-if="view.fields.cart" type="button" class="gc-cart" title="加入购物车">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="currentColor" d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5.2 4l.6 3H21l-2 8H7.6L4.4 2H1v2h2.8l.4 2Zm3.2 9h9l1-4H7.6l.8 4Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { normalizeGoodsCardOptions, buildGoodsCardView } from './goodsCardShared.js';

const props = defineProps({
  component: {
    type: Object,
    default: () => ({})
  },
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

/** 规范化后的渲染配置（兼容旧数据，不修改 options） */
/** 平台 Logo：未选择商品时在编辑器画布中展示居中低透明度灰度 Logo 占位 */
const platformLogo = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/logo/logo.png';

const view = computed(() => normalizeGoodsCardOptions(props.options || {}, props.componentStyle || {}));

/** 编辑器卡片：已选商品使用商品位快照，未选商品显示占位卡 */
const cards = computed(() => view.value.items.map(item => buildGoodsCardView(item, item.skuId ? item : null, view.value.fields)));

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${view.value.columns}, minmax(0, 1fr))`,
  gap: `${view.value.gap}px`
}));

const thumbStyle = computed(() => ({ borderRadius: `${view.value.imageRadius}px` }));
</script>

<style lang="scss" scoped>
.goods-card-block {
  width: 100%;
  box-sizing: border-box;
  user-select: none;
}

.gc-empty {
  padding: 28px 12px;
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
}

.gc-grid {
  display: grid;
}

.gc-card {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  gap: 12px;
  padding: 10px;
  background: #ffffff;
  border-radius: 12px;
  box-sizing: border-box;
  min-width: 0;
}

.gc-thumb {
  width: 112px;
  height: 112px;
  background: #f6f7f9;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  .gc-thumb-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .gc-thumb-empty {
    font-size: 12px;
    color: #94a3b8;
  }
}

.gc-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 6px;
}

.gc-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.42;
  color: #1f2937;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
}

.gc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  overflow: hidden;
  max-height: 20px;

  .gc-tag,
  .gc-promo {
    font-size: 11px;
    line-height: 18px;
    padding: 0 5px;
    border-radius: 3px;
    white-space: nowrap;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .gc-tag {
    color: #b45309;
    background: #fff7ed;
  }

  .gc-promo {
    color: #e11d48;
    border: 1px solid #fecdd3;
    line-height: 16px;
  }
}

.gc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  color: #94a3b8;
}

.gc-store {
  font-size: 12px;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gc-bottom {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6px;
}

.gc-price {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  min-width: 0;
  color: #e11d48;

  .gc-symbol {
    font-size: 13px;
    font-weight: 700;
  }

  .gc-price-val {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.1;
  }

  .gc-orig {
    margin-left: 6px;
    font-size: 12px;
    color: #94a3b8;
    text-decoration: line-through;
  }
}

.gc-cart {
  flex: none;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: #e11d48;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  cursor: pointer;
}

.gc-card.is-placeholder {
  .gc-title {
    color: #94a3b8;
    font-weight: 500;
  }

  .gc-price {
    color: #cbd5e1;
  }
}

  .is-logo-placeholder {
    display: flex !important;
    align-items: center;
    justify-content: center;
    background: #f6f4ef !important;

    .placeholder-logo {
      width: 52% !important;
      height: auto !important;
      max-height: 44%;
      object-fit: contain !important;
      opacity: 0.34;
      filter: grayscale(100%);
    }
  }

  .skeleton-line {
    height: 12px;
    border-radius: 4px;
    background: #efeae0;
    margin-bottom: 8px;

    &.long {
      width: 88%;
    }

    &.short {
      width: 56%;
      margin-bottom: 10px;
    }
  }

  .is-placeholder-price {
    color: #a8a29e !important;

    * {
      color: #a8a29e !important;
      font-weight: 600 !important;
    }
  }

</style>
