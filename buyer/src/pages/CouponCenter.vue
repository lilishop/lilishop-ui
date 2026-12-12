<template>
  <div class="coupon-center">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>

    <main class="content">
      <!-- 页头与快捷入口 -->
      <header class="page-head">
        <div class="head-left">
          <h1 class="coupon-page-title">领券中心</h1>
          <p class="coupon-page-sub">精选平台通用券与店铺专享券，领券下单更划算</p>
        </div>
        <router-link to="/home/Coupons" class="my-coupons-link">我的优惠券 ›</router-link>
      </header>

      <!-- 筛选栏 -->
      <div class="filter-bar">
        <div class="filter-tabs" role="tablist" aria-label="优惠券分类筛选">
          <button
            v-for="tab in filterTabs"
            :key="tab.value"
            type="button"
            role="tab"
            class="filter-tab"
            :class="{ active: activeFilter === tab.value }"
            :aria-selected="activeFilter === tab.value"
            @click="activeFilter = tab.value"
          >
            <span>{{ tab.label }}</span>
            <span class="tab-count">{{ filterCounts[tab.value] }}</span>
          </button>
        </div>
        <span class="total-hint" aria-live="polite">
          当前展示 <strong>{{ filteredList.length }}</strong> 张优惠券
        </span>
      </div>

      <!-- 首次加载骨架屏 -->
      <div v-if="loading && list.length === 0" class="coupon-skeleton-grid" aria-busy="true">
        <div v-for="n in 6" :key="n" class="coupon-skeleton-card">
          <el-skeleton :rows="2" animated />
        </div>
      </div>

      <!-- 加载失败提示 -->
      <div v-else-if="loadError" class="state-card">
        <p class="state-text">优惠券列表加载失败，请稍后重试</p>
        <button type="button" class="state-btn" @click="getList">重新加载</button>
      </div>

      <!-- 空态 -->
      <div v-else-if="loaded && filteredList.length === 0" class="state-card">
        <empty :_Title="emptyTitle" />
        <button
          v-if="activeFilter !== 'ALL' && list.length > 0"
          type="button"
          class="state-btn"
          @click="activeFilter = 'ALL'"
        >
          查看全部优惠券
        </button>
      </div>

      <!-- 优惠券网格 -->
      <ul v-else class="coupon-grid" :class="{ 'is-refreshing': loading }">
        <li v-for="item in filteredList" :key="item.id" class="coupon-card">
          <div class="card-main">
            <div class="amount-row">
              <div class="amount-value">
                <template v-if="item.couponType === 'PRICE'">
                  <span class="amount-symbol">¥</span>
                  <span class="amount-num">{{ formatCouponPrice(item.price) }}</span>
                </template>
                <template v-else>
                  <span class="amount-num">{{ formatDiscount(item.couponDiscount || item.discount) }}</span>
                  <span class="amount-unit">折</span>
                </template>
              </div>
              <span class="amount-threshold">{{ thresholdText(item) }}</span>
            </div>

            <div class="card-title" :title="item.couponName">{{ item.couponName }}</div>

            <div class="card-meta">
              <span class="meta-scope">{{ scopeLabel(item) }}</span>
              <template v-if="Number(item.couponLimitNum) > 0">
                <span class="meta-dot" aria-hidden="true">·</span>
                <span>限领 {{ item.couponLimitNum }} 张</span>
              </template>
            </div>

            <div class="card-foot">
              <span class="card-time">{{ formatExpire(item) }}</span>
              <span v-if="remainText(item)" class="card-remain">{{ remainText(item) }}</span>
            </div>
          </div>

          <!-- 右侧操作条：未领完可领，领取后就地切为“去使用”不打断连领 -->
          <button
            v-if="claimedMap[item.id]"
            type="button"
            class="card-action is-claimed"
            @click="useCoupon(item)"
          >
            去使用
          </button>
          <button
            v-else
            type="button"
            class="card-action"
            :class="{ 'is-finished': isFinished(item) }"
            :disabled="isFinished(item) || !!receivingMap[item.id]"
            @click="receive(item)"
          >
            {{
              isFinished(item)
                ? "已领完"
                : receivingMap[item.id]
                  ? "领取中"
                  : "立即领取"
            }}
          </button>
        </li>
      </ul>

      <div v-if="showPagination" class="pagination-wrap">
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
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import storage from "@/plugins/storage";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import { couponList, receiveCoupon } from "@/api/member.js";

defineOptions({ name: "CouponCenter" });

const route = useRoute();
const router = useRouter();

const filterTabs = [
  { label: "全部", value: "ALL" },
  { label: "平台通用券", value: "PLATFORM" },
  { label: "店铺专享券", value: "STORE" },
];

const activeFilter = ref("ALL");
const list = ref([]);
const total = ref(0);
const loading = ref(false);
const loaded = ref(false);
const loadError = ref(false);
const receivingMap = reactive({});
const claimedMap = reactive({});
let requestSeq = 0;

const params = reactive({
  getType: "FREE",
  pageNumber: 1,
  pageSize: 20,
});

