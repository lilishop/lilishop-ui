<template>
  <div class="wrapper">
    <TopBar></TopBar>
    <SearchHeader @search="handleSearch"></SearchHeader>

    <main class="container">
      <!-- 商品筛选栏 -->
      <GoodsClassNav @getParams="getParams"></GoodsClassNav>

      <!-- 商品展示容器 -->
      <section class="goods-list-box">
        <!-- 排序栏 -->
        <div class="goods-list-tool" role="region" aria-label="商品排序">
          <ul>
            <li v-for="(item, index) in goodsTool" :key="item.en || 'default'">
              <button
                type="button"
                class="sort-btn"
                :class="{ 'goods-list-tool-active': index === sortIndex }"
                :aria-pressed="index === sortIndex"
                @click="orderBy(item.en, index)"
              >
                {{ item.title }}
              </button>
            </li>
            <li class="price-sort">
              <button
                type="button"
                class="sort-btn"
                :class="{ 'goods-list-tool-active': priceSortIndex === sortIndex }"
                :aria-pressed="priceSortIndex === sortIndex"
                :aria-label="
                  priceSortIndex === sortIndex
                    ? sortPriceIndex === 'asc'
                      ? '按价格升序排序'
                      : '按价格降序排序'
                    : '按价格排序'
                "
                @click="orderBy('price', priceSortIndex)"
              >
                <span>价格</span>
                <span class="price-arrows" aria-hidden="true">
                  <el-icon :class="{ 'is-on': priceSortIndex === sortIndex && sortPriceIndex === 'asc' }">
                    <ArrowUp />
                  </el-icon>
                  <el-icon :class="{ 'is-on': priceSortIndex === sortIndex && sortPriceIndex === 'desc' }">
                    <ArrowDown />
                  </el-icon>
                </span>
              </button>
            </li>
          </ul>
          <span class="tool-total" aria-live="polite">
            共 <strong>{{ formatCount(total) }}</strong> 件商品
          </span>
        </div>

        <!-- 首次加载骨架屏 -->
        <div v-if="loading && displayGoods.length === 0" class="goods-skeleton-grid" aria-busy="true">
          <div v-for="n in 10" :key="n" class="goods-skeleton-card">
            <el-skeleton animated>
              <template #template>
                <el-skeleton-item variant="image" class="sk-img" />
                <el-skeleton-item variant="text" class="sk-price" />
                <el-skeleton-item variant="text" class="sk-title" />
                <el-skeleton-item variant="text" class="sk-meta" />
              </template>
            </el-skeleton>
          </div>
        </div>

        <!-- 加载失败状态 -->
        <div v-else-if="loadError" class="list-state-box">
          <p class="state-text">商品列表加载失败，请稍后重试</p>
          <button type="button" class="state-btn" @click="getGoodsList">重新加载</button>
        </div>

        <template v-else>
          <!-- 空态 + 为你推荐标题 -->
          <div v-if="searched && !loading && goodsList.length === 0" class="list-empty">
            <empty :_Title="emptyTitle" />
            <h2 v-if="recommendList.length" class="recommend-title">为你推荐</h2>
          </div>

          <!-- 商品网格 -->
          <div
            v-if="displayGoods.length"
            class="goods-grid"
            :class="{ 'is-refreshing': loading }"
          >
            <article
              class="goods-card"
              role="button"
              tabindex="0"
              v-for="(item, index) in displayGoods"
              :key="item.id || index"
              @click="goGoodsDetail(item.id, item.goodsId)"
              @keydown.enter.self.prevent="goGoodsDetail(item.id, item.goodsId)"
              @keydown.space.self.prevent="goGoodsDetail(item.id, item.goodsId)"
            >
              <div class="goods-card-img">
                <GoodsThumb :src="item.thumbnail" :alt="item.goodsName" />
              </div>
              <div class="goods-card-price">
                <span class="price-text">{{
                  formatPrice($filters.goodsDisplayPrice(item))
                }}</span>
              </div>
              <div class="goods-card-title" :title="item.goodsName">
                {{ item.goodsName }}
              </div>
              <div class="goods-card-meta">
                <span>{{ formatReviewSummary(item) }}</span>
                <span class="goods-card-sales">销量 {{ formatCount(item.buyCount) }}</span>
              </div>
              <div class="goods-card-seller">
                <button
                  type="button"
                  class="store-link-btn"
                  :title="item.storeName"
                  @click.stop="goShopPage(item.storeId)"
                >
                  {{ item.storeName }}
                </button>
                <span v-if="item.selfOperated" class="self-badge">自营</span>
              </div>
            </article>
          </div>
        </template>
      </section>

      <div class="goods-page" v-if="showPagination">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :page-sizes="[20, 40, 60]"
          @current-change="changePageNum"
          @size-change="changePageSize"
          :total="total"
          layout="total, prev, pager, next, sizes"
        ></el-pagination>
      </div>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script>
