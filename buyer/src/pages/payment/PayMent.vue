<template>
  <div class="wrapper">
    <TopBar></TopBar>

    <main class="cashier-main">
      <!-- 顶部订单提交信息与应付金额 -->
      <section class="cashier-head">
        <div class="head-left">
          <h1 class="left-tips">订单提交成功，请尽快付款</h1>
          <p class="left-tips-time">
            请及时完成支付，超时未支付订单将自动取消
          </p>
          <p v-if="countdownText" class="left-tips-count-down" aria-live="polite">
            <span v-if="!isExpired">剩余支付时间：</span>
            <span class="count-down" :class="{ 'is-expired': isExpired }">{{ countdownText }}</span>
          </p>
        </div>

        <div class="head-right">
          <span class="price-label">应付金额</span>
          <span class="price">{{ formatPrice(payDetail.price) }}</span>
        </div>
      </section>

      <!-- 支付方式选择 -->
      <section class="cashier-box" v-loading="detailLoading">
        <h2 class="box-title">选择支付方式</h2>

        <div v-if="paymentMethods.length" class="pay-method-grid">
          <button
            v-if="support.includes('ALIPAY')"
            type="button"
            class="pay-method-card"
            :disabled="isExpired || paying"
            @click="handlePay('ALIPAY')"
          >
            <span class="method-badge method-badge--alipay" aria-hidden="true">支</span>
            <span class="method-info">
              <span class="method-name">支付宝支付</span>
              <span class="method-desc">推荐支付宝扫码快速完成支付</span>
            </span>
          </button>

          <button
            v-if="support.includes('WECHAT')"
            type="button"
            class="pay-method-card"
            :disabled="isExpired || paying"
            @click="handlePay('WECHAT')"
          >
            <span class="method-badge method-badge--wechat" aria-hidden="true">微</span>
            <span class="method-info">
              <span class="method-name">微信支付</span>
              <span class="method-desc">使用微信扫一扫安全支付</span>
            </span>
          </button>

          <button
            v-if="support.includes('WALLET') && $route.query.orderType !== 'RECHARGE'"
            type="button"
            class="pay-method-card"
            :disabled="isExpired || paying"
            @click="handlePay('WALLET')"
          >
            <span class="method-badge method-badge--wallet" aria-hidden="true">余</span>
            <span class="method-info">
              <span class="method-name">余额支付</span>
              <span class="method-desc">
                当前可用余额 {{ formatPrice(walletValue) }}
              </span>
            </span>
          </button>
        </div>

        <div v-else-if="!detailLoading" class="pay-method-empty">
          当前暂无可用支付方式，请前往
          <router-link to="/home/MyOrder" class="order-link">我的订单</router-link>
          查看订单状态
        </div>
      </section>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import { tradeDetail, pay } from "@/api/pay.js";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "PayMent" });

const route = useRoute();
const router = useRouter();

const payDetail = ref({});
const support = ref([]);
const walletValue = ref(0);
const endTime = ref(0);
const isStart = ref(false);
const detailLoading = ref(false);
const paying = ref(false);
const now = ref(Date.now());
let countdownTimer = null;

const isExpired = computed(
  () => isStart.value && endTime.value > 0 && endTime.value - now.value <= 0
);

const paymentMethods = computed(() => {
  const list = [];
  if (support.value.includes("ALIPAY")) list.push("ALIPAY");
  if (support.value.includes("WECHAT")) list.push("WECHAT");
  if (support.value.includes("WALLET") && route.query.orderType !== "RECHARGE") {
    list.push("WALLET");
  }
  return list;
});

const countdownText = computed(() => {
  if (!isStart.value || !endTime.value) return "";
  const diff = endTime.value - now.value;
  if (diff <= 0) return "订单已超时取消";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  const parts = [];
  if (days > 0) parts.push(`${days}天`);
  if (hours > 0 || days > 0) parts.push(`${hours}小时`);
  parts.push(`${String(minutes).padStart(2, "0")}分`);
  parts.push(`${String(seconds).padStart(2, "0")}秒`);
  return parts.join("");
});

/**
 * 格式化金额为半角 ¥ 千分位字符串
 * @param {number|string|null|undefined} value 金额（元）
 * @returns {string} 格式化金额
 */
