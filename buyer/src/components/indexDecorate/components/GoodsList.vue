<template>
  <div class="decor-goods-list" :style="customStyle" v-loading="isFetching">
    <!-- 标题栏 -->
    <div class="floor-title-bar" v-if="options.showTitle !== false && options.title">
      <div class="title-left">
        <h3 class="main-title">{{ options.title }}</h3>
        <span class="sub-title" v-if="options.subtitle">{{ options.subtitle }}</span>
      </div>
      <router-link
        :to="options.moreUrl || (options.categoryId ? `/goodsList?categoryId=${options.categoryId}` : '/goodsList')"
        class="more-link"
        v-if="options.showMoreLink !== false"
      >
        {{ options.moreText || '查看更多' }} &gt;
      </router-link>
    </div>

    <!-- 6 列商品列表网格 (整行展示 6 个商品) -->
    <div
      class="goods-flow-grid"
      :class="`cols-${actualColumns}`"
      :style="{ gridTemplateColumns: `repeat(${actualColumns}, 1fr)` }"
    >
      <div
        v-for="(g, idx) in sampleGoods"
        :key="g.id || idx"
        class="goods-flow-card"
      >
        <router-link
          :to="{ path: '/goodsDetail', query: { skuId: g.id, goodsId: g.goodsId || g.id } }"
          class="card-thumb-wrap"
        >
          <img :src="g.thumbnail || defaultThumb" :alt="g.goodsName" class="thumb-img" />
          <span class="self-tag" v-if="idx % 3 === 0">自营</span>
        </router-link>

        <div class="card-body">
          <h4 class="goods-name" v-if="options.showTitle !== false">
            <router-link :to="{ path: '/goodsDetail', query: { skuId: g.id, goodsId: g.goodsId || g.id } }">
              {{ g.goodsName }}
            </router-link>
          </h4>

          <div class="price-row">
            <div class="price-box">
              <span class="symbol">￥</span>
              <span class="price-val" v-if="options.showPrice !== false">{{ g.price }}</span>
              <span class="orig-price" v-if="options.showOriginalPrice && g.originalPrice">￥{{ g.originalPrice }}</span>
            </div>
            <button
              type="button"
              class="add-cart-circle"
              v-if="options.showCartBtn !== false"
              title="加入购物车"
              @click="addToCart(g)"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { goodsList } from '@/api/goods';

const router = useRouter();

function handleNavigateGoods(g) {
  if (g.url) {
    const url = String(g.url).trim();
    if (/^https?:\/\//i.test(url)) {
      window.open(url, '_blank');
      return;
    }
    router.push(url);
    return;
  }
  router.push({
    path: '/goodsDetail',
    query: { skuId: g.id, goodsId: g.goodsId || g.id }
  });
}

function handleNavigateMore() {
  const url = props.options?.moreUrl || (props.options?.categoryId ? `/goodsList?categoryId=${props.options.categoryId}` : '/goodsList');
  if (/^https?:\/\//i.test(url)) {
    window.open(url, '_blank');
  } else {
    router.push(url);
  }
}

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

const defaultThumb = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png';

const fetchedGoods = ref([]);
const isFetching = ref(false);
let goodsRequest = 0;

/** 使用服务端实时商品字段，装修配置仅保留顺序与自定义链接等展示元数据。 */
function liveGoods(item) {
  return {
    ...item,
    id: item.id,
    goodsId: item.goodsId || item.id,
    goodsName: item.goodsName || item.name,
    price: item.price,
    originalPrice: item.originalPrice ?? item.price,
    thumbnail: item.thumbnail || item.pic || defaultThumb
  };
}

/** 校验既有搜索接口结果，空结果不回退装修快照或模拟商品。 */
function goodsRecords(response) {
  if (!response?.success || !Array.isArray(response.result?.records)) throw new Error('商品列表加载失败');
  return response.result.records;
}

/** 手选SKU与分类商品统一查询实时接口，库存开关及上下架资格均由后端处理。 */
async function fetchGoods() {
  const version = ++goodsRequest;
  fetchedGoods.value = [];
  isFetching.value = true;
  try {
    if (props.options.dataSource !== 'category') {
      const configured = props.options.goods || [];
      const ids = [...new Set(configured.map(item => String(item.id || item.skuId || '')).filter(Boolean))];
      const batches = [];
      for (let i = 0; i < ids.length; i += 100) batches.push(ids.slice(i, i + 100));
      const responses = await Promise.all(batches.map(batch => goodsList({ ids: batch.join(','), pageNumber: 1, pageSize: batch.length })));
      if (version !== goodsRequest) return;
      const current = new Map(responses.flatMap(goodsRecords).map(item => [String(item.id), liveGoods(item)]));
      fetchedGoods.value = configured.flatMap(item => {
        const live = current.get(String(item.id || item.skuId || ''));
        return live ? [{ ...item, ...live }] : [];
      });
      return;
    }
    const count = Math.min(100, Math.max(1, Number(props.options.goodsCount) || (props.component?.type === 'goodsCard' ? 1 : 6)));
    const params = { pageNumber: 1, pageSize: count };
    if (props.options.categoryId) params.categoryId = String(props.options.categoryId).split(',').pop();
    const sorting = { sales: ['buyCount', 'desc'], price_asc: ['price', 'asc'], price_desc: ['price', 'desc'], new: ['releaseTime', 'desc'] }[props.options.sortType];
    if (sorting) [params.sort, params.order] = sorting;
    const response = await goodsList(params);
    if (version !== goodsRequest) return;
    fetchedGoods.value = goodsRecords(response).slice(0, count).map(liveGoods);
  } catch (error) {
    if (version === goodsRequest) fetchedGoods.value = [];
  } finally {
    if (version === goodsRequest) isFetching.value = false;
  }
}

