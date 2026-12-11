<template>
  <div class="member-home">
    <header class="home-head">
      <div class="home-head-copy">
        <h1 class="home-hello">你好，{{ displayName }}</h1>
        <p class="home-sub">管理你的订单进度、账户资产与收藏商品</p>
      </div>
    </header>

    <section class="overview-group" aria-label="订单与资产概览">
      <div class="status-grid">
        <button
          v-for="item in orderStats"
          :key="item.key"
          type="button"
          class="stat-tile"
          @click="item.action()"
        >
          <span class="stat-count" :class="{ 'is-active': item.count > 0 }">
            {{ formatCount(item.count) }}
          </span>
          <span class="stat-label">{{ item.label }}</span>
        </button>
      </div>

      <div class="asset-grid">
        <button type="button" class="asset-tile" @click="go('Coupons')">
          <div class="asset-top">
            <span class="asset-label">优惠券</span>
            <span class="asset-arrow" aria-hidden="true">›</span>
          </div>
          <div class="asset-value">
            {{ formatCount(couponCount) }}<span class="asset-unit">张可用</span>
          </div>
        </button>
        <button type="button" class="asset-tile" @click="go('MoneyManagement')">
          <div class="asset-top">
            <span class="asset-label">账户余额</span>
            <span class="asset-arrow" aria-hidden="true">›</span>
          </div>
          <div class="asset-value">¥{{ $filters.unitPrice(balance) }}</div>
        </button>
        <button type="button" class="asset-tile" @click="go('Point')">
          <div class="asset-top">
            <span class="asset-label">我的积分</span>
            <span class="asset-arrow" aria-hidden="true">›</span>
          </div>
          <div class="asset-value">
            {{ formatCount(point) }}<span class="asset-unit">积分</span>
          </div>
        </button>
        <button type="button" class="asset-tile" @click="go('MemberGrade')">
          <div class="asset-top">
            <span class="asset-label">会员等级</span>
            <span class="asset-arrow" aria-hidden="true">›</span>
          </div>
          <div class="asset-value grade-value">{{ gradeName }}</div>
        </button>
      </div>
    </section>

    <section class="home-section">
      <div class="section-head">
        <h2 class="section-title">最近订单</h2>
        <button type="button" class="section-more" @click="go('MyOrder')">全部订单 ›</button>
      </div>
      <div v-if="recentOrders.length" class="order-list">
        <button
          v-for="order in recentOrders"
          :key="order.sn"
          type="button"
          class="order-row"
          @click="goOrderDetail(order.sn)"
        >
          <div class="order-thumb">
            <img
              :src="firstItem(order).image"
              :alt="firstItem(order).name || '订单商品'"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="order-info">
            <div class="order-name">
              <span class="order-title-text">{{ firstItem(order).name }}</span>
              <span v-if="orderTotalQuantity(order) > 1" class="order-more">
                共 {{ orderTotalQuantity(order) }} 件
              </span>
            </div>
            <div class="order-meta">{{ order.createTime }} · {{ order.storeName }}</div>
          </div>
          <div class="order-side">
            <div class="order-amount">¥{{ $filters.unitPrice(order.flowPrice) }}</div>
            <div class="order-status" :class="orderStatusTone(order.orderStatus)">
              {{ orderStatusText(order.orderStatus) }}
            </div>
          </div>
        </button>
      </div>
      <div v-else-if="ordersLoaded" class="section-empty">暂无订单记录</div>
    </section>

    <section class="home-section">
      <div class="section-head">
        <h2 class="section-title">我的足迹</h2>
        <button type="button" class="section-more" @click="go('MyTracks')">查看更多 ›</button>
      </div>
      <div v-if="displayTracks.length" class="goods-grid">
        <button
          v-for="item in displayTracks"
          :key="item.id"
          type="button"
          class="goods-card"
          @click="openGoods(item.id, item.goodsId)"
        >
          <div class="goods-thumb">
            <img :src="item.thumbnail" :alt="item.goodsName" loading="lazy" decoding="async" />
          </div>
          <div class="goods-name">{{ item.goodsName }}</div>
          <div class="goods-price">¥{{ $filters.unitPrice(item.price) }}</div>
        </button>
      </div>
      <div v-else-if="tracksLoaded" class="section-empty">暂无浏览足迹</div>
    </section>

    <section class="home-section">
      <div class="section-head">
        <h2 class="section-title">我的收藏</h2>
        <button type="button" class="section-more" @click="go('Favorites')">查看更多 ›</button>
      </div>
      <div v-if="displayFavorites.length" class="goods-grid">
        <button
          v-for="item in displayFavorites"
          :key="item.skuId"
          type="button"
          class="goods-card"
          @click="openGoods(item.skuId, item.goodsId)"
        >
          <div class="goods-thumb">
            <img :src="item.image" :alt="item.goodsName" loading="lazy" decoding="async" />
          </div>
          <div class="goods-name">{{ item.goodsName }}</div>
          <div class="goods-price">¥{{ $filters.unitPrice(item.price) }}</div>
        </button>
      </div>
      <div v-else-if="favoritesLoaded" class="section-empty">暂无收藏商品</div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import storage from "@/plugins/storage";