function formatPrice(value) {
  const num = Number(value);
  const safe = Number.isNaN(num) ? 0 : num;
  return `¥${safe.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * 查询待支付交易详情（浅拷贝 route.query，避免直接修改响应式路由对象）
 */
function getTradeDetail() {
  detailLoading.value = true;
  const queryParams = {
    ...route.query,
    clientType: "PC",
  };
  tradeDetail(queryParams)
    .then((res) => {
      if (res && res.success && res.result) {
        payDetail.value = res.result;
        endTime.value = Number(payDetail.value.autoCancel) || 0;
        isStart.value = true;
        support.value = Array.isArray(payDetail.value.support)
          ? payDetail.value.support
          : [];
        walletValue.value = Number(payDetail.value.walletValue) || 0;
        const price = Number(payDetail.value.price);
        if (!Number.isNaN(price) && price <= 0) {
          router.replace({
            path: "/payDone",
            query: route.query.orderType ? { orderType: route.query.orderType } : {},
          });
        }
      }
    })
    .catch(() => {
      router.push({ name: "MyOrder" });
    })
    .finally(() => {
      detailLoading.value = false;
    });
}

/**
 * 发起支付：余额支付二次确认并加防重复点击锁；第三方支付跳转二维码收银页
 * @param {"ALIPAY"|"WECHAT"|"WALLET"} way 支付方式
 */
function handlePay(way) {
  if (isExpired.value || paying.value) return;

  const orderPrice = Number(payDetail.value.price) || 0;
  const balance = Number(walletValue.value) || 0;
  if (way === "WALLET" && orderPrice > balance) {
    Message.error("余额不足以支付当前订单，如需充值请前往会员中心");
    return;
  }

  const payParams = {
    ...route.query,
    paymentMethod: way,
    paymentClient: "NATIVE",
    price: payDetail.value.price,
  };

  if (way === "WALLET") {
    Modal.confirm({
      title: "支付确认",
      content: `确认使用余额支付 ${formatPrice(orderPrice)} 吗？`,
      onOk: () => {
        if (paying.value) return;
        paying.value = true;
        return pay(payParams)
          .then((res) => {
            if (res && res.success) {
              Message.success(res.message || "支付成功");
              router.replace({
                path: "/payDone",
                query: route.query.orderType
                  ? { orderType: route.query.orderType }
                  : {},
              });
            } else {
              Message.warning(res?.message || "支付失败");
            }
          })
          .catch((err) => {
            if (err?.message && !err?.data?.message) {
              Message.error(err.message);
            }
          })
          .finally(() => {
            paying.value = false;
          });
      },
    });
  } else {
    router.push({ path: "/qrpay", query: payParams });
  }
}

onMounted(() => {
  getTradeDetail();
  countdownTimer = setInterval(() => {
    now.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer);
});
</script>

<style scoped lang="scss">
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);

.wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.cashier-main {
  flex: 1;
  width: 1200px;
  margin: 24px auto 48px;
}

.cashier-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 32px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
}

.left-tips {
  margin: 0;
  color: #171a26;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.left-tips-time {
  margin: 6px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.left-tips-count-down {
  margin: 8px 0 0;
  color: #4b5563;
  font-size: 13px;
  line-height: 20px;
}

.count-down {
  color: $theme_color;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  &.is-expired {
    color: #8c929f;
  }
}

.head-right {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-shrink: 0;
}

.price-label {
  color: #6b7280;
  font-size: 14px;
}

.price {
  color: $theme_color;
  font-size: 26px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.cashier-box {
  margin-top: 16px;
  padding: 24px 32px 32px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  min-height: 180px;
}

.box-title {
  margin: 0 0 20px;
  color: #171a26;
  font-size: 16px;
  font-weight: 600;
}

.pay-method-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.pay-method-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:hover:not(:disabled) {
    border-color: $theme_color;
    background: $theme_tint;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
}

.method-badge {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: #fff;

  &--alipay {
    background: #1677ff;
  }

  &--wechat {
    background: #07c160;
  }

  &--wallet {
    background: $theme_color;
  }
}

.method-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.method-name {
  color: #171a26;
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}

.method-desc {
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.pay-method-empty {
  padding: 28px 0;
  text-align: center;
  color: #6b7280;
  font-size: 14px;

  .order-link {
    color: $theme_color;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .pay-method-card {
    transition: none;
  }
}
</style>
