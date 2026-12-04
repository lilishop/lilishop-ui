<template>
  <section class="decor-goods-list" v-loading="isFetching">
    <!-- 标题栏 -->
    <div class="floor-title-bar" v-if="shouldShowTitleBar">
      <div class="title-left">
        <h3 class="main-title">{{ options.title }}</h3>
        <span class="sub-title" v-if="options.subtitle">{{ options.subtitle }}</span>
      </div>
      <button
        type="button"
        class="more-link"
        v-if="options.showMoreLink !== false"
        @click="handleNavigateMore"
      >
        {{ options.moreText || '查看更多' }} &gt;
      </button>
    </div>

    <!-- 商品网格 -->
    <div
      class="goods-flow-grid"
      :class="[isGoodsBar ? 'is-goods-bar' : `cols-${actualColumns}`]"
      :style="isGoodsBar ? {} : { gridTemplateColumns: `repeat(${actualColumns}, 1fr)` }"
    >
      <article
        v-for="(g, idx) in sampleGoods"
        :key="g.id || idx"
        class="goods-flow-card"
      >
        <button
          type="button"
          class="card-thumb-wrap"
          :aria-label="g.goodsName ? `查看 ${g.goodsName} 详情` : '查看商品详情'"
          @click="handleNavigateGoods(g)"
        >
          <img :src="g.thumbnail || defaultThumb" :alt="g.goodsName || ''" loading="lazy" decoding="async" class="thumb-img" />
          <span class="self-tag" v-if="options.showTags !== false && g.selfOperated">自营</span>
        </button>

        <div class="card-body">
          <h4 class="goods-name" v-if="options.showTitle !== false">
            <button type="button" class="goods-name-btn" @click="handleNavigateGoods(g)">
              {{ g.goodsName }}
            </button>
          </h4>

          <div class="meta-row" v-if="hasMetaFields">
            <span v-if="options.showSales">{{ Number(g.buyCount) || 0 }}销量</span>
            <span v-if="options.showComment">{{ Number(g.commentNum) > 0 ? `${g.commentNum}条评价` : '暂无评价' }}</span>
            <span v-if="options.showGoodRate && g.grade != null">好评{{ g.grade }}%</span>
          </div>

          <div class="store-line" v-if="options.showStore && g.storeName">
            {{ g.storeName }}
          </div>

          <div class="price-row">
            <div class="price-box">
              <template v-if="options.showPrice !== false">
                <span class="symbol">￥</span>
                <span class="price-val">{{ g.price }}</span>
              </template>
              <span class="orig-price" v-if="options.showOriginalPrice && g.originalPrice && Number(g.originalPrice) > Number(g.price)">
                ￥{{ g.originalPrice }}
              </span>
            </div>
            <button
              type="button"
              class="add-cart-circle"
              v-if="options.showCartBtn !== false"
              :disabled="addingSkuId === g.id"
              :aria-label="g.goodsName ? `将 ${g.goodsName} 加入购物车` : '加入购物车'"
              title="加入购物车"
              @click="addToCart(g)"
            >
              +
            </button>
          </div>
        </div>
      </article>
    </div>

    <!-- 分页加载区：仅类目/最新商品模式且开启分页时展示 -->
    <div v-if="canPaginate" class="load-more-bar">
      <button
        v-if="options.loadMode === 'button' && hasMore"
        type="button"
        class="load-more-btn"
        :disabled="isLoadingMore"
        @click="loadNextPage"
      >
        {{ isLoadingMore ? '加载中...' : '加载更多' }}
      </button>
      <div v-else-if="options.loadMode === 'scroll' && hasMore" ref="sentinelRef" class="scroll-sentinel">
        {{ isLoadingMore ? '加载中...' : '下滑加载更多' }}
      </div>
      <div v-else-if="!hasMore && sampleGoods.length > 0 && currentPage > 1" class="no-more-tip">
        已经到底了
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { goodsList } from '@/api/goods';
import { useAppStore } from '@/stores/app';
import { navigateDecorateLink, navigateGoods } from '../decorateLink.js';
import {
  DEFAULT_GOODS_THUMB,
  normalizeLiveGoods,
  extractGoodsRecords,
  fetchLiveGoodsByConfigured,
  addGoodsToCart
} from '../decorateCart.js';