export default {
  name: "GoodsList",
  beforeRouteEnter(to, from, next) {
    window.scrollTo(0, 0);
    next();
  },
};
</script>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { ArrowDown, ArrowUp } from "@element-plus/icons-vue";
import GoodsClassNav from "@/components/nav/GoodsClassNav";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import * as apiGoods from "@/api/goods";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";

const route = useRoute();
const router = useRouter();

const sortIndex = ref(0);
const priceSortIndex = 4;
const sortPriceIndex = ref(false);
const searched = ref(false);
const loadError = ref(false);
const recommendList = ref([]);

const goodsTool = [
  { title: "综合", en: "" },
  { title: "销量", en: "buyCount" },
  { title: "评论数", en: "commentNum" },
  { title: "新品", en: "releaseTime" },
];

const goodsList = ref([]);
const loading = ref(false);
const total = ref(0);
let requestSeq = 0;

const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  categoryId: "",
  keyword: "",
  promotionType: "",
  promotionsId: "",
  brandId: "",
  prop: "",
  sort: "",
  order: "",
});

const displayGoods = computed(() => {
  if (goodsList.value.length) return goodsList.value;
  return searched.value && !loading.value && !loadError.value
    ? recommendList.value
    : [];
});

const emptyTitle = computed(() => {
  const keyword = params.keyword;
  return keyword ? `没有找到与“${keyword}”相关的商品` : "暂无商品";
});

const showPagination = computed(
  () => total.value > params.pageSize || params.pageNumber > 1
);

/**
 * 将路由查询参数同步到列表请求参数，清理不再存在的旧过滤项
 * @param {Object} query 路由 query 对象
 */
function applyRouteQuery(query) {
  const q = query || {};
  params.pageNumber = 1;
  params.keyword = typeof q.keyword === "string" ? q.keyword.trim() : "";
  params.promotionType = q.promotionType || "";
  params.promotionsId = q.promotionsId || "";
  params.brandId = "";
  params.prop = "";
  if (q.categoryId) {
    const cateId = String(q.categoryId).split(",");
    params.categoryId = cateId[cateId.length - 1];
  } else {
    params.categoryId = "";
  }
}

watch(
  () => route.query,
  (query) => {
    if (route.path !== "/goodsList") return;
    applyRouteQuery(query);
    getGoodsList();
  }
);

/**
 * 搜索回调：当关键词与当前 URL 一致时直接刷新；关键词变化交由 SearchHeader 的路由跳转统一触发
 * @param {string} key 搜索关键词
 */
function handleSearch(key) {
  const normalized = typeof key === "string" ? key.trim() : "";
  if (normalized === String(route.query.keyword || "").trim() && !route.query.categoryId) {
    params.keyword = normalized;
    params.categoryId = "";
    params.pageNumber = 1;
    getGoodsList();
  }
}

/**
 * 切换商品排序方式并回到第 1 页
 * @param {string} data 排序字段
 * @param {number} index 排序按钮索引
 */
function orderBy(data, index) {
  if (data !== "price" && sortIndex.value === index) return;
  sortIndex.value = index;
  params.sort = data;
  params.pageNumber = 1;
  if (data === "price") {
    sortPriceIndex.value = sortPriceIndex.value === "asc" ? "desc" : "asc";
    params.order = sortPriceIndex.value;
  } else {
    sortPriceIndex.value = false;
    params.order = data ? "desc" : "";
  }
  getGoodsList();
}

/**
 * 格式化商品价格为半角 ¥ 千分位金额
 * @param {number|string|null|undefined} price 金额（元）
 * @returns {string} 格式化金额
 */
