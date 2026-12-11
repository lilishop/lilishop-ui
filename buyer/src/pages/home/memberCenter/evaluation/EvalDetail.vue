<template>
  <div class="eval-detail-page">
    <header class="page-head">
      <button type="button" class="back-link" @click="goBack">‹ 返回我的评价</button>
      <div v-if="orderGoods.id || orderGoods.goodsName || orderGoods.content" class="head-main">
        <h1 class="grade-title" :class="gradeToneClass">{{ gradeText }}</h1>
        <div class="head-meta">
          <span>评价时间 {{ orderGoods.createTime }}</span>
          <template v-if="orderGoods.orderNo">
            <span class="meta-dot" aria-hidden="true">·</span>
            <button type="button" class="inline-action" @click="goOrderDetail(orderGoods.orderNo)">
              订单号 {{ orderGoods.orderNo }}
            </button>
          </template>
        </div>
      </div>
      <h1 v-else class="grade-title">评价详情</h1>
    </header>

    <el-skeleton v-if="loading" :rows="5" animated />

    <template v-else-if="orderGoods.id || orderGoods.goodsName || orderGoods.content">
      <!-- 评价商品与评分汇总 -->
      <section class="summary-surface">
        <div v-if="orderGoods.goodsName" class="goods-row">
          <button
            type="button"
            class="goods-thumb-btn"
            :aria-label="orderGoods.goodsName ? `查看 ${orderGoods.goodsName} 详情` : '查看商品详情'"
            @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)"
          >
            <img
              :src="orderGoods.goodsImage"
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
              alt=""
              @error="$event.target.style.visibility = 'hidden'"
            />
          </button>
          <button
            type="button"
            class="goods-name"
            @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)"
          >
            {{ orderGoods.goodsName }}
          </button>
        </div>

        <div class="rate-block">
          <div class="rate-row">
            <span class="rate-label">物流评价</span>
            <el-rate
              disabled
              :model-value="Number(orderGoods.deliveryScore) || 0"
              :colors="rateThemeColors"
              class="theme-rate"
            />
            <span class="rate-score">{{ Number(orderGoods.deliveryScore) || 0 }} 分</span>
          </div>
          <div class="rate-row">
            <span class="rate-label">服务评价</span>
            <el-rate
              disabled
              :model-value="Number(orderGoods.serviceScore) || 0"
              :colors="rateThemeColors"
              class="theme-rate"
            />
            <span class="rate-score">{{ Number(orderGoods.serviceScore) || 0 }} 分</span>
          </div>
          <div class="rate-row">
            <span class="rate-label">描述评价</span>
            <el-rate
              disabled
              :model-value="Number(orderGoods.descriptionScore) || 0"
              :colors="rateThemeColors"
              class="theme-rate"
            />
            <span class="rate-score">{{ Number(orderGoods.descriptionScore) || 0 }} 分</span>
          </div>
        </div>
      </section>

      <!-- 评价正文与晒图 -->
      <section class="detail-section">
        <div class="section-head">
          <h2 class="section-title">评价内容</h2>
          <span v-if="evalImages.length" class="section-note">点击图片查看大图</span>
        </div>
        <p class="eval-text">{{ decodedContent || "暂无评价内容" }}</p>
        <div v-if="evalImages.length" class="image-list">
          <el-image
            v-for="(img, index) in evalImages"
            :key="img + index"
            :src="img"
            :preview-src-list="evalImages"
            :initial-index="index"
            preview-teleported
            fit="cover"
            class="eval-img"
          />
        </div>
      </section>

      <!-- 商家回复 -->
      <section v-if="decodedReply || replyImages.length" class="detail-section">
        <div class="reply-surface">
          <h2 class="section-title">商家回复</h2>
          <p v-if="decodedReply" class="eval-text reply-text">{{ decodedReply }}</p>
          <div v-if="replyImages.length" class="image-list">
            <el-image
              v-for="(img, index) in replyImages"
              :key="img + index"
              :src="img"
              :preview-src-list="replyImages"
              :initial-index="index"
              preview-teleported
              fit="cover"
              class="eval-img"
            />
          </div>
        </div>
      </section>
    </template>

    <empty v-else _Title="未找到该评价记录" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { evaluationDetail } from "@/api/member.js";
import { decodeHtmlEntities } from "@/utils/htmlEntity.js";

defineOptions({ name: "EvalDetail" });

const route = useRoute();
const router = useRouter();