const router = useRouter();
const appStore = useAppStore();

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

const defaultThumb = DEFAULT_GOODS_THUMB;
const fetchedGoods = ref([]);
const isFetching = ref(false);
const isLoadingMore = ref(false);
const currentPage = ref(1);
const hasMore = ref(false);
const addingSkuId = ref('');
const sentinelRef = ref(null);
let goodsRequest = 0;
let scrollObserver = null;

const isGoodsBar = computed(() => props.component?.type === 'goodsBar');

const shouldShowTitleBar = computed(() => {
  if (props.options?.showTitleBar === false) return false;
  return Boolean(props.options?.title);
});

const hasMetaFields = computed(() => {
  return Boolean(props.options?.showSales || props.options?.showComment || props.options?.showGoodRate);
});

const canPaginate = computed(() => {
  const ds = props.options?.dataSource || 'manual';
  return (ds === 'category' || ds === 'latest') && props.options?.loadMode && props.options.loadMode !== 'none';
});

const actualColumns = computed(() => {
  const baseCols = Number(props.options?.columns) || 6;
  const ratio = props.componentStyle?.widthRatio || '100%';
  if (ratio === '16.67%' || ratio === '16.6%' || ratio === '16.7%') return 1;
  if (ratio === '33.33%' || ratio === '33.3%') return Math.min(baseCols, 2);
  if (ratio === '50%') return Math.min(baseCols, 3);
  if (ratio === '66.67%' || ratio === '66.6%' || ratio === '66.7%') return Math.min(baseCols, 4);
  return baseCols;
});

const sampleGoods = computed(() => fetchedGoods.value);

/**
 * 构造分类/最新商品列表查询参数
 * @param {number} pageNumber 页码
 * @returns {Object} goodsList 接口查询参数
 */
function buildAutoQueryParams(pageNumber) {
  const pageSize = Math.min(100, Math.max(1, Number(props.options?.goodsCount) || 12));
  const params = { pageNumber, pageSize };
  const ds = props.options?.dataSource || 'manual';
  if (ds === 'category') {
    const rawCat = props.options.categoryId || (Array.isArray(props.options.categoryIds) ? props.options.categoryIds[0] : '');
    if (rawCat) params.categoryId = String(rawCat).split(',').pop();
  }
  const sortKey = props.options?.sortType || (ds === 'latest' ? 'new' : 'default');
  const sorting = {
    sales: ['buyCount', 'desc'],
    price_asc: ['price', 'asc'],
    price_desc: ['price', 'desc'],
    new: ['releaseTime', 'desc']
  }[sortKey];
  if (sorting) [params.sort, params.order] = sorting;
  return params;
}

/**
 * 首屏拉取实时商品：手动模式按 SKU 批量查询；类目/最新商品模式按实时接口分页查询
 */
async function fetchGoods() {
  const version = ++goodsRequest;
  fetchedGoods.value = [];
  currentPage.value = 1;
  hasMore.value = false;
  isFetching.value = true;
  try {
    const ds = props.options?.dataSource || 'manual';
    if (ds !== 'category' && ds !== 'latest') {
      const liveList = await fetchLiveGoodsByConfigured(props.options?.goods || []);
      if (version !== goodsRequest) return;
      fetchedGoods.value = liveList;
      return;
    }
    const params = buildAutoQueryParams(1);
    const response = await goodsList(params);
    if (version !== goodsRequest) return;
    const records = extractGoodsRecords(response).map(normalizeLiveGoods);
    fetchedGoods.value = records;
    const maxPages = Math.max(1, Number(props.options?.maxPages) || 3);
    const total = Number(response.result?.total) || records.length;
    hasMore.value = canPaginate.value && currentPage.value < maxPages && fetchedGoods.value.length < total;
    await nextTick();
    setupScrollObserver();
  } catch (error) {
    if (version === goodsRequest) fetchedGoods.value = [];
  } finally {
    if (version === goodsRequest) isFetching.value = false;
  }
}

