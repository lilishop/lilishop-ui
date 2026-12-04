<template>
  <div class="add-eval">
    <UserCenterLayout>
      <div class="order-card status-card" v-if="orderGoods.goodsName || orderGoods.content">
        <div class="status-head">
          <div class="status-main">
            <el-tag :type="gradeTagType" effect="dark">{{ gradeText }}</el-tag>
            <p class="status-sn">评价时间：{{ orderGoods.createTime }}</p>
          </div>
        </div>
        <div class="goods-row" v-if="orderGoods.goodsName">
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
          <button type="button" class="goods-name" @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)">
            {{ orderGoods.goodsName }}
          </button>
        </div>
      </div>

      <div class="order-card">
        <h3>物流服务评价</h3>
        <div class="rate-list">
          <div class="rate-row">
            <span>物流评价</span>
            <el-rate disabled :model-value="Number(orderGoods.deliveryScore) || 0" :colors="rateThemeColors" class="theme-rate" />
          </div>
          <div class="rate-row">
            <span>服务评价</span>
            <el-rate disabled :model-value="Number(orderGoods.serviceScore) || 0" :colors="rateThemeColors" class="theme-rate" />
          </div>
          <div class="rate-row">
            <span>描述评价</span>
            <el-rate disabled :model-value="Number(orderGoods.descriptionScore) || 0" :colors="rateThemeColors" class="theme-rate" />
          </div>
        </div>
      </div>

      <div class="order-card">
        <h3>评价内容</h3>
        <p class="eval-text">{{ orderGoods.content || '暂无评价内容' }}</p>
        <div class="image-list" v-if="orderGoods.images">
          <button
            v-for="(img, index) in orderGoods.images.split(',')"
            :key="index"
            type="button"
            class="image-preview-btn"
            :aria-label="`查看评价图片 ${index + 1}`"
            @click="handleView(img)"
          >
            <img
              :src="img"
              width="88"
              height="88"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </button>
        </div>
      </div>

      <div class="order-card" v-if="orderGoods.reply || orderGoods.replyImage">
        <h3>商家回复</h3>
        <p class="eval-text" v-if="orderGoods.reply">{{ orderGoods.reply }}</p>
        <div class="image-list" v-if="orderGoods.replyImage">
          <button
            v-for="(img, index) in orderGoods.replyImage.split(',')"
            :key="index"
            type="button"
            class="image-preview-btn"
            :aria-label="`查看商家回复图片 ${index + 1}`"
            @click="handleView(img)"
          >
            <img
              :src="img"
              width="88"
              height="88"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </button>
        </div>
      </div>

      <el-dialog title="查看图片" v-model="visible" width="640px">
        <img :src="previewImage" loading="lazy" decoding="async" v-if="visible" class="preview-img" alt="" />
      </el-dialog>
    </UserCenterLayout>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { evaluationDetail } from "@/api/member.js";

const route = useRoute();
const router = useRouter();

const order = ref({}); // 订单详情
const orderGoods = ref({}); // 订单商品
const visible = ref(false); // 图片预览
const previewImage = ref(""); // 预览图片链接
const loading = ref(false); // 加载状态
// el-rate SVG 通过 colors 写入 fill-color，跟随平台主题色
const rateThemeColors = ref(["var(--theme-color)", "var(--theme-color)", "var(--theme-color)"]);

const gradeText = computed(() => {
  const map = { GOOD: '好评', MODERATE: '中评', WORSE: '差评' }
  return map[orderGoods.value.grade] || '评价详情'
});
const gradeTagType = computed(() => {
  const map = { GOOD: 'success', MODERATE: 'warning', WORSE: 'info' }
  return map[orderGoods.value.grade] || 'info'
});

function getDetail() {
  // 获取评价详情
  evaluationDetail(route.query.id).then((res) => {
    if (res.success) orderGoods.value = res.result;
  });
}
function goGoodsDetail(skuId, goodsId) {
  // 跳转商品详情
  let routerUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routerUrl.href, "_blank", "noopener,noreferrer");
}
function handleView(name) {
  // 预览图片
  previewImage.value = name;
  visible.value = true;
}

onMounted(() => {
  getDetail();
});
</script>
<style lang="scss" scoped>
.add-eval {
  color: #333;
}

.order-card {
  margin-top: 16px;
  padding: 16px 20px;
  border: 1px solid #eee;
  border-radius: 8px;
  background: #fff;

  h3 {
    margin: 0 0 12px;
    font-size: 16px;
    font-weight: 600;
    color: #333;
    line-height: 24px;
  }
}

.status-card {
  margin-top: 0;
}

.status-sn {
  margin: 6px 0 0;
  color: #171A26;
  font-size: 14px;
  line-height: 22px;
  font-variant-numeric: tabular-nums;

  span {
    margin-left: 16px;
  }
}

.goods-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding: 12px;
  background: #fafafa;
  border-radius: 8px;

  .goods-thumb-btn {
    padding: 0;
    border: 0;
    background: transparent;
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
      object-fit: cover;
      border: 1px solid #f0f0f0;
      background: #f5f5f5;
    }
  }
}

.goods-name {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  color: #333;
  font-size: 16px;
  line-height: 22px;
  word-break: break-all;
  cursor: pointer;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.rate-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
}

.rate-row {
  display: flex;
  align-items: center;
  min-width: 180px;
  color: #171A26;
  font-size: 14px;
  line-height: 22px;

  span {
    width: 72px;
    flex-shrink: 0;
  }
}

.rate-row :deep(.theme-rate.el-rate) {
  --el-rate-fill-color: #{$theme_color};
  --el-rate-disabled-fill-color: #{$theme_color};
  height: 22px;
}

:deep(.theme-rate .el-rate__icon.is-active) {
  color: $theme_color !important;
}

.eval-text {
  margin: 0;
  color: #171A26;
  font-size: 14px;
  line-height: 22px;
  white-space: pre-wrap;
  word-break: break-all;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;

  .image-preview-btn {
    padding: 0;
    border: 0;
    background: transparent;
    border-radius: 6px;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }

    img {
      display: block;
      width: 88px;
      height: 88px;
      object-fit: cover;
      border: 1px solid #f0f0f0;
      border-radius: 6px;
    }
  }
}

.preview-img {
  display: block;
  width: 100%;
}
</style>
