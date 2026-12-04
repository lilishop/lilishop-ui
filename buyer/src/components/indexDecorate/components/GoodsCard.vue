<!--
  买家端商品卡片（goodsCard）：横向小卡片网格，按商品位的 SKU 批量查询实时商品数据渲染。
  价格、库存、上下架以服务端为准，查不到的商品位（已下架/不存在/未选择商品）不展示；运营仅可覆盖名称、标签/卖点和链接。
  结构与样式需与管理端 TplGoodsCard.vue 保持一致。
  @author Bulbasaur
  @since 2026-12-02
-->
<template>
  <section class="goods-card-block is-live" v-if="cards.length">
    <div class="gc-grid" :style="gridStyle">
      <article
        v-for="card in cards"
        :key="card.key"
        class="gc-card"
      >
        <div class="gc-thumb" :style="thumbStyle">
          <img v-if="card.thumbnail" :src="card.thumbnail" :alt="card.name || ''" width="112" height="112" loading="lazy" decoding="async" class="gc-thumb-img" />
        </div>
        <div class="gc-info">
          <div class="gc-title" :title="card.name">
            <button type="button" class="gc-title-btn" @click="handleNavigate(card)">{{ card.name }}</button>
          </div>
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
            <button
              v-if="view.fields.cart"
              type="button"
              class="gc-cart"
              :aria-label="card.name ? `将 ${card.name} 加入购物车` : '加入购物车'"
              title="加入购物车"
              :disabled="addingSku === card.skuId"
              @click.stop="handleAddCart(card)"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
                <path fill="currentColor" d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5.2 4l.6 3H21l-2 8H7.6L4.4 2H1v2h2.8l.4 2Zm3.2 9h9l1-4H7.6l.8 4Z" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { goodsList } from '@/api/goods';
import { addCartGoods, cartCount } from '@/api/cart.js';
import { Message } from '@/utils/message';
import { useAppStore } from '@/stores/app';
import { navigateGoods, goodsDetailLocation } from '../decorateLink.js';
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

/** 路由实例，用于卡片跳转 */
const router = useRouter();
/** 全局状态，加购成功后同步购物车数量 */
const appStore = useAppStore();

/** SKU ID → 服务端实时商品 */
const liveMap = ref(new Map());
/** 正在加购的 SKU，防止重复点击 */
const addingSku = ref('');
let requestVersion = 0;

/** 规范化后的渲染配置（兼容旧数据） */
const view = computed(() => normalizeGoodsCardOptions(props.options || {}, props.componentStyle || {}));

/** 仅渲染查到实时数据的商品位，顺序与配置一致 */
const cards = computed(() => view.value.items.flatMap((item) => {
  const live = item.skuId ? liveMap.value.get(String(item.skuId)) : null;
  return live ? [buildGoodsCardView(item, live, view.value.fields)] : [];
}));

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${view.value.columns}, minmax(0, 1fr))`,
  gap: `${view.value.gap}px`
}));

const thumbStyle = computed(() => ({ borderRadius: `${view.value.imageRadius}px` }));

onMounted(fetchLiveGoods);
watch(() => view.value.items.map(item => item.skuId).join(','), fetchLiveGoods);
onBeforeUnmount(() => { requestVersion++; });

/**
 * 按商品位 SKU 批量查询实时商品（每批最多 100 个），以接口结果为准；请求失败时不展示任何商品，不回退装修快照。
 */
async function fetchLiveGoods() {
  const version = ++requestVersion;
  const ids = [...new Set(view.value.items.map(item => String(item.skuId || '')).filter(Boolean))];
  if (!ids.length) {
    liveMap.value = new Map();
    return;
  }
  try {
    const batches = [];
    for (let i = 0; i < ids.length; i += 100) batches.push(ids.slice(i, i + 100));
    const responses = await Promise.all(batches.map(batch => goodsList({ ids: batch.join(','), pageNumber: 1, pageSize: batch.length })));
    if (version !== requestVersion) return;
    const map = new Map();
    responses.forEach((response) => {
      if (!response?.success || !Array.isArray(response.result?.records)) throw new Error('商品数据加载失败');
      response.result.records.forEach((record) => { map.set(String(record.id), record); });
    });
    liveMap.value = map;
  } catch (error) {
    if (version === requestVersion) liveMap.value = new Map();
  }
}

/**
 * 点击卡片：配置了自定义链接时按链接跳转，否则进入商品详情。
 * 兼容旧数据/链接选择器生成的 /goods/:id 地址（买家端无此路由），转换为商品详情页。
 * @param {Object} card 卡片展示数据
 */
function handleNavigate(card) {
  const legacy = /^\/goods\/([^/?#]+)$/.exec(card.url);
  if (legacy) {
    const sameSku = legacy[1] === card.skuId;
    router.push(goodsDetailLocation(sameSku ? { id: card.skuId, goodsId: card.goodsId } : { id: legacy[1] }));
    return;
  }
  navigateGoods(router, { id: card.skuId, goodsId: card.goodsId, url: card.url });
}

/**
 * 加入购物车（数量 1），调用买家端既有加购接口；未登录或登录过期由请求拦截器统一引导登录。
 * 仅在接口返回成功后提示并刷新购物车数量，失败时展示服务端原因。
 * @param {Object} card 卡片展示数据
 */
function handleAddCart(card) {
  if (!card.skuId || addingSku.value) return;
  addingSku.value = card.skuId;
  addCartGoods({ skuId: card.skuId, num: 1 })
    .then((res) => {
      if (res?.success) {
        Message.success('商品已成功添加到购物车');
        cartCount().then((countRes) => {
          if (countRes?.success) appStore.setCartNum(countRes.result);
        }).catch(() => {});
      } else if (res?.message) {
        Message.warning(res.message);
      }
    })
    .catch(() => {})
    .finally(() => { addingSku.value = ''; });
}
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
  color: #64748b;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
}

.gc-grid {
  display: grid;
}

.gc-card {
  position: relative;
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
    color: #64748b;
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

  .gc-title-btn {
    padding: 0;
    border: 0;
    background: transparent;
    font: inherit;
    color: inherit;
    text-align: left;
    cursor: pointer;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
    }

    &:focus-visible {
      outline: none;
    }
  }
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
  color: #64748b;
  font-variant-numeric: tabular-nums;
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
  font-variant-numeric: tabular-nums;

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
    color: #64748b;
    text-decoration: line-through;
  }
}

.gc-cart {
  position: relative;
  z-index: 1;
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

  &:focus-visible {
    outline: 2px solid #e11d48;
    outline-offset: 2px;
  }
}

.gc-card.is-placeholder {
  .gc-title {
    color: #64748b;
    font-weight: 500;
  }

  .gc-price {
    color: #cbd5e1;
  }
}

.goods-card-block.is-live {
  user-select: auto;

  .gc-card {
    cursor: pointer;
    transition: box-shadow 0.2s ease, transform 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08);

      .gc-title {
        color: #e11d48;
      }
    }

    &:has(.gc-title-btn:focus-visible) {
      outline: 2px solid #e11d48;
      outline-offset: 2px;
    }
  }

  .gc-cart:disabled {
    opacity: 0.6;
    cursor: wait;
  }
}

@media (prefers-reduced-motion: reduce) {
  .goods-card-block.is-live .gc-card {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}
</style>