function formatPrice(price) {
  const num = Number(price);
  const safe = Number.isNaN(num) ? 0 : num;
  return `¥${safe.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * 格式化数量为千分位数字
 * @param {number|string|null|undefined} count 数量
 * @returns {string} 千分位字符串
 */
function formatCount(count) {
  const num = Number(count);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/**
 * 0 评价商品显示暂无评价，避免误导性展示 100% 好评
 * @param {Object} item 商品项
 * @returns {string} 好评率或暂无评价文案
 */
function formatReviewSummary(item) {
  const commentCount = Number(item?.commentNum) || 0;
  if (commentCount <= 0) {
    return "暂无评价";
  }
  return `${formatGrade(item?.grade)}%好评`;
}

/**
 * 格式化好评率数值
 * @param {number|string|null|undefined} grade 原始好评率
 * @returns {string|number} 格式化好评率
 */
function formatGrade(grade) {
  if (grade === null || grade === undefined || grade === "") {
    return 100;
  }
  const num = Number(grade);
  if (Number.isNaN(num)) {
    return 100;
  }
  const fixed = Number(num.toFixed(1));
  return fixed % 1 === 0 ? fixed.toFixed(0) : String(fixed);
}

/**
 * 在新标签页安全打开商品详情
 * @param {string} skuId SKU ID
 * @param {string} goodsId 商品 ID
 */
function goGoodsDetail(skuId, goodsId) {
  const location = {
    path: "/goodsDetail",
    query: { skuId, goodsId },
  };
  window.open(router.resolve(location).href, "_blank", "noopener,noreferrer");
}

/**
 * 跳转店铺主页
 * @param {string} id 店铺 ID
 */
function goShopPage(id) {
  if (!id) {
    Message.warning("店铺信息不存在");
    return;
  }
  router.push({
    path: "/merchant",
    query: { id },
  });
}

/**
 * 切换页码并回到顶部
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  getGoodsList();
  window.scrollTo(0, 0);
}

/**
 * 切换每页条数并回到第 1 页
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getGoodsList();
  window.scrollTo(0, 0);
}

/**
 * 构建过滤空值后的查询对象并拉取商品列表（带请求序号防乱序覆盖）
 */
function getGoodsList() {
  const seq = ++requestSeq;
  loading.value = true;
  loadError.value = false;
  const query = {
    pageNumber: params.pageNumber,
    pageSize: params.pageSize,
  };
  if (params.categoryId) query.categoryId = params.categoryId;
  if (params.keyword) query.keyword = params.keyword;
  if (params.promotionType) query.promotionType = params.promotionType;
  if (params.promotionsId) query.promotionsId = params.promotionsId;
  if (params.brandId) query.brandId = params.brandId;
  if (params.prop) query.prop = params.prop;
  if (params.sort) {
    query.sort = params.sort;
    query.order = params.order || "desc";
  }

  apiGoods
    .goodsList(query)
    .then((res) => {
      if (seq !== requestSeq) return;
      if (res && res.success) {
        goodsList.value = res.result?.records || [];
        total.value = res.result?.total || 0;
        if (!goodsList.value.length) loadRecommend();
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      if (seq !== requestSeq) return;
      loadError.value = true;
    })
    .finally(() => {
      if (seq !== requestSeq) return;
      loading.value = false;
      searched.value = true;
    });
}

/**
 * 搜索无结果时加载热销推荐商品
 */
function loadRecommend() {
  if (recommendList.value.length) return;
  apiGoods
    .goodsList({ pageNumber: 1, pageSize: 10, sort: "buyCount", order: "desc" })
    .then((res) => {
      if (res && res.success) recommendList.value = res.result?.records || [];
    })
    .catch(() => {
      // 推荐列表为可选数据，加载失败不阻塞搜索页
    });
}

/**
 * 接收品牌与属性筛选条件并回到第 1 页重新查询
 * @param {{brandId?: string, prop?: string}} val 筛选参数
 */
function getParams(val) {
  params.brandId = val?.brandId || "";
  params.prop = val?.prop || "";
  params.pageNumber = 1;
  getGoodsList();
}

applyRouteQuery(route.query);
getGoodsList();
</script>

<style scoped lang="scss">
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);

.wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.container {
  flex: 1;
  margin: 16px auto 36px;
  width: 1200px;
  min-width: 1000px;
  position: relative;
}

.goods-list-box {
  position: relative;
  width: 100%;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  overflow: hidden;
}

/* ---------------排序栏------------------- */
.goods-list-tool {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 50px;
  padding: 0 20px;
  border-bottom: 1px solid #eef0f3;
  background-color: #fff;
  box-sizing: border-box;
}

.goods-list-tool ul {
  display: flex;
  align-items: stretch;
  gap: 24px;
  height: 100%;
  padding: 0;
  font-size: 14px;
  margin: 0;
  list-style: none;
}

.goods-list-tool li {
  display: flex;
  align-items: stretch;
}

.goods-list-tool .sort-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 100%;
  padding: 0 2px;
  border: none;
  background-color: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  color: #4b5563;
  line-height: 1;
  white-space: nowrap;
  box-sizing: border-box;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -4px;
    border-radius: 4px;
  }
}

.goods-list-tool-active {
  color: $theme_color !important;
  font-weight: 600 !important;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background: $theme_color;
  }
}

.price-sort .price-arrows {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  line-height: 0;

  .el-icon {
    font-size: 8px;
    line-height: 1;
    height: 6px;
    color: #c5cbd5;

    :deep(svg) {
      width: 8px;
      height: 8px;
    }

    &.is-on {
      color: $theme_color;
    }
  }
}

.tool-total {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;

  strong {
    color: #171a26;
    font-weight: 600;
  }
}

/* ---------------骨架屏与状态------------------- */
.goods-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  padding: 20px;
}

.goods-skeleton-card {
  .sk-img {
    width: 100%;
    height: 196px;
    border-radius: 6px;
  }

  .sk-price {
    width: 45%;
    height: 18px;
    margin-top: 10px;
  }

  .sk-title {
    width: 100%;
    height: 14px;
    margin-top: 8px;
  }

  .sk-meta {
    width: 70%;
    height: 12px;
    margin-top: 6px;
  }
}

.list-state-box {
  padding: 56px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  .state-text {
    margin: 0;
    color: #4b5563;
    font-size: 14px;
  }

  .state-btn {
    height: 34px;
    padding: 0 18px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    color: #171a26;
    font-family: inherit;
    font-size: 13px;
    cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease;

    &:hover {
      border-color: $theme_color;
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.list-empty {
  padding-top: 16px;
}

.recommend-title {
  margin: 0;
  padding: 12px 20px 4px;
  border-top: 1px solid #eef0f3;
  color: #171a26;
  font-size: 15px;
  font-weight: 600;
}

/* ---------------商品网格------------------- */
.goods-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  padding: 20px;
  background: #fff;
  box-sizing: border-box;
  transition: opacity 0.15s ease;

  &.is-refreshing {
    opacity: 0.65;
    pointer-events: none;
  }
}

.goods-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 10px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  box-sizing: border-box;
  cursor: pointer;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: color-mix(in srgb, #{$theme_color} 40%, #eef0f3);
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.goods-card-img {
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  background: #f7f8fa;

  :deep(img) {
    transition: transform 0.25s ease;
  }
}

.goods-card:hover .goods-card-img :deep(img) {
  transform: scale(1.03);
}

.goods-card-price {
  margin-top: 10px;
}

.price-text {
  color: $theme_color;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
}

.goods-card-title {
  height: 40px;
  margin: 6px 0 8px;
  color: #171a26;
  font-size: 13px;
  line-height: 20px;
  word-break: break-word;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  transition: color 0.15s ease;
}

.goods-card:hover .goods-card-title {
  color: $theme_color;
}

.goods-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  color: #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.goods-card-sales {
  flex-shrink: 0;
}

.goods-card-seller {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px solid #f3f4f6;
  font-size: 12px;

  .store-link-btn {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border: none;
    background: transparent;
    padding: 0;
    font: inherit;
    color: #6b7280;
    cursor: pointer;
    border-radius: 3px;
    text-align: left;
    transition: color 0.15s ease;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }

  .self-badge {
    flex-shrink: 0;
    padding: 1px 5px;
    border-radius: 4px;
    background: $theme_tint;
    color: $theme_color;
    font-size: 11px;
    font-weight: 600;
    line-height: 16px;
  }
}

.goods-page {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (prefers-reduced-motion: reduce) {
  .goods-list-tool .sort-btn,
  .goods-grid,
  .goods-card,
  .goods-card-img :deep(img),
  .goods-card-title,
  .goods-card-seller .store-link-btn,
  .list-state-box .state-btn {
    transition: none;
  }

  .goods-card:hover .goods-card-img :deep(img) {
    transform: none;
  }
}
</style>
