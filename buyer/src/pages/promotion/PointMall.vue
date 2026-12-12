<template>
  <div class="point-mall">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>

    <main class="mall-main">
      <!-- 页头：标题 + 可用积分与明细入口 -->
      <header class="mall-page-head">
        <div class="head-left">
          <h1 class="page-title">积分商城</h1>
          <p class="page-sub">使用会员积分兑换精选好物与平台专享券</p>
        </div>
        <div class="head-right">
          <div v-if="userPoint !== null" class="point-balance">
            <span class="balance-label">可用积分</span>
            <strong class="balance-val">{{ formatCount(userPoint) }}</strong>
          </div>
          <router-link to="/home/Point" class="head-link">积分明细 ›</router-link>
        </div>
      </header>

      <section class="mall-container">
        <!-- 主 Tab 切换：积分商品 / 积分兑券 -->
        <div class="mall-header">
          <div class="mall-tabs" role="tablist" aria-label="积分商城板块">
            <button
              type="button"
              role="tab"
              class="mall-tab-btn"
              :class="{ active: mallTab === 'goods' }"
              :aria-selected="mallTab === 'goods'"
              @click="mallTab = 'goods'"
            >
              积分商品
            </button>
            <button
              type="button"
              role="tab"
              class="mall-tab-btn"
              :class="{ active: mallTab === 'coupons' }"
              :aria-selected="mallTab === 'coupons'"
              @click="mallTab = 'coupons'"
            >
              积分兑券
            </button>
          </div>
          <span v-if="mallTab === 'goods'" class="goods-count" aria-live="polite">
            共 <strong>{{ formatCount(total) }}</strong> 件可兑商品
          </span>
        </div>

        <!-- 积分兑券板块 -->
        <PointsCouponMall v-if="mallTab === 'coupons'" @exchanged="refreshUserPoint" />

        <!-- 积分商品板块 -->
        <div v-show="mallTab === 'goods'" class="pm-goods-section">
          <!-- 水平分类筛选条 -->
          <div v-if="cateList.length > 1" class="cate-bar" role="group" aria-label="积分商品分类">
            <button
              v-for="cate in cateList"
              :key="cate.id"
              type="button"
              class="cate-chip"
              :class="{ active: String(cateId) === String(cate.id) }"
              :aria-pressed="String(cateId) === String(cate.id)"
              @click="selectCate(cate.id)"
            >
              {{ cate.name }}
            </button>
          </div>

          <!-- 首次加载骨架屏 -->
          <div v-if="loading && goodsList.length === 0" class="pm-skeleton-grid" aria-busy="true">
            <div v-for="n in 8" :key="n" class="pm-skeleton-card">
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
          <div v-else-if="loadError" class="pm-state-box">
            <p class="state-text">积分商品加载失败，请稍后重试</p>
            <button type="button" class="state-btn" @click="getList">重新加载</button>
          </div>

          <!-- 空态 -->
          <div v-else-if="loaded && goodsList.length === 0" class="pm-state-box">
            <empty _Title="当前分类下暂无积分兑换商品" />
            <button
              v-if="params.pointsGoodsCategoryId"
              type="button"
              class="state-btn"
              @click="selectCate('')"
            >
              查看全部积分商品
            </button>
          </div>

          <!-- 积分商品网格（独立类名隔离全局样式） -->
          <div v-else class="pm-goods-grid" :class="{ 'is-refreshing': loading }">
            <button
              v-for="item in goodsList"
              :key="item.id"
              type="button"
              class="pm-goods-card"
              @click="goGoodsDetail(item.id)"
            >
              <div class="pm-card-img">
                <GoodsThumb :src="itemThumbnail(item)" :alt="itemGoodsName(item)" />
              </div>

              <div class="pm-card-points">
                <span class="points-num">{{ formatCount(item.points) }}</span>
                <span class="points-unit">积分</span>
                <span v-if="Number(item.originalPrice) > 0" class="origin-price">
                  {{ formatPrice(item.originalPrice) }}
                </span>
              </div>

              <div class="pm-card-title" :title="itemGoodsName(item)">
                {{ itemGoodsName(item) }}
              </div>

              <div class="pm-card-foot">
                <span class="card-store" :title="item.storeName">{{ item.storeName || "平台自营" }}</span>
                <span class="card-stock">剩余 {{ formatCount(item.activeStock) }} 件</span>
              </div>
            </button>
          </div>

          <div v-if="showPagination" class="pm-page-wrap">
            <el-pagination
              v-model:current-page="params.pageNumber"
              v-model:page-size="params.pageSize"
              :page-sizes="[12, 20, 40]"
              :total="total"
              layout="total, prev, pager, next, sizes"
              @current-change="changePageNum"
              @size-change="changePageSize"
            ></el-pagination>
          </div>
        </div>
      </section>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import { pointGoods, pointGoodsCategory } from "@/api/promotion.js";
