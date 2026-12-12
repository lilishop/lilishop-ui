<template>
  <div class="third-pay-page">
    <TopBar></TopBar>

    <main class="pay-main">
      <section class="wrapper-head">
        <div class="head-left">
          <h1 class="left-tips">订单提交成功，请尽快付款</h1>
          <p class="left-tips-time">请在有效期内完成扫码支付，超时后订单将自动取消</p>
        </div>
        <div class="head-right">
          <span class="amount-label">应付金额</span>
          <span class="price">{{ $filters.unitPrice(route.query.price, "¥") }}</span>
        </div>
      </section>

      <section class="pay-card">
        <div class="card-top">
          <h2 class="pay-way">{{ payWayName }}扫码支付</h2>
          <button type="button" class="back-pay-btn" @click="router.back()">‹ 选择其他支付方式</button>
        </div>

        <div class="card-body">
          <div class="qrcode-col">
            <div class="qrcode-box">
              <div v-if="payLoading" class="qrcode-status" aria-live="polite">正在生成支付二维码...</div>
              <div v-else-if="payError" class="qrcode-status qrcode-status--error" role="alert">
                <p>{{ payError }}</p>
                <p class="qrcode-status-tip">请点击「刷新二维码」重试，或返回选择其他支付方式</p>
              </div>
              <vue-qr
                v-else
                :text="qrcode"
                :margin="0"
                colorDark="#14171f"
                colorLight="#ffffff"
                :size="200"
              />
            </div>
            <div v-if="!payError" class="intro">
              请打开{{ payWayName }}扫一扫完成付款
            </div>
          </div>

          <div class="action-col">
            <p class="poll-tip">
              {{ pollStopped ? "自动查询已暂停，如已完成付款请点击下方按钮核验结果。" : "支付完成后系统将自动核验并跳转，无需重复付款。" }}
            </p>
            <div class="btn-group">
              <el-button type="primary" :loading="checkingPay" :disabled="payLoading || Boolean(payError)" @click="checkPayResultManual">
                我已完成支付
              </el-button>
              <el-button :loading="payLoading" @click="handlePay">刷新二维码</el-button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import vueQr from "vue-qr";
import { payCallback, pay } from "@/api/pay.js";

defineOptions({ name: "ThirdPay" });

const MAX_POLL_COUNT = 24;

const route = useRoute();
const router = useRouter();

const qrcode = ref("");
const num = ref(0);
const payLoading = ref(false);
const checkingPay = ref(false);
const pollStopped = ref(false);
const payError = ref("");
let interval = null;

const payWayName = computed(() => {
  return route.query.paymentMethod === "ALIPAY" ? "支付宝" : "微信";
});

/** 格式化支付通道异常提示 */
function formatPayError(rawMessage) {
  const message = (rawMessage || "").trim();
  if (!message || message === "支付业务异常，请稍后重试") {
    return `${payWayName.value}支付暂不可用，请稍后重试或选择其他支付方式`;
  }
  return message;
}

/** 清理支付结果轮询定时器 */
function clearPayPoll() {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
}

/** 构造服务端支付状态核验参数（剥离前端通道参数） */
function buildCallbackParams() {
  const query = { ...route.query };
  delete query.paymentMethod;
  delete query.paymentClient;
  return query;
}

/** 发起第三方支付并获取扫码链接，成功后启动服务端结果轮询 */
function handlePay() {
  clearPayPoll();
  payLoading.value = true;
  payError.value = "";
  pollStopped.value = false;
  qrcode.value = "";
  pay(route.query, { skipMessage: true })
    .then((res) => {
      if (res.success && res.result) {
        qrcode.value = res.result;
        num.value = 0;
        interval = setInterval(callback, 5000);
        return;
      }
      payError.value = formatPayError(res.message);
      Message.error(payError.value);
    })
    .catch((err) => {
      payError.value = formatPayError(err?.message || err?.data?.message);
      Message.error(payError.value);
    })
    .finally(() => {
      payLoading.value = false;
    });
}

/** 定时轮询服务端支付状态，确认成功后再跳转支付结果页 */
function callback() {
  num.value += 1;
  if (num.value >= MAX_POLL_COUNT) {
    clearPayPoll();
    pollStopped.value = true;
  }
  payCallback(buildCallbackParams())
    .then((res) => {
      if (res && res.result) {
        clearPayPoll();
        router.push({ path: "/payDone", query: { orderType: route.query.orderType } });
      }
    })
    .catch(() => {
      // 单次轮询网络抖动不打断后续轮询或手动核验
    });
}

/**
 * 用户手动点击「我已完成支付」时，向服务端核验真实支付结果，不直接无校验跳转成功页
 */
function checkPayResultManual() {
  if (checkingPay.value) return;
  checkingPay.value = true;
  payCallback(buildCallbackParams())
    .then((res) => {
      if (res && res.result) {
        clearPayPoll();
        router.push({ path: "/payDone", query: { orderType: route.query.orderType } });
      } else {
        Message.info("暂未查询到支付成功记录，请完成扫码后稍候再试");
      }
    })
    .catch(() => {
      Message.error("查询支付状态失败，请稍后重试");
    })
    .finally(() => {
      checkingPay.value = false;
    });
}

onMounted(() => {
  handlePay();
});

onBeforeUnmount(() => {
  clearPayPoll();
});
</script>

<style scoped lang="scss">
.third-pay-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.pay-main {
  flex: 1;
  width: 1000px;
  max-width: calc(100% - 32px);
  margin: 24px auto 48px;
}

.wrapper-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 28px;
  background: #fff;
  border: 1px solid #eceef2;
  border-radius: 10px;
  margin-bottom: 16px;
}

.left-tips {
  margin: 0;
  color: #14171f;
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
}

.left-tips-time {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.head-right {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-shrink: 0;
}

.amount-label {
  color: #5a606c;
  font-size: 14px;
}

.price {
  font-size: 24px;
  font-weight: 700;
  color: $theme_color;
  font-variant-numeric: tabular-nums;
}

.pay-card {
  background: #fff;
  border: 1px solid #eceef2;
  border-radius: 10px;
  padding: 24px 28px 36px;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f3f5;
}

.pay-way {
  margin: 0;
  color: #14171f;
  font-size: 16px;
  font-weight: 600;
}

.back-pay-btn {
  border: none;
  background: transparent;
  padding: 2px 4px;
  font-family: inherit;
  font-size: 13px;
  color: #5a606c;
  cursor: pointer;
  border-radius: 3px;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.card-body {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  padding-top: 32px;
}

.qrcode-col {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.qrcode-box {
  width: 224px;
  height: 224px;
  padding: 12px;
  box-sizing: border-box;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qrcode-status {
  padding: 12px;
  text-align: center;
  color: #6b7280;
  font-size: 13px;
  line-height: 1.6;
}

.qrcode-status--error {
  color: $theme_color;
}

.qrcode-status-tip {
  margin: 8px 0 0;
  color: #5a606c;
  font-size: 12px;
}

.intro {
  width: 224px;
  margin-top: 12px;
  padding: 9px 12px;
  box-sizing: border-box;
  border-radius: 6px;
  background: color-mix(in srgb, #{$theme_color} 8%, #fff);
  color: $theme_color;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
}

.action-col {
  max-width: 340px;
}

.poll-tip {
  margin: 0 0 20px;
  color: #5a606c;
  font-size: 14px;
  line-height: 22px;
}

.btn-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

@media (max-width: 720px) {
  .wrapper-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .card-body {
    flex-direction: column;
    gap: 24px;
  }
}
</style>