import { getOrderList } from "@/api/order";
import {
  afterSaleList,
  collectList,
  getMembersWallet,
  memberCouponList,
  memberGradeCurrent,
  memberPoint,
  tracksList,
} from "@/api/member";
import { refreshUnreadMessage } from "@/utils/unreadMessage";
import { orderStatusList } from "./enumeration.js";

defineOptions({ name: "UserCenterHome" });

const router = useRouter();

/**
 * 提取分页接口中的总条数
 * @param {object|null} res 接口响应对象
 * @returns {number} 合法非负整数
 */
function totalOf(res) {
  return res && res.success ? Number(res.result && res.result.total) || 0 : 0;
}

/**
 * 提取分页接口中的记录列表，过滤空项
 * @param {object|null} res 接口响应对象
 * @returns {Array} 记录数组
 */
function recordsOf(res) {
  return res && res.success && res.result && Array.isArray(res.result.records)
    ? res.result.records.filter((item) => item != null)
    : [];
}

const displayName = ref("会员");
const waitPay = ref(0);
const waitShip = ref(0);
const waitReceive = ref(0);
const afterSale = ref(0);
const couponCount = ref(0);
const balance = ref(0);
const point = ref(0);
const gradeName = ref("-");
const recentOrders = ref([]);
const tracks = ref([]);
const favorites = ref([]);
const ordersLoaded = ref(false);
const tracksLoaded = ref(false);
const favoritesLoaded = ref(false);

const orderStats = computed(() => [
  { key: "pay", label: "待付款", count: waitPay.value, action: () => goOrder("WAIT_PAY") },
  { key: "ship", label: "待发货", count: waitShip.value, action: () => goOrder("WAIT_SHIP") },
  { key: "receive", label: "待收货", count: waitReceive.value, action: () => goOrder("WAIT_USE") },
  { key: "after", label: "退换/售后", count: afterSale.value, action: () => go("AfterSale") },
]);

/** 足迹与收藏在个人中心首页按 5 列单行展示，完整列表通过“查看更多”进入 */
const displayTracks = computed(() => tracks.value.slice(0, 5));
const displayFavorites = computed(() => favorites.value.slice(0, 5));

/**
 * 读取本地缓存的当前登录会员昵称
 */
function readUser() {
  try {
    const raw = storage.getItem("userInfo");
    const user = raw ? JSON.parse(raw) : {};
    displayName.value = user.nickName || user.username || "会员";
  } catch {
    displayName.value = "会员";
  }
}

/**
 * 获取订单展示用首件商品
 * @param {object} order 订单对象
 * @returns {object} 首条商品记录
 */
function firstItem(order) {
  return (order.orderItems && order.orderItems[0]) || {};
}