import { getMemberMsg } from "@/api/login";
import storage from "@/plugins/storage";
import PointsCouponMall from "./PointsCouponMall.vue";

defineOptions({ name: "PointMall" });

const route = useRoute();
const router = useRouter();

const mallTab = ref(route.query.tab === "coupons" ? "coupons" : "goods");
const goodsList = ref([]);
const cateList = ref([{ name: "全部分类", id: "" }]);
const total = ref(0);
const loading = ref(false);
const loaded = ref(false);
const loadError = ref(false);
const cateId = ref("");
const userPoint = ref(null);
let listReqSeq = 0;

const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  pointsGoodsCategoryId: "",
});

const showPagination = computed(
  () => total.value > params.pageSize || params.pageNumber > 1
);

/** 列表 API 返回 PointsGoods（thumbnail/goodsName 在顶层）；详情 API 才有 goodsSku */
function itemThumbnail(item) {
  return item?.goodsSku?.thumbnail || item?.thumbnail || "";
}

function itemGoodsName(item) {
  return item?.goodsSku?.goodsName || item?.goodsName || "";
}

/**
 * 格式化数字为千分位文本
 * @param {number|string|null|undefined} count 数值
 * @returns {string} 千分位字符串
 */
function formatCount(count) {
  const num = Number(count);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/**
 * 格式化参考原价为半角 ¥ 金额
 * @param {number|string|null|undefined} price 金额（元）
 * @returns {string} 格式化金额
 */
function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return "";
  return `¥${num.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * 读取当前登录会员的可用积分余额（未登录不请求）
 */
function refreshUserPoint() {
  if (!storage.getItem("accessToken") || !storage.getItem("userInfo")) {
    userPoint.value = null;
    return;
  }
  getMemberMsg()
    .then((res) => {
      if (res && res.success && res.result) {
        userPoint.value = Number(res.result.point) || 0;
      }
    })
    .catch(() => {
      // 积分展示为辅助信息，失败时静默
    });
}

/**
 * 分页拉取积分商品列表（带请求序号防乱序覆盖）
 */
function getList() {
  const seq = ++listReqSeq;
  loading.value = true;
  loadError.value = false;
  const query = {
    pageNumber: params.pageNumber,
    pageSize: params.pageSize,
  };
  if (params.pointsGoodsCategoryId) {
    query.pointsGoodsCategoryId = params.pointsGoodsCategoryId;
  }
  pointGoods(query)
    .then((res) => {
      if (seq !== listReqSeq) return;
      if (res && res.success && res.result) {
        goodsList.value = res.result.records || [];
        total.value = res.result.total || 0;
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      if (seq !== listReqSeq) return;
      loadError.value = true;
    })
    .finally(() => {
      if (seq !== listReqSeq) return;
      loading.value = false;
      loaded.value = true;
    });
}

/**
 * 加载全部积分商品分类
 */
function getCate() {
  pointGoodsCategory({ pageNumber: 1, pageSize: 50 })
    .then((res) => {
      if (res && res.success && Array.isArray(res.result?.records)) {
        cateList.value = [{ name: "全部分类", id: "" }, ...res.result.records];
      }
    })
    .catch(() => {
      // 分类加载失败不影响全部商品浏览
    });
}

/**
 * 切换积分商品分类并同步 URL 查询参数
 * @param {string|number} val 分类 ID
 */
function selectCate(val) {
  const nextCateId = val ? String(val) : "";
  if (cateId.value === nextCateId && loaded.value) return;
  cateId.value = nextCateId;
  params.pageNumber = 1;
  params.pointsGoodsCategoryId = nextCateId;
  getList();
  router.replace({ query: nextCateId ? { categoryId: nextCateId } : {} });
}

/**
 * 跳转积分商品详情页
 * @param {string} id 积分商品活动 ID
 */
function goGoodsDetail(id) {
  router.push({ path: "/pointGoodsDetail", query: { id } });
}

/**
 * 切换页码并回到顶部
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  getList();
  window.scrollTo(0, 0);
}

/**
 * 切换每页条数并回到第 1 页
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
  window.scrollTo(0, 0);
}

onMounted(() => {
  const initialCate = route.query.categoryId ? String(route.query.categoryId) : "";
  params.pointsGoodsCategoryId = initialCate;
  cateId.value = initialCate;
  getList();
  getCate();
  refreshUserPoint();
});
</script>

<style lang="scss" scoped>
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);

.point-mall {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.mall-main {
  flex: 1;
  width: 1200px;
  margin: 24px auto 48px;
}

/* ---------------页头------------------- */
.mall-page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.page-title {
  margin: 0;
  color: #171a26;
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.head-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.point-balance {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid #eef0f3;
  border-radius: 6px;
  background: #fff;
  font-variant-numeric: tabular-nums;

  .balance-label {
    color: #6b7280;
    font-size: 12px;
  }

  .balance-val {
    color: $theme_color;
    font-size: 18px;
    font-weight: 700;
  }
}

.head-link {
  color: #4b5563;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  border-radius: 4px;
  transition: color 0.15s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

/* ---------------主容器------------------- */
.mall-container {
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  padding: 0 24px 24px;
  box-sizing: border-box;
}

.mall-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 54px;
  border-bottom: 1px solid #eef0f3;
}

.mall-tabs {
  display: flex;
  align-items: stretch;
  gap: 28px;
  height: 100%;
}

.mall-tab-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 2px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  color: #4b5563;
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

  &.active {
    color: $theme_color;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: $theme_color;
      border-radius: 2px 2px 0 0;
    }
  }
}

.goods-count {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;

  strong {
    color: #171a26;
    font-weight: 600;
  }
}

/* ---------------分类筛选条------------------- */
.cate-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 16px 0 4px;
}

.cate-chip {
  height: 30px;
  padding: 0 14px;
  border: 1px solid #eef0f3;
  border-radius: 6px;
  background: #f7f8fa;
  color: #4b5563;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: color-mix(in srgb, #{$theme_color} 40%, #eef0f3);
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  &.active {
    background: $theme_tint;
    border-color: color-mix(in srgb, #{$theme_color} 45%, #fff);
    color: $theme_color;
    font-weight: 600;
  }
}

/* ---------------骨架屏与状态------------------- */
.pm-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.pm-skeleton-card {
  .sk-img {
    width: 100%;
    height: 240px;
    border-radius: 6px;
  }

  .sk-price {
    width: 50%;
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

.pm-state-box {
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

/* ---------------积分商品网格------------------- */
.pm-goods-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
  transition: opacity 0.15s ease;

  &.is-refreshing {
    opacity: 0.65;
    pointer-events: none;
  }
}

.pm-goods-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  padding: 12px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  font-family: inherit;
  text-align: left;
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

.pm-card-img {
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  background: #f7f8fa;

  :deep(img) {
    transition: transform 0.25s ease;
  }
}

.pm-goods-card:hover .pm-card-img :deep(img) {
  transform: scale(1.03);
}

.pm-card-points {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-top: 12px;
  font-variant-numeric: tabular-nums;
}

.points-num {
  color: $theme_color;
  font-size: 20px;
  font-weight: 700;
  line-height: 24px;
}

.points-unit {
  color: $theme_color;
  font-size: 12px;
  font-weight: 600;
}

.origin-price {
  margin-left: 6px;
  color: #8c929f;
  font-size: 12px;
  text-decoration: line-through;
}

.pm-card-title {
  height: 40px;
  margin: 8px 0 10px;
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

.pm-goods-card:hover .pm-card-title {
  color: $theme_color;
}

.pm-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px solid #f3f4f6;
  font-size: 12px;
  color: #6b7280;
  font-variant-numeric: tabular-nums;
}

.card-store {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-stock {
  flex-shrink: 0;
}

.pm-page-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (prefers-reduced-motion: reduce) {
  .head-link,
  .mall-tab-btn,
  .cate-chip,
  .pm-goods-grid,
  .pm-goods-card,
  .pm-card-img :deep(img),
  .pm-card-title,
  .pm-state-box .state-btn {
    transition: none;
  }

  .pm-goods-card:hover .pm-card-img :deep(img) {
    transform: none;
  }
}
</style>
