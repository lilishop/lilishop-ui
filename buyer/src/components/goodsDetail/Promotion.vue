<template>
  <div>
    <div class="wrapper" v-if="type === 'goodsDetail'">
      <div class="wr-l">限时秒杀</div>
      <div class="count-down" v-if="end === ''" aria-live="polite">
        <span class="count-down-label">距结束</span>
        <span class="count-down-num">{{ hours }}</span>
        <span class="count-down-colon" aria-hidden="true">:</span>
        <span class="count-down-num">{{ minutes }}</span>
        <span class="count-down-colon" aria-hidden="true">:</span>
        <span class="count-down-num">{{ seconds }}</span>
      </div>
      <div v-else class="count-down-ended">{{ end }}</div>
    </div>
    <span v-else class="cart-promotion">
      <span v-if="end === ''">
        距活动结束：<span>{{ hours }}</span>:<span>{{ minutes }}</span>:<span>{{ seconds }}</span>
      </span>
      <span v-else>活动已结束</span>
    </span>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps({
  // 活动结束时间（时间戳或日期字符串）
  time: {
    default: 0,
  },
  // 区分详情页与购物车展示形态：goodsDetail / cart
  type: {
    default: "goodsDetail",
    type: String,
  },
});

const end = ref("");
const hours = ref("00");
const minutes = ref("00");
const seconds = ref("00");
let interval = null;

/** 清理倒计时定时器 */
function clearTimer() {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
}

/** 补零格式化为两位数字 */
function padTwo(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

/**
 * 计算剩余倒计时并刷新时分秒，结束后自动停止定时器
 * @param {number|string|Date} val 结束时间
 */
function countDown(val) {
  const endMs = new Date(val).getTime();
  if (!Number.isFinite(endMs)) {
    end.value = "活动已结束";
    clearTimer();
    return;
  }
  const leftSec = Math.floor((endMs - Date.now()) / 1000);
  if (leftSec <= 0) {
    hours.value = "00";
    minutes.value = "00";
    seconds.value = "00";
    end.value = "活动已结束";
    clearTimer();
    return;
  }
  end.value = "";
  const h = Math.floor(leftSec / 3600);
  const m = Math.floor((leftSec % 3600) / 60);
  const s = leftSec % 60;
  hours.value = padTwo(h);
  minutes.value = padTwo(m);
  seconds.value = padTwo(s);
}

/** 启动倒计时：先同步计算一次，避免首秒空白闪烁 */
function startTimer() {
  clearTimer();
  countDown(props.time);
  if (end.value) return;
  interval = setInterval(() => {
    countDown(props.time);
  }, 1000);
}

watch(
  () => props.time,
  () => {
    startTimer();
  }
);

onMounted(() => {
  startTimer();
});

onBeforeUnmount(() => {
  clearTimer();
});
</script>

<style scoped lang="scss">
.cart-promotion {
  font-size: 12px;
  color: #6b7280;
  margin-left: 8px;
  font-variant-numeric: tabular-nums;
}

.wrapper {
  background: $theme_color;
  height: 38px;
  color: #fff;
  padding: 0 20px;
  border-radius: 6px 6px 0 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
}

.wr-l {
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.5px;
  line-height: 1;
}

.count-down-ended {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
}

.count-down {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  line-height: 1;
  font-variant-numeric: tabular-nums;

  .count-down-label {
    flex-shrink: 0;
    margin-right: 2px;
    color: rgba(255, 255, 255, 0.9);
    white-space: nowrap;
  }

  .count-down-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    height: 22px;
    padding: 0 4px;
    background-color: #171a26;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    line-height: 1;
    border-radius: 4px;
    box-sizing: border-box;
  }

  .count-down-colon {
    font-weight: 700;
    font-size: 13px;
    line-height: 1;
    color: rgba(255, 255, 255, 0.9);
  }
}
</style>