/** 判断是否为平台券 */
function isPlatformCoupon(item) {
  return !item?.storeName || item.storeName === "platform" || String(item.storeId) === "0";
}

const filterCounts = computed(() => {
  let platform = 0;
  let store = 0;
  list.value.forEach((item) => {
    if (isPlatformCoupon(item)) platform += 1;
    else store += 1;
  });
  return {
    ALL: list.value.length,
    PLATFORM: platform,
    STORE: store,
  };
});

const filteredList = computed(() => {
  if (activeFilter.value === "PLATFORM") {
    return list.value.filter(isPlatformCoupon);
  }
  if (activeFilter.value === "STORE") {
    return list.value.filter((item) => !isPlatformCoupon(item));
  }
  return list.value;
});

const emptyTitle = computed(() => {
  if (activeFilter.value === "PLATFORM") return "当前暂无可领取的平台通用券";
  if (activeFilter.value === "STORE") return "当前暂无可领取的店铺专享券";
  return "当前暂无可领取的优惠券";
});

const showPagination = computed(
  () => total.value > params.pageSize || params.pageNumber > 1
);

/**
 * 格式化优惠券面额：整元不拖 .00，非整数保留 2 位小数
 * @param {number|string} val 面额（元）
 * @returns {string} 格式化面额
 */
