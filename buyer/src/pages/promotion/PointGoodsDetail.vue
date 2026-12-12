<template>
  <div class="point-detail-page">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>

    <div class="crumb-bar">
      <div class="base-width">
        <el-breadcrumb>
          <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
          <el-breadcrumb-item to="/PointMall">积分商城</el-breadcrumb-item>
          <el-breadcrumb-item v-if="goodsMsg.pointsGoodsCategoryName">
            {{ goodsMsg.pointsGoodsCategoryName }}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>

    <main class="point-detail-main">
      <!-- 首次加载骨架屏 -->
      <div v-if="isLoading && !goodsMsg.id" class="base-width detail-card" aria-busy="true">
        <el-skeleton :rows="6" animated />
      </div>

      <!-- 加载失败提示 -->
      <div v-else-if="loadError" class="base-width detail-card state-box">
        <p class="state-text">积分商品详情加载失败或活动已结束</p>
        <div class="state-actions">
          <button type="button" class="btn-secondary" @click="getGoodsDetail">重新加载</button>
          <router-link to="/PointMall" class="btn-primary">返回积分商城</router-link>
        </div>
      </div>

      <template v-else-if="goodsMsg.id">
        <!-- 商品主信息卡片 -->
        <section class="base-width detail-card item-detail-show">
          <div class="item-detail-left">
            <div class="item-detail-big-img">
              <el-image
                v-if="currentImg"
                :src="currentImg"
                :preview-src-list="galleryImages"
                preview-teleported
                fit="cover"
                class="big-el-img"
              />
              <GoodsThumb v-else src="" :alt="goodsSku.goodsName" />
            </div>
            <div v-if="galleryImages.length > 1" class="item-detail-img-row">
              <button
                v-for="(img, idx) in galleryImages"
                :key="idx"
                type="button"
                class="item-detail-img-small"
                :class="{ active: activeImgIndex === idx }"
                :aria-label="'查看商品图 ' + (idx + 1)"
                @click="activeImgIndex = idx"
                @mouseover="activeImgIndex = idx"
              >
                <img :src="img" width="64" height="64" loading="lazy" decoding="async" alt="" />
              </button>
            </div>
          </div>

          <div class="item-detail-right">
            <div class="item-detail-title-row">
              <h1 class="goods-title">{{ goodsSku.goodsName || goodsMsg.goodsName }}</h1>
              <span v-if="isECouponSku" class="goods-type-badge">电子卡券</span>
            </div>

            <p v-if="goodsSku.sellingPoint" class="sell-point">
              {{ goodsSku.sellingPoint }}
            </p>

            <!-- 积分与市场参考价 -->
            <div class="price-panel">
              <div class="price-row">
                <span class="price-label">所需积分</span>
                <div class="price-val-wrap">
                  <span class="points-num">{{ formatCount(goodsMsg.points) }}</span>
                  <span class="points-unit">积分</span>
                </div>
              </div>
              <div v-if="Number(goodsMsg.originalPrice || goodsSku.price) > 0" class="price-row">
                <span class="price-label">市场参考价</span>
                <span class="origin-price">
                  {{ formatPrice(goodsMsg.originalPrice || goodsSku.price) }}
                </span>
              </div>
              <div v-if="goodsMsg.storeName" class="price-row">
                <span class="price-label">发货店铺</span>
                <span class="meta-val">{{ goodsMsg.storeName }}</span>
              </div>
            </div>

            <!-- 规格/数量与兑换操作 -->
            <div class="buy-section">
              <div class="buy-row">
                <span class="buy-label">兑换数量</span>
                <div class="buy-control">
                  <el-input-number
                    v-model="count"
                    :min="1"
                    :max="quantityMax"
                    :precision="0"
                    :disabled="isOutOfStock"
                    aria-label="兑换数量"
                  />
                  <span class="inventory">
                    {{ isOutOfStock ? "当前已兑完" : `剩余库存 ${formatCount(displayStock)} 件` }}
                  </span>
                </div>
              </div>

              <div
                v-if="!isECouponSku && goodsSku.goodsType !== 'VIRTUAL_GOODS' && Number(goodsSku.weight) > 0"
                class="buy-row"
              >
                <span class="buy-label">商品重量</span>
                <span class="meta-val">{{ goodsSku.weight }} kg</span>
              </div>

              <div class="buy-actions">
                <button
                  type="button"
                  class="btn-exchange"
                  :disabled="isOutOfStock || loading"
                  @click="pointBuy"
                >
                  {{ isOutOfStock ? "已兑完" : loading ? "正在提交..." : "立即积分兑换" }}
                </button>
                <router-link to="/PointMall" class="btn-back">返回积分商城</router-link>
              </div>
            </div>
          </div>
        </section>

        <!-- 商品介绍 -->
        <section class="base-width detail-card item-intro">
          <h2 class="intro-heading">商品介绍</h2>
          <div v-if="sanitizedIntro" class="intro-body" v-html="sanitizedIntro"></div>
          <div v-else class="intro-empty">暂无商品介绍</div>
        </section>
      </template>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script>