onMounted(() => {
  fetchGoods();
});

watch(
  () => [props.options.dataSource, props.options.categoryId, props.options.goodsCount, props.options.sortType, JSON.stringify(props.options.goods || [])],
  () => {
    fetchGoods();
  }
);
onBeforeUnmount(() => { goodsRequest++; });

const isGoodsCard = computed(() => {
  return props.component?.type === 'goodsCard' || props.options?.type === 'goodsCard';
});

const actualColumns = computed(() => {
  let baseCols = Number(props.options?.columns) || 6;
  const ratio = props.componentStyle?.widthRatio || '100%';
  if (ratio === '16.67%' || ratio === '16.6%' || ratio === '16.7%') {
    return 1;
  }
  if (ratio === '33.33%' || ratio === '33.3%') {
    return Math.min(baseCols, 2);
  }
  if (ratio === '50%') {
    return Math.min(baseCols, 3);
  }
  if (ratio === '66.67%' || ratio === '66.6%' || ratio === '66.7%') {
    return Math.min(baseCols, 4);
  }
  return baseCols; // 100% 默认 6 列
});

const customStyle = computed(() => {
  const s = props.componentStyle || {};
  return {
    backgroundColor: s.backgroundColor || 'transparent',
    padding: Array.isArray(s.padding)
      ? `${s.padding[0]}px ${s.padding[1]}px ${s.padding[2]}px ${s.padding[3]}px`
      : '14px 0',
    borderRadius: Array.isArray(s.radius)
      ? `${s.radius[0]}px ${s.radius[1]}px ${s.radius[2]}px ${s.radius[3]}px`
      : '0'
  };
});

const sampleGoods = computed(() => fetchedGoods.value);

function addToCart(item) {
  ElMessage.success(`已将 "${item.goodsName?.slice(0, 10)}..." 加入购物车`);
}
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
        font-size: 20px;
        font-weight: 700;
        color: #1e293b;
        margin: 0;
      }

      .sub-title {
        font-size: 13px;
        color: #94a3b8;
      }
    }

    .more-link {
      cursor: pointer;
      font-size: 13px;
      color: #64748b;
      text-decoration: none;
      transition: color 0.2s;

      &:hover {
        color: #e11d48;
      }
    }
  }

  .goods-flow-grid {
    display: grid;
    gap: 12px;

    .goods-flow-card {
      background: #ffffff;
      border-radius: 8px;
      border: 1px solid #f1f5f9;
      padding: 10px;
      display: flex;
      flex-direction: column;
      transition: all 0.25s ease;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.08);
        border-color: #e2e8f0;

        .thumb-img {
          transform: scale(1.05);
        }

        .add-cart-circle {
          background: #e11d48;
          color: #ffffff;
        }
      }

      .card-thumb-wrap {
        cursor: pointer;
        display: block;
        position: relative;
        width: 100%;
        aspect-ratio: 1 / 1;
        background: #f8fafc;
        border-radius: 6px;
        overflow: hidden;
        margin-bottom: 8px;

        .thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }

        .self-tag {
          position: absolute;
          top: 6px;
          left: 6px;
          background: #e11d48;
          color: #ffffff;
          font-size: 9px;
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
          font-size: 14px;
          font-weight: 500;
          line-height: 1.4;
          height: 40px;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          margin: 0 0 4px 0;

          a {
            color: #1e293b;
            text-decoration: none;
            &:hover {
              color: #e11d48;
            }
          }
        }

        .meta-row {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          color: #94a3b8;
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

            .symbol {
              font-size: 11px;
              font-weight: 700;
              color: #e11d48;
            }

            .price-val {
              font-size: 16px;
              font-weight: 800;
              color: #e11d48;
            }

            .orig-price {
              font-size: 10px;
              color: #94a3b8;
              text-decoration: line-through;
              margin-left: 3px;
            }
          }

          .add-cart-circle {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            border: none;
            background: #f1f5f9;
            color: #64748b;
            font-size: 14px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
          }
        }
      }
    }
  }
}
</style>
