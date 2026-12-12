<template>
  <div class="coupons-page">
    <UserCenterLayout
      :tabs="statusNameList"
      :active-tab="activeStatusIndex"
      @tab-change="change"
    >
      <div class="coupons-toolbar">
        <span v-if="loaded && !loadError" class="coupons-count">
          共 <strong>{{ total }}</strong> 张优惠券
        </span>
        <span v-else class="coupons-count"></span>
        <router-link to="/coupon" class="go-center-link">去领券中心 ›</router-link>
      </div>

      <!-- 首次加载骨架屏 -->
      <div v-if="loading && !loaded" class="coupon-skeleton-grid" aria-busy="true">
        <div v-for="n in 4" :key="n" class="coupon-skeleton-card">
          <el-skeleton :rows="2" animated />
        </div>
      </div>

      <!-- 加载失败重试 -->
      <div v-else-if="loadError" class="state-box">
        <p class="state-text">优惠券列表加载失败，请稍后重试</p>
        <el-button type="primary" size="small" @click="getList">重新加载</el-button>
      </div>

      <!-- 空态 -->
      <div v-else-if="list.length === 0" class="state-box">
        <empty :_Title="emptyTitle" />
        <router-link v-if="params.memberCouponStatus === 'NEW'" to="/coupon" class="empty-cta">
          去领券中心逛逛
        </router-link>
      </div>

      <!-- 优惠券列表 -->
      <ul v-else class="coupon-grid">
        <li
          v-for="(item, index) in list"
          :key="item.id || index"
          class="coupon-card"
          :class="{ 'is-disabled': params.memberCouponStatus !== 'NEW' }"
        >
          <div class="coupon-face">
            <div class="face-value">
              <template v-if="item.couponType === 'PRICE'">
                <span class="face-yen">¥</span>
                <span class="face-num">{{ formatFaceAmount(item.price) }}</span>
              </template>
              <template v-else>
                <span class="face-num">{{ item.discount }}</span>
                <span class="face-unit">折</span>
              </template>
            </div>
            <div class="face-threshold">
              {{ item.consumeThreshold > 0 ? `满 ${formatFaceAmount(item.consumeThreshold)} 元可用` : "无门槛使用" }}
            </div>
          </div>

          <div class="coupon-body">
            <div class="coupon-title">{{ item.couponName || useScope(item.scopeType, item.storeName) }}</div>
            <div class="coupon-scope">{{ useScope(item.scopeType, item.storeName) }}</div>
            <div class="coupon-expire">有效期：{{ formatValidity(item) }}</div>
          </div>

          <div class="coupon-action">
            <button
              v-if="params.memberCouponStatus === 'NEW'"
              type="button"
              class="use-btn"
              @click="go(item)"
            >
              去使用
            </button>
            <span v-else class="status-text">
              {{ params.memberCouponStatus === "USED" ? "已使用" : "已过期" }}
            </span>
          </div>
        </li>
      </ul>

      <div v-if="total > params.pageSize" class="pagination-wrap">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePageNum"
          @size-change="changePageSize"
        />
      </div>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { memberCouponList } from "@/api/member.js";

defineOptions({ name: "Coupons" });

const router = useRouter();

const statusNameList = ["未使用", "已使用", "已过期"];
const statusList = ["NEW", "USED", "EXPIRE"];

const loading = ref(false);
const loaded = ref(false);
const loadError = ref(false);
const total = ref(0);
const list = ref([]);
let reqSeq = 0;

const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  memberCouponStatus: "NEW",
});

const activeStatusIndex = computed(() => {
  const index = statusList.indexOf(params.memberCouponStatus);
  return index > -1 ? index : 0;
});

const emptyTitle = computed(() => {
  if (params.memberCouponStatus === "USED") return "暂无已使用的优惠券";
  if (params.memberCouponStatus === "EXPIRE") return "暂无已过期的优惠券";
  return "暂无可用优惠券";
});

/**
 * 拉取会员优惠券列表（带请求序号防快速切页串数据）
 */