/**
 * 加载下一页（按钮点击或触底滚动触发）
 */
async function loadNextPage() {
  if (isLoadingMore.value || !hasMore.value) return;
  const maxPages = Math.max(1, Number(props.options?.maxPages) || 3);
  if (currentPage.value >= maxPages) {
    hasMore.value = false;
    return;
  }
  const version = goodsRequest;
  const nextPage = currentPage.value + 1;
  isLoadingMore.value = true;
  try {
    const response = await goodsList(buildAutoQueryParams(nextPage));
    if (version !== goodsRequest) return;
    const records = extractGoodsRecords(response).map(normalizeLiveGoods);
    const seen = new Set(fetchedGoods.value.map(item => item.id));
    records.forEach(item => {
      if (!seen.has(item.id)) fetchedGoods.value.push(item);
    });
    currentPage.value = nextPage;
    const total = Number(response.result?.total) || fetchedGoods.value.length;
    hasMore.value = records.length > 0 && currentPage.value < maxPages && fetchedGoods.value.length < total;
  } catch (error) {
    hasMore.value = false;
  } finally {
    if (version === goodsRequest) isLoadingMore.value = false;
  }
}

/**
 * 滚动触底模式挂载 IntersectionObserver
 */
function setupScrollObserver() {
  if (scrollObserver) {
    scrollObserver.disconnect();
    scrollObserver = null;
  }
  if (props.options?.loadMode !== 'scroll' || !hasMore.value || !sentinelRef.value || typeof IntersectionObserver === 'undefined') {
    return;
  }
  scrollObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some(e => e.isIntersecting)) loadNextPage();
    },
    { rootMargin: '120px' }
  );
  scrollObserver.observe(sentinelRef.value);
}

/**
 * 点击商品卡片跳转
 * @param {Object} g 商品对象
 */
function handleNavigateGoods(g) {
  navigateGoods(router, g);
}

/**
 * 点击“查看更多”跳转
 */
function handleNavigateMore() {
  const cat = props.options?.categoryId || (Array.isArray(props.options?.categoryIds) ? props.options.categoryIds[0] : '');
  const fallback = cat ? `/goodsList?categoryId=${cat}` : '/goodsList';
  navigateDecorateLink(router, props.options?.moreUrl, fallback);
}

/**
 * 调用真实加购接口
 * @param {Object} item 商品对象
 */
async function addToCart(item) {
  if (!item?.id || addingSkuId.value) return;
  addingSkuId.value = item.id;
  try {
    await addGoodsToCart(item.id, appStore);
  } finally {
    addingSkuId.value = '';
  }
}

onMounted(() => {
  fetchGoods();
});

watch(
  () => [
    props.options?.dataSource,
    props.options?.categoryId,
    props.options?.goodsCount,
    props.options?.sortType,
    props.options?.loadMode,
    props.options?.maxPages,
    JSON.stringify(props.options?.goods || [])
  ],
  () => {
    fetchGoods();
  }
);

onBeforeUnmount(() => {
  goodsRequest++;
  scrollObserver?.disconnect();
  scrollObserver = null;
});
</script>