export default {
  name: "PointGoodsDetail",
  beforeRouteEnter(to, from, next) {
    window.scrollTo(0, 0);
    next();
  },
};
</script>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import storage from "@/plugins/storage";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import { addCartGoods } from "@/api/cart.js";
import { pointGoodsDetail } from "@/api/promotion";
import {
  isECoupon,
  getECouponStock,
  getECouponMaxBuyNum,
  E_COUPON_CART_POINTS,
} from "@/constants/goodsType";

const route = useRoute();
const router = useRouter();

const goodsMsg = ref({});
const goodsSku = ref({});
const isLoading = ref(false);
const loadError = ref(false);
const count = ref(1);
const loading = ref(false);
const activeImgIndex = ref(0);
let reqSeq = 0;

const isECouponSku = computed(() => isECoupon(goodsSku.value.goodsType));

/** 商品相册图片列表（去重，优先使用 SKU 相册，兜底缩略图） */
const galleryImages = computed(() => {
  const list = Array.isArray(goodsSku.value?.goodsGalleryList)
    ? goodsSku.value.goodsGalleryList.filter(
        (u) => typeof u === "string" && u && !u.includes('"url":')
      )
    : [];
  const fallback = goodsSku.value?.thumbnail || goodsMsg.value?.thumbnail || "";
  const merged = list.length ? Array.from(new Set(list)) : fallback ? [fallback] : [];
  return merged;
});

const currentImg = computed(
  () => galleryImages.value[activeImgIndex.value] || galleryImages.value[0] || ""
);

/** 清洗后的商品图文介绍 HTML */
const sanitizedIntro = computed(() => sanitizeHtml(goodsSku.value?.intro || ""));

/** 可兑库存：兼顾商品 SKU 库存与积分活动库存上限 */
const displayStock = computed(() => {
  const skuStock = isECouponSku.value
    ? getECouponStock(goodsSku.value)
    : Number(goodsSku.value.quantity) || 0;
  const activeStock = Number(goodsMsg.value.activeStock);
  if (!Number.isNaN(activeStock) && goodsMsg.value.activeStock !== undefined && goodsMsg.value.activeStock !== null && goodsMsg.value.activeStock !== "") {
    return Math.max(0, Math.min(skuStock, activeStock));
  }
  return Math.max(0, skuStock);
});

const quantityMax = computed(() => {
  if (isECouponSku.value) {
    return Math.max(1, Math.min(getECouponMaxBuyNum(goodsSku.value), displayStock.value || 1));
  }
  return displayStock.value > 0 ? displayStock.value : 1;
});

const isOutOfStock = computed(() => displayStock.value <= 0);