function getList() {
  const seq = ++reqSeq;
  loading.value = true;
  loadError.value = false;
  memberCouponList(params)
    .then((res) => {
      if (seq !== reqSeq) return;
      if (res && res.success) {
        list.value = res.result?.records || [];
        total.value = Number(res.result?.total) || 0;
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      if (seq !== reqSeq) return;
      loadError.value = true;
    })
    .finally(() => {
      if (seq !== reqSeq) return;
      loading.value = false;
      loaded.value = true;
    });
}

/**
 * 切换优惠券状态页签
 * @param {number} index 页签下标
 */
function change(index) {
  const nextStatus = statusList[index] || "NEW";
  if (nextStatus === params.memberCouponStatus && loaded.value && !loadError.value) {
    return;
  }
  params.memberCouponStatus = nextStatus;
  params.pageNumber = 1;
  getList();
}

/**
 * 跳转优惠券可用商品列表
 * @param {object} item 优惠券对象
 */
function go(item) {
  if (params.memberCouponStatus !== "NEW") return;
  router.push({
    path: "/goodsList",
    query: { promotionsId: item.couponId, promotionType: "COUPON" },
  });
}

/** 分页页码切换 */
function changePageNum(val) {
  params.pageNumber = val;
  getList();
}

/** 分页条数切换 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

/**
 * 格式化优惠券金额/门槛，整数省略 .00，小数保留两位以内
 * @param {number|string} val 金额数值
 * @returns {string} 格式化文本
 */
function formatFaceAmount(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return "0";
  if (Number.isInteger(num)) return num.toLocaleString("zh-CN");
  return num.toLocaleString("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

/**
 * 生成优惠券适用范围描述
 * @param {string} type 范围类型
 * @param {string} storeName 店铺名称
 * @returns {string} 范围说明
 */
function useScope(type, storeName) {
  const shop = storeName && storeName !== "platform" ? storeName : "平台";
  let goods = "全部商品";
  if (type === "PORTION_GOODS") {
    goods = "部分商品";
  } else if (type === "PORTION_GOODS_CATEGORY") {
    goods = "部分分类商品";
  }
  return `${shop}${goods}可用`;
}

/**
 * 格式化优惠券有效期区间
 * @param {object} item 优惠券项
 * @returns {string} 有效期文本
 */
function formatValidity(item) {
  const start = formatCouponTime(item && item.startTime);
  const end = formatCouponTime(item && item.endTime);
  if (start && end) return `${start} 至 ${end}`;
  if (end) return `至 ${end}`;
  if (start) return `${start} 起`;
  return "长期有效";
}

/**
 * 格式化时间戳或日期字符串为 YYYY-MM-DD HH:mm
 * @param {string|number} value 原始时间值
 * @returns {string} 格式化时间
 */
function formatCouponTime(value) {
  if (!value) return "";
  const text = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) {
    return text.slice(0, 16);
  }
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return text;
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

onMounted(() => {
  getList();
});
</script>

<style scoped lang="scss">
.coupons-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.coupons-count {
  font-size: 13px;
  color: #6b7280;
  font-variant-numeric: tabular-nums;

  strong {
    color: #14171f;
    font-weight: 600;
  }
}

.go-center-link {
  font-size: 13px;
  font-weight: 500;
  color: $theme_color;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.coupon-skeleton-grid,
.coupon-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.coupon-skeleton-card {
  padding: 18px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;
}

.coupon-card {
  display: flex;
  align-items: stretch;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  transition: border-color 0.16s ease;

  &:not(.is-disabled):hover {
    border-color: color-mix(in srgb, #{$theme_color} 45%, #eceef2);
  }

  &.is-disabled {
    background: #fafafa;

    .coupon-face {
      background: #f3f4f6;
      border-right-color: #e5e7eb;
    }

    .face-value,
    .face-threshold,
    .coupon-title {
      color: #8c929f;
    }
  }
}

.coupon-face {
  width: 132px;
  flex-shrink: 0;
  padding: 16px 12px;
  background: color-mix(in srgb, #{$theme_color} 5%, #fff);
  border-right: 1px dashed #eceef2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.face-value {
  display: flex;
  align-items: baseline;
  color: $theme_color;
  font-weight: 700;
  line-height: 1.1;
}

.face-yen,
.face-unit {
  font-size: 13px;
  font-weight: 600;
}

.face-num {
  font-size: 26px;
}

.face-threshold {
  margin-top: 6px;
  color: #5a606c;
  font-size: 12px;
  line-height: 18px;
}

.coupon-body {
  flex: 1;
  min-width: 0;
  padding: 14px 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.coupon-title {
  color: #14171f;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  word-break: break-word;
}

.coupon-scope {
  color: #5a606c;
  font-size: 12px;
  line-height: 18px;
  word-break: break-word;
}

.coupon-expire {
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.coupon-action {
  flex-shrink: 0;
  padding: 14px 16px 14px 8px;
  display: flex;
  align-items: center;
}

.use-btn {
  padding: 6px 14px;
  border: 1px solid $theme_color;
  border-radius: 6px;
  background: $theme_color;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.16s ease;

  &:hover {
    opacity: 0.9;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.status-text {
  color: #9ca3af;
  font-size: 12px;
  white-space: nowrap;
}

.state-box {
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.state-text {
  margin: 0;
  color: #5a606c;
  font-size: 14px;
}

.empty-cta {
  padding: 7px 18px;
  border-radius: 6px;
  background: $theme_color;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    opacity: 0.9;
  }
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (max-width: 960px) {
  .coupon-skeleton-grid,
  .coupon-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .coupon-card,
  .use-btn {
    transition: none;
  }
}
</style>