<style lang="scss" scoped>
.decor-goods-list {
  width: 100%;
  box-sizing: border-box;

  .floor-title-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    padding: 0 4px;

    .title-left {
      display: flex;
      align-items: baseline;
      gap: 10px;

      .main-title {
        margin: 0;
        font-size: 20px;
        font-weight: 700;
        color: #1e293b;
      }

      .sub-title {
        font-size: 13px;
        color: #64748b;
      }
    }

    .more-link {
      padding: 0;
      border: 0;
      background: transparent;
      font: inherit;
      font-size: 13px;
      color: #64748b;
      text-decoration: none;
      cursor: pointer;

      &:hover {
        color: #e11d48;
      }

      &:focus-visible {
        outline: 2px solid #e11d48;
        outline-offset: 2px;
        border-radius: 4px;
      }
    }
  }

  .goods-flow-grid {
    display: grid;
    gap: 12px;

    &.is-goods-bar {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 6px;
      scroll-behavior: smooth;

      .goods-flow-card {
        flex: 0 0 210px;
      }
    }

    .goods-flow-card {
      background: #ffffff;
      border-radius: 8px;
      border: 1px solid #f1f5f9;
      padding: 10px;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s, box-shadow 0.2s;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
      }

      .card-thumb-wrap {
        position: relative;
        display: block;
        width: 100%;
        padding: 0;
        border: 0;
        aspect-ratio: 1 / 1;
        background: #f8fafc;
        border-radius: 6px;
        overflow: hidden;
        margin-bottom: 8px;
        cursor: pointer;

        &:focus-visible {
          outline: 2px solid #e11d48;
          outline-offset: 2px;
        }

        .thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .self-tag {
          position: absolute;
          top: 6px;
          left: 6px;
          background: #e11d48;
          color: #ffffff;
          font-size: 10px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 3px;
        }
      }

      .card-body {
        display: flex;
        flex-direction: column;
        flex: 1;

        .goods-name {
          margin: 0 0 6px;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.4;
          height: 40px;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;

          .goods-name-btn {
            display: inline;
            padding: 0;
            border: 0;
            background: transparent;
            font: inherit;
            color: #1e293b;
            text-align: left;
            text-decoration: none;
            cursor: pointer;

            &:hover {
              color: #e11d48;
            }

            &:focus-visible {
              outline: 2px solid #e11d48;
              outline-offset: 2px;
              border-radius: 3px;
            }
          }
        }

        .meta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 11px;
          color: #64748b;
          font-variant-numeric: tabular-nums;
          margin-bottom: 4px;
        }

        .store-line {
          font-size: 11px;
          color: #64748b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 6px;
        }

        .price-row {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;

          .price-box {
            display: flex;
            align-items: baseline;
            font-variant-numeric: tabular-nums;

            .symbol {
              font-size: 12px;
              font-weight: 700;
              color: #e11d48;
            }

            .price-val {
              font-size: 18px;
              font-weight: 800;
              color: #e11d48;
            }

            .orig-price {
              font-size: 11px;
              color: #64748b;
              text-decoration: line-through;
              margin-left: 4px;
            }
          }

          .add-cart-circle {
            width: 26px;
            height: 26px;
            border-radius: 50%;
            border: none;
            background: #f1f5f9;
            color: #64748b;
            font-size: 16px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background-color 0.2s, color 0.2s;

            &:hover:not(:disabled) {
              background: #e11d48;
              color: #ffffff;
            }

            &:focus-visible {
              outline: 2px solid #e11d48;
              outline-offset: 2px;
            }

            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
    }
  }

  .load-more-bar {
    margin-top: 18px;
    text-align: center;

    .load-more-btn {
      padding: 8px 28px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #475569;
      font-size: 13px;
      cursor: pointer;

      &:hover:not(:disabled) {
        border-color: #e11d48;
        color: #e11d48;
      }

      &:focus-visible {
        outline: 2px solid #e11d48;
        outline-offset: 2px;
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .scroll-sentinel,
    .no-more-tip {
      font-size: 12px;
      color: #64748b;
      padding: 8px 0;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-goods-list {
    .goods-flow-grid.is-goods-bar {
      scroll-behavior: auto;
    }

    .goods-flow-grid .goods-flow-card,
    .goods-flow-grid .goods-flow-card .card-body .price-row .add-cart-circle {
      transition: none;
    }

    .goods-flow-grid .goods-flow-card:hover {
      transform: none;
    }
  }
}
</style>
