<template>
  <div class="pay-done">
    <TopBar></TopBar>
    <main class="pay-done-main">
      <section class="pay-done-card">
        <img
          src="../../assets/images/pay-success.png"
          alt="支付成功"
          class="pay-done-img"
          decoding="async"
        />
        <h1 class="pay-done-title">{{ isRecharge ? "充值成功" : "订单支付成功" }}</h1>
        <p class="pay-done-sub">
          {{ isRecharge ? "账户余额已更新，可前往余额明细查看记录。" : "我们会尽快为您安排发货，您可在订单中心查看最新进度。" }}
        </p>
        <div class="pay-btn">
          <button
            v-if="isRecharge"
            type="button"
            class="btn-primary"
            @click="router.push('/home/MoneyManagement')"
          >
            查看余额
          </button>
          <button
            v-else
            type="button"
            class="btn-primary"
            @click="router.push('/home/MyOrder')"
          >
            查看订单
          </button>
          <button type="button" class="btn-secondary" @click="router.push('/')">
            继续逛逛
          </button>
        </div>
      </section>
    </main>
    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";

defineOptions({ name: "PayDone" });

const route = useRoute();
const router = useRouter();

const isRecharge = computed(() => route.query.orderType === "RECHARGE");
</script>

<style scoped lang="scss">
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.pay-done {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.pay-done-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px 64px;
}

.pay-done-card {
  width: 560px;
  max-width: 100%;
  padding: 48px 36px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  text-align: center;
}

.pay-done-img {
  width: 140px;
  height: auto;
  display: block;
  margin: 0 auto 20px;
}

.pay-done-title {
  margin: 0;
  color: #171a26;
  font-size: 22px;
  font-weight: 600;
  line-height: 30px;
}

.pay-done-sub {
  margin: 10px 0 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 22px;
}

.pay-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

.btn-primary,
.btn-secondary {
  height: 38px;
  min-width: 120px;
  padding: 0 20px;
  border-radius: 6px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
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

.btn-secondary {
  border: 1px solid #dce0e7;
  background: #fff;
  color: #374151;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-primary,
  .btn-secondary {
    transition: none;
  }
}
</style>
