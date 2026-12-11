<template>
  <div class="add-cart-page">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>

    <main class="add-cart-main">
      <section class="add-info-card">
        <div class="add-info-detail">
          <div class="add-info-title">
            <el-icon class="success-icon" aria-hidden="true"><CircleCheckFilled /></el-icon>
            <h1>商品已成功加入购物车</h1>
          </div>
          <div class="add-info-row">
            <div class="add-info-img">
              <GoodsThumb :src="detail.thumbnail" :alt="detail.goodsName || '商品图片'" />
            </div>
            <div class="add-info-intro">
              <p class="add-info-name">{{ detail.goodsName || "已加购商品" }}</p>
              <p class="add-info-qty">数量：{{ detail.count }}</p>
            </div>
          </div>
        </div>

        <div class="add-info-actions">
          <router-link
            v-if="detail.skuId || detail.goodsId"
            class="btn-secondary"
            :to="{ path: '/goodsDetail', query: { skuId: detail.skuId, goodsId: detail.goodsId } }"
          >
            查看商品详情
          </router-link>
          <router-link v-else class="btn-secondary" to="/">
            继续逛逛
          </router-link>
          <router-link class="btn-primary" to="/cart">
            去购物车结算
          </router-link>
        </div>
      </section>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script>
export default {
  name: "ShoppingCart",
  beforeRouteEnter(to, from, next) {
    window.scrollTo(0, 0);
    next();
  },
};
</script>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { CircleCheckFilled } from "@element-plus/icons-vue";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";

const route = useRoute();

const detail = computed(() => ({
  skuId: route.query.skuId || "",
  goodsId: route.query.goodsId || "",
  thumbnail: route.query.thumbnail || "",
  goodsName: route.query.goodsName || "",
  count: route.query.count || 1,
}));
</script>

<style scoped lang="scss">
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.add-cart-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.add-cart-main {
  flex: 1;
  width: 1200px;
  margin: 24px auto 48px;
}

.add-info-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
}

.add-info-detail {
  min-width: 0;
  flex: 1;
}

.add-info-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #15803d;

  .success-icon {
    font-size: 22px;
    flex-shrink: 0;
  }

  h1 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    line-height: 26px;
  }
}

.add-info-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 16px;
}

.add-info-img {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #eef0f3;
  background: #f7f8fa;
}

.add-info-intro {
  min-width: 0;
}

.add-info-name {
  margin: 0;
  color: #171a26;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
  word-break: break-word;
}

.add-info-qty {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.add-info-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.btn-secondary,
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding: 0 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.btn-secondary {
  border: 1px solid #dce0e7;
  background: #fff;
  color: #374151;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }
}

.btn-primary {
  border: 1px solid $theme_color;
  background: $theme_color;
  color: #fff;

  &:hover {
    background: $theme_hover;
    border-color: $theme_hover;
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-secondary,
  .btn-primary {
    transition: none;
  }
}
</style>