/** 格式化千分位整数 */
function formatCount(val) {
  const num = Number(val);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/** 格式化参考原价 */
function formatPrice(val) {
  const num = Number(val);
  if (Number.isNaN(num)) return "";
  return `¥${num.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * 拉取积分商品详情（带请求序号防切换串数据）
 */
function getGoodsDetail() {
  const id = route.query.id;
  if (!id) {
    loadError.value = true;
    return;
  }
  const seq = ++reqSeq;
  isLoading.value = true;
  loadError.value = false;
  activeImgIndex.value = 0;

  pointGoodsDetail(id)
    .then((res) => {
      if (seq !== reqSeq) return;
      if (res && res.success && res.result) {
        goodsMsg.value = res.result;
        goodsSku.value = res.result.goodsSku || {};
        if (goodsSku.value.goodsName || goodsMsg.value.goodsName) {
          document.title = goodsSku.value.goodsName || goodsMsg.value.goodsName;
        }
        syncCountWithQuantity();
      } else {
        loadError.value = true;
        if (res?.message) Message.error(res.message);
      }
    })
    .catch(() => {
      if (seq !== reqSeq) return;
      loadError.value = true;
    })
    .finally(() => {
      if (seq !== reqSeq) return;
      isLoading.value = false;
    });
}

/** 同步数量输入框边界 */
function syncCountWithQuantity() {
  const max = quantityMax.value;
  if (count.value > max) count.value = max;
  if (count.value < 1) count.value = 1;
}

/**
 * 发起积分兑换下单（未登录时友好引导至登录页并回跳）
 */
function pointBuy() {
  if (isOutOfStock.value || loading.value) return;
  if (!storage.getItem("accessToken") || !storage.getItem("userInfo")) {
    Message.warning("请先登录后兑换积分商品");
    router.push({
      path: "/login",
      query: {
        rePath: route.path,
        query: JSON.stringify(route.query || {}),
      },
    });
    return;
  }
  const payload = {
    num: count.value,
    skuId: goodsMsg.value.skuId,
    cartType: E_COUPON_CART_POINTS,
  };
  loading.value = true;
  addCartGoods(payload)
    .then((res) => {
      if (res && res.success) {
        router.push({ path: "/pay", query: { way: payload.cartType } });
      } else if (res?.message) {
        Message.warning(res.message);
      }
    })
    .catch(() => {
      // 业务提示由全局拦截器处理
    })
    .finally(() => {
      loading.value = false;
    });
}

watch(
  () => route.query.id,
  (newId, oldId) => {
    if (route.path !== "/pointGoodsDetail" || newId === oldId) return;
    getGoodsDetail();
  }
);

getGoodsDetail();
</script>

<style scoped lang="scss">
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.point-detail-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.base-width {
  width: 1200px;
  margin: 0 auto;
  box-sizing: border-box;
}

.crumb-bar {
  height: 44px;
  display: flex;
  align-items: center;

  :deep(.el-breadcrumb) {
    font-size: 13px;
  }

  :deep(.el-breadcrumb__inner) {
    color: #6b7280;
    font-weight: 400;
  }

  :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
    color: #171a26;
  }
}

.point-detail-main {
  flex: 1;
  padding-bottom: 48px;
}

.detail-card {
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  padding: 28px;
}

.state-box {
  text-align: center;
  padding: 56px 24px;

  .state-text {
    margin: 0 0 18px;
    color: #4b5563;
    font-size: 14px;
  }

  .state-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
  }
}

.item-detail-show {
  display: flex;
  gap: 36px;
}

.item-detail-left {
  width: 380px;
  flex-shrink: 0;
}

.item-detail-big-img {
  width: 380px;
  height: 380px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  overflow: hidden;
  background: #f7f8fa;

  .big-el-img {
    width: 100%;
    height: 100%;
    cursor: zoom-in;
  }
}

.item-detail-img-row {
  display: flex;
  gap: 10px;
  margin-top: 12px;
}

.item-detail-img-small {
  width: 64px;
  height: 64px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 6px;
  overflow: hidden;
  background: #f7f8fa;
  cursor: pointer;

  &.active {
    border-color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.item-detail-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.item-detail-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.goods-title {
  margin: 0;
  color: #171a26;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  word-break: break-word;
}

.goods-type-badge {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 4px;
  background: $theme_tint;
  color: $theme_color;
  font-size: 12px;
  font-weight: 600;
}

.sell-point {
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.price-panel {
  margin-top: 18px;
  padding: 16px 20px;
  border-radius: 8px;
  background: #f7f8fa;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 16px;
  font-variant-numeric: tabular-nums;
}

.price-label {
  width: 72px;
  flex-shrink: 0;
  color: #6b7280;
  font-size: 13px;
}

.price-val-wrap {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}

.points-num {
  color: $theme_color;
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
}

.points-unit {
  color: $theme_color;
  font-size: 14px;
  font-weight: 600;
}

.origin-price {
  color: #8c929f;
  font-size: 14px;
  text-decoration: line-through;
}

.meta-val {
  color: #171a26;
  font-size: 13px;
}

.buy-section {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.buy-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.buy-label {
  width: 72px;
  flex-shrink: 0;
  color: #6b7280;
  font-size: 13px;
}

.buy-control {
  display: flex;
  align-items: center;
  gap: 12px;
}

.inventory {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.buy-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  padding-left: 88px;
}

.btn-exchange,
.btn-primary,
.btn-secondary,
.btn-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 24px;
  border-radius: 6px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.btn-exchange,
.btn-primary {
  border: 1px solid $theme_color;
  background: $theme_color;
  color: #fff;
  font-weight: 600;

  &:hover:not(:disabled) {
    background: $theme_hover;
    border-color: $theme_hover;
  }

  &:disabled {
    background: #e5e7eb;
    border-color: #e5e7eb;
    color: #8c929f;
    cursor: not-allowed;
  }
}

.btn-back,
.btn-secondary {
  border: 1px solid #dce0e7;
  background: #fff;
  color: #374151;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }
}

/* ---------------商品介绍------------------- */
.item-intro {
  margin-top: 16px;
  padding: 0;
  overflow: hidden;
}

.intro-heading {
  margin: 0;
  padding: 16px 24px;
  border-bottom: 1px solid #eef0f3;
  color: #171a26;
  font-size: 15px;
  font-weight: 600;
}

.intro-body {
  padding: 20px 24px 28px;
  color: #30343f;
  font-size: 14px;
  line-height: 1.7;

  :deep(img) {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
  }
}

.intro-empty {
  padding: 40px 24px;
  text-align: center;
  color: #8c929f;
  font-size: 13px;
}

@media (prefers-reduced-motion: reduce) {
  .btn-exchange,
  .btn-primary,
  .btn-secondary,
  .btn-back {
    transition: none;
  }
}
</style>