const orderGoods = ref({});
const loading = ref(false);
// el-rate SVG 通过 colors 写入 fill-color，跟随平台主题色
const rateThemeColors = ref(["var(--theme-color)", "var(--theme-color)", "var(--theme-color)"]);

const gradeText = computed(() => {
  const map = { GOOD: "好评", MODERATE: "中评", WORSE: "差评" };
  return map[orderGoods.value.grade] || "评价详情";
});

const gradeToneClass = computed(() => {
  const grade = orderGoods.value.grade;
  if (grade === "GOOD") return "is-good";
  if (grade === "WORSE") return "is-worse";
  if (grade === "MODERATE") return "is-moderate";
  return "";
});

const decodedContent = computed(() => decodeHtmlEntities(orderGoods.value.content || "").trim());
const decodedReply = computed(() => decodeHtmlEntities(orderGoods.value.reply || "").trim());

const evalImages = computed(() => parseImages(orderGoods.value.images));
const replyImages = computed(() => parseImages(orderGoods.value.replyImage));

/**
 * 将逗号分隔的图片字符串解析为 URL 数组
 * @param {string} raw 原始图片字符串
 * @returns {string[]} 有效图片链接列表
 */
function parseImages(raw) {
  if (!raw) return [];
  return String(raw)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * 拉取评价详情数据
 */
function getDetail() {
  loading.value = true;
  evaluationDetail(route.query.id)
    .then((res) => {
      if (res.success && res.result) {
        orderGoods.value = res.result;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

/**
 * 返回我的评价列表
 */
function goBack() {
  router.push({ name: "CommentList" });
}

/**
 * 跳转至关联原订单详情
 * @param {string} sn 订单编号
 */
function goOrderDetail(sn) {
  if (!sn) return;
  router.push({ name: "OrderDetail", query: { sn } });
}

/**
 * 在新标签页打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goGoodsDetail(skuId, goodsId) {
  const routerUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routerUrl.href, "_blank", "noopener,noreferrer");
}

onMounted(() => {
  getDetail();
});
</script>

<style lang="scss" scoped>
.eval-detail-page {
  color: #14171f;
}

.page-head {
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.back-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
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

.grade-title {
  margin: 8px 0 0;
  color: #14171f;
  font-size: 22px;
  font-weight: 600;
  line-height: 30px;

  &.is-good {
    color: #15803d;
  }

  &.is-moderate {
    color: #c26a0a;
  }

  &.is-worse {
    color: $theme_color;
  }
}

.head-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 6px;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.meta-dot {
  color: #cbd5e1;
}

.inline-action {
  border: none;
  background: transparent;
  padding: 0;
  color: #4b5563;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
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

.summary-surface {
  margin-top: 20px;
  padding: 18px 20px;
  border-radius: 10px;
  background: #f7f8fa;
}

.goods-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e9ecf0;
}

.goods-thumb-btn {
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: 8px;
  flex-shrink: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  img {
    display: block;
    width: 64px;
    height: 64px;
    border-radius: 8px;
    object-fit: cover;
    background: #fff;
  }
}

.goods-name {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  text-align: left;
  color: #14171f;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  word-break: break-word;
  cursor: pointer;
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

.rate-block {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 32px;
  padding-top: 14px;
}

.rate-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  line-height: 22px;
}

.rate-label {
  color: #6b7280;
}

.rate-score {
  color: #5a606c;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.rate-row :deep(.theme-rate.el-rate) {
  --el-rate-fill-color: #{$theme_color};
  --el-rate-disabled-fill-color: #{$theme_color};
  height: 22px;
}

:deep(.theme-rate .el-rate__icon.is-active) {
  color: $theme_color !important;
}

.detail-section {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid #eef0f3;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.section-title {
  margin: 0;
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.section-note {
  color: #8c929f;
  font-size: 12px;
}

.eval-text {
  margin: 0;
  color: #1f2430;
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-word;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 14px;
}

.eval-img {
  width: 96px;
  height: 96px;
  border-radius: 8px;
  background: #f5f6f8;
  cursor: pointer;
}

.reply-surface {
  padding: 18px 20px;
  border-radius: 10px;
  background: #f7f8fa;
}

.reply-text {
  margin-top: 10px;
  color: #4b5563;
}

@media (prefers-reduced-motion: reduce) {
  .back-link,
  .inline-action,
  .goods-name {
    transition: none;
  }
}
</style>