/**
 * 按子订单商品数量汇总整单真实件数，避免按 SKU 行数统计偏少
 * @param {object} order 订单对象
 * @returns {number} 订单总件数
 */
function orderTotalQuantity(order) {
  if (!order || !Array.isArray(order.orderItems)) return 0;
  return order.orderItems.reduce((sum, item) => sum + (Number(item?.num) || 0), 0);
}

/**
 * 格式化整数展示（千分位）
 * @param {number|string} value 数值
 * @returns {string} 格式化后的字符串
 */
function formatCount(value) {
  const num = Number(value) || 0;
  return num.toLocaleString("zh-CN");
}

/**
 * 将订单状态码转为中文文案
 * @param {string} status 订单状态码
 * @returns {string} 状态文案
 */
function orderStatusText(status) {
  const hit = orderStatusList.find((e) => e.status === status);
  return hit ? hit.name : status;
}

/**
 * 返回订单状态对应的语义色调类名
 * @param {string} status 订单状态码
 * @returns {string} 语义类名
 */
function orderStatusTone(status) {
  if (status === "COMPLETED") return "is-success";
  if (status === "CANCELLED") return "is-muted";
  if (status === "UNPAID") return "is-danger";
  return "is-progress";
}

/**
 * 并行拉取个人中心首页所需的订单计数、账户资产、最近订单、足迹与收藏
 */
function loadSummary() {
  const page = { pageNumber: 1, pageSize: 1 };
  Promise.all([
    getOrderList({ ...page, tag: "WAIT_PAY" }).catch(() => null),
    getOrderList({ ...page, tag: "WAIT_SHIP" }).catch(() => null),
    getOrderList({ ...page, tag: "WAIT_USE" }).catch(() => null),
    afterSaleList({ ...page, sort: "createTime", order: "desc" }).catch(() => null),
    memberCouponList({ ...page, memberCouponStatus: "NEW" }).catch(() => null),
    getMembersWallet().catch(() => null),
    refreshUnreadMessage(),
    getOrderList({ pageNumber: 1, pageSize: 3 }).catch(() => null),
    tracksList({ pageNumber: 1, pageSize: 5, order: "desc", sort: "updateTime" }).catch(() => null),
    collectList({ pageNumber: 1, pageSize: 5, type: "GOODS" }).catch(() => null),
    memberPoint().catch(() => null),
    memberGradeCurrent({ pageNumber: 1, pageSize: 10 }).catch(() => null),
  ]).then(
    ([
      pay,
      ship,
      receive,
      afterSaleRes,
      coupon,
      wallet,
      ,
      recent,
      tracksRes,
      favoritesRes,
      pointRes,
      gradeRes,
    ]) => {
      waitPay.value = totalOf(pay);
      waitShip.value = totalOf(ship);
      waitReceive.value = totalOf(receive);
      afterSale.value = totalOf(afterSaleRes);
      couponCount.value = totalOf(coupon);
      balance.value = wallet && wallet.success ? wallet.result.memberWallet || 0 : 0;

      recentOrders.value = recordsOf(recent).filter((order) => order && order.sn);
      ordersLoaded.value = true;
      tracks.value = recordsOf(tracksRes);
      tracksLoaded.value = true;
      favorites.value = recordsOf(favoritesRes);
      favoritesLoaded.value = true;

      point.value = pointRes && pointRes.success && pointRes.result ? pointRes.result.point || 0 : 0;
      const grade = gradeRes && gradeRes.success && gradeRes.result ? gradeRes.result.grade : null;
      gradeName.value = grade && grade.gradeName ? grade.gradeName : "暂无等级";
    }
  );
}

/**
 * 跳转至会员中心命名路由
 * @param {string} name 路由名
 */
function go(name) {
  router.push({ name });
}

/**
 * 跳转至我的订单并定位到对应状态页签
 * @param {string} tag 订单状态标签
 */
function goOrder(tag) {
  router.push({ name: "MyOrder", query: { tag } });
}