function formatCouponPrice(val) {
  const num = Number(val);
  if (Number.isNaN(num)) return "0";
  if (Number.isInteger(num)) {
    return num.toLocaleString("zh-CN");
  }
  return num.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * 格式化折扣数字，去掉多余尾零（如 9.50 -> 9.5，9.00 -> 9）
 * @param {number|string} val 折扣值
 * @returns {string} 规范化折扣
 */
function formatDiscount(val) {
  const num = Number(val);
  if (Number.isNaN(num)) return "0";
  return String(Number(num.toFixed(1)));
}

/**
 * 格式化消费门槛说明
 * @param {Object} item 优惠券项
 * @returns {string} 门槛文案
 */
function thresholdText(item) {
  const threshold = Number(item?.consumeThreshold);
  if (!threshold || Number.isNaN(threshold)) return "无使用门槛";
  const text = Number.isInteger(threshold) ? String(threshold) : threshold.toFixed(2);
  return `满 ${text} 元可用`;
}

/**
 * 生成优惠券适用范围与来源说明
 * @param {Object} item 优惠券项
 * @returns {string} 适用范围文案
 */
function scopeLabel(item) {
  const prefix = isPlatformCoupon(item) ? "全平台" : item.storeName;
  if (item.scopeType === "PORTION_GOODS") return `${prefix} · 指定商品`;
  if (item.scopeType === "PORTION_GOODS_CATEGORY") return `${prefix} · 指定分类`;
  return isPlatformCoupon(item) ? "全平台通用" : `${prefix}专享`;
}

/**
 * 精简有效期展示（只保留日期部分）
 * @param {Object} item 优惠券项
 * @returns {string} 有效期文案
 */
function formatExpire(item) {
  if (item?.rangeDayType === "DYNAMICTIME" && item?.effectiveDays) {
    return `领取后 ${item.effectiveDays} 天内有效`;
  }
  const end = String(item?.endTime || "");
  const datePart = end.split(" ")[0];
  return datePart ? `有效期至 ${datePart}` : "有效期内可用";
}

/**
 * 计算剩余提示（仅限量券展示剩余张数）
 * @param {Object} item 优惠券项
 * @returns {string} 剩余提示
 */
function remainText(item) {
  const publish = Number(item?.publishNum) || 0;
  if (publish <= 0) return "";
  const received = Number(item?.receivedNum) || 0;
  const remain = Math.max(0, publish - received);
  return remain > 0 ? `剩余 ${remain} 张` : "已抢光";
}

/**
 * 判断优惠券是否已领完
 * @param {Object} item 优惠券项
 * @returns {boolean} 是否已领完
 */
function isFinished(item) {
  const publish = Number(item?.publishNum) || 0;
  return publish > 0 && (Number(item?.receivedNum) || 0) >= publish;
}

/**
 * 校验当前登录状态（同时检查 token 与合法 userInfo）
 * @returns {boolean} 是否已登录
 */
function hasValidLogin() {
  if (!storage.getItem("accessToken")) return false;
  const raw = storage.getItem("userInfo");
  if (!raw) return false;
  try {
    const parsed = JSON.parse(raw);
    return Boolean(parsed && (parsed.username || parsed.id));
  } catch {
    return false;
  }
}

/**
 * 分页加载免费领取优惠券列表（带请求序号防乱序覆盖）
 */
function getList() {
  const seq = ++requestSeq;
  loading.value = true;
  loadError.value = false;
  couponList(params)
    .then((res) => {
      if (seq !== requestSeq) return;
      if (res && res.success && res.result) {
        list.value = res.result.records || [];
        total.value = res.result.total || 0;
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
      loaded.value = true;
    });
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

/**
 * 领取优惠券：按券加锁防重复提交，成功后就地切换为“去使用”不打断连领
 * @param {Object} item 优惠券对象
 */
function receive(item) {
  if (!item?.id || isFinished(item) || receivingMap[item.id]) return;
  if (!hasValidLogin()) {
    Modal.confirm({
      title: "温馨提示",
      content: "请登录后领取优惠券",
      okText: "立即登录",
      cancelText: "取消",
      onOk: () => {
        router.push({
          path: "/login",
          query: {
            rePath: route.path,
            query: JSON.stringify(route.query || {}),
          },
        });
      },
    });
    return;
  }

  receivingMap[item.id] = true;
  receiveCoupon(item.id)
    .then((res) => {
      if (res && res.success) {
        claimedMap[item.id] = true;
        item.receivedNum = (Number(item.receivedNum) || 0) + 1;
        Message.success("领取成功，已放入我的优惠券");
      } else if (res?.message) {
        Message.warning(res.message);
      }
    })
    .catch((err) => {
      const msg = err?.message || err?.data?.message || "";
      if (msg.includes("已领取") || msg.includes("上限")) {
        claimedMap[item.id] = true;
      }
    })
    .finally(() => {
      receivingMap[item.id] = false;
    });
}

/**
 * 跳转到该优惠券适用商品列表
 * @param {Object} item 优惠券对象
 */
function useCoupon(item) {
  router.push({
    path: "/goodsList",
    query: { promotionsId: item.id, promotionType: "COUPON" },
  });
}

onMounted(() => {
  getList();
});
</script>

<style lang="scss" scoped>
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.coupon-center {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.content {
  flex: 1;
  width: 1200px;
  margin: 24px auto 48px;
}

/* ---------------页头------------------- */
.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.coupon-page-title {
  margin: 0;
  color: #171a26;
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
}

.coupon-page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.my-coupons-link {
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

/* ---------------筛选栏------------------- */
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding: 0 20px;
  margin-bottom: 16px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
}

.filter-tabs {
  display: flex;
  align-items: stretch;
  gap: 24px;
  height: 100%;
}

.filter-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 100%;
  padding: 0 2px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  color: #4b5563;
  cursor: pointer;
  transition: color 0.15s ease;

  .tab-count {
    font-size: 12px;
    color: #8c929f;
    font-variant-numeric: tabular-nums;
  }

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

    .tab-count {
      color: $theme_color;
    }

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

.total-hint {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;

  strong {
    color: #171a26;
    font-weight: 600;
  }
}

/* ---------------骨架屏与状态------------------- */
.coupon-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.coupon-skeleton-card {
  padding: 20px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
}

.state-card {
  padding: 56px 24px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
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

/* ---------------优惠券网格------------------- */
.coupon-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  transition: opacity 0.15s ease;

  &.is-refreshing {
    opacity: 0.65;
    pointer-events: none;
  }
}

.coupon-card {
  display: flex;
  align-items: stretch;
  min-height: 136px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: color-mix(in srgb, #{$theme_color} 35%, #eef0f3);
  }
}

.card-main {
  flex: 1;
  min-width: 0;
  padding: 16px 18px 14px;
  display: flex;
  flex-direction: column;
}

.amount-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-variant-numeric: tabular-nums;
}

.amount-value {
  display: inline-flex;
  align-items: baseline;
  color: $theme_color;
  line-height: 1;
}

.amount-symbol {
  font-size: 15px;
  font-weight: 600;
  margin-right: 1px;
}

.amount-num {
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.amount-unit {
  font-size: 14px;
  font-weight: 600;
  margin-left: 2px;
}

.amount-threshold {
  color: #4b5563;
  font-size: 13px;
  font-weight: 500;
}

.card-title {
  margin-top: 10px;
  color: #171a26;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.meta-scope {
  color: #4b5563;
}

.meta-dot {
  color: #d1d5db;
}

.card-foot {
  margin-top: auto;
  padding-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 18px;
  color: #8c929f;
  font-variant-numeric: tabular-nums;
}

.card-remain {
  flex-shrink: 0;
  color: #6b7280;
}

.card-action {
  flex-shrink: 0;
  width: 50px;
  border: none;
  border-left: 1px dashed color-mix(in srgb, #{$theme_color} 22%, #eef0f3);
  background: $theme_color;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  writing-mode: vertical-rl;
  letter-spacing: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover:not(:disabled) {
    background: $theme_hover;
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: -3px;
  }

  &.is-claimed {
    background: $theme_tint;
    color: $theme_color;

    &:hover {
      background: color-mix(in srgb, #{$theme_color} 14%, #fff);
    }
  }

  &.is-finished,
  &:disabled:not(.is-claimed) {
    background: #f0f2f5;
    border-left-color: #e5e7eb;
    color: #8c929f;
    cursor: not-allowed;
  }
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (prefers-reduced-motion: reduce) {
  .my-coupons-link,
  .filter-tab,
  .coupon-grid,
  .coupon-card,
  .card-action,
  .state-card .state-btn {
    transition: none;
  }
}
</style>