/**
 * 跳转至订单详情
 * @param {string} sn 订单编号
 */
function goOrderDetail(sn) {
  router.push({ name: "OrderDetail", query: { sn } });
}

/**
 * 在新标签页打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function openGoods(skuId, goodsId) {
  const routeUrl = router.resolve({ path: "/goodsDetail", query: { skuId, goodsId } });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

onMounted(() => {
  readUser();
  loadSummary();
});
</script>

<style scoped lang="scss">
.member-home {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.home-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding-top: 2px;
}

.home-hello {
  margin: 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  letter-spacing: -0.01em;
}

.home-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.overview-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.status-grid,
.asset-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.stat-tile,
.asset-tile {
  border: 1px solid transparent;
  border-radius: 10px;
  background: #f7f8fa;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: #fff;
    border-color: #dce1e8;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.stat-tile {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
}

.stat-count {
  color: #9ca3af;
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
  font-variant-numeric: tabular-nums;

  &.is-active {
    color: $theme_color;
  }
}

.stat-label {
  color: #5a606c;
  font-size: 13px;
  line-height: 20px;
}

.asset-tile {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  min-width: 0;

  &:hover .asset-arrow {
    color: $theme_color;
    transform: translateX(2px);
  }
}

.asset-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.asset-label {
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.asset-arrow {
  color: #b0b7c3;
  font-size: 15px;
  line-height: 1;
  transition: color 0.18s ease, transform 0.18s ease;
}

.asset-value {
  color: #14171f;
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.asset-unit {
  margin-left: 4px;
  color: #6b7280;
  font-size: 12px;
  font-weight: 400;
}

.grade-value {
  font-size: 16px;
}

.home-section {
  padding-top: 22px;
  border-top: 1px solid #eef0f3;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.section-title {
  margin: 0;
  color: #14171f;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.section-more {
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 13px;
  cursor: pointer;
  padding: 2px 0;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.section-empty {
  padding: 28px 0;
  color: #8c929f;
  font-size: 13px;
  text-align: center;
}

.order-list {
  display: flex;
  flex-direction: column;
}

.order-row {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 12px 10px;
  border: none;
  border-bottom: 1px solid #f2f4f7;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.18s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #f7f8fa;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.order-thumb {
  flex: 0 0 56px;
  width: 56px;
  height: 56px;
  border-radius: 8px;
  background: #f5f6f8;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.order-info {
  flex: 1;
  min-width: 0;
}

.order-name {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.order-title-text {
  color: #14171f;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.order-more {
  flex-shrink: 0;
  color: #6b7280;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.order-meta {
  margin-top: 4px;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.order-side {
  flex: 0 0 auto;
  text-align: right;
  padding-left: 12px;
}

.order-amount {
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}

.order-status {
  margin-top: 3px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;

  &.is-success {
    color: #15803d;
  }

  &.is-danger {
    color: $theme_color;
  }

  &.is-progress {
    color: #c26a0a;
  }

  &.is-muted {
    color: #8c929f;
  }
}

.goods-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}

.goods-card {
  display: flex;
  flex-direction: column;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  text-align: left;
  padding: 0;
  min-width: 0;

  &:hover {
    .goods-thumb img {
      transform: scale(1.03);
    }

    .goods-name {
      color: $theme_color;
    }
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 3px;
  }
}

.goods-thumb {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  background: #f5f6f8;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.24s ease;
  }
}

.goods-name {
  margin-top: 8px;
  color: #1f2430;
  font-size: 13px;
  line-height: 1.45;
  height: 38px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-word;
  transition: color 0.18s ease;
}

.goods-price {
  margin-top: 6px;
  color: $theme_color;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 1024px) {
  .status-grid,
  .asset-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .goods-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .goods-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .stat-tile,
  .asset-tile,
  .asset-arrow,
  .section-more,
  .order-row,
  .goods-thumb img,
  .goods-name {
    transition: none;
  }

  .goods-card:hover .goods-thumb img {
    transform: none;
  }
}
</style>
