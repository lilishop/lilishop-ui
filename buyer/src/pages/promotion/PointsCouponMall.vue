<!-- 积分商城兑换平台优惠券。作者 Bulbasaur，2026-11-14。 -->
<template>
  <section class="coupon-mall" v-loading="loading">
    <div class="toolbar">
      <p v-if="balance !== null" class="toolbar-balance">
        当前可用积分：<strong class="balance">{{ formatCount(balance) }}</strong>
      </p>
      <p v-else class="toolbar-hint">登录后可使用积分兑换平台优惠券</p>
      <router-link to="/home/Coupons" class="toolbar-link">查看我的优惠券 ›</router-link>
    </div>

    <div v-if="failed" class="state-box">
      <p class="state-text">积分兑券列表加载失败，请稍后重试</p>
      <button type="button" class="state-btn" @click="load">重新加载</button>
    </div>

    <template v-else>
      <div v-if="!loading && !rows.length" class="state-box">
        <el-empty description="暂无可兑换优惠券" />
      </div>

      <div v-else class="coupon-grid">
        <article v-for="item in rows" :key="item.id" class="pc-card">
          <div class="pc-card-top">
            <div class="pc-amount">
              <template v-if="item.couponType === 'DISCOUNT'">
                <span class="amount-num">{{ formatDiscount(item.couponDiscount) }}</span>
                <span class="amount-unit">折</span>
              </template>
              <template v-else>
                <span class="amount-symbol">¥</span>
                <span class="amount-num">{{ formatPrice(item.price) }}</span>
              </template>
            </div>
            <span class="pc-threshold">{{ thresholdText(item) }}</span>
          </div>

          <h3 class="pc-title" :title="item.couponName || item.name">
            {{ item.couponName || item.name }}
          </h3>

          <div class="pc-meta-list">
            <p class="pc-meta">适用范围：{{ scopeText(item.scopeType) }}</p>
            <p class="pc-meta">{{ expireText(item) }}</p>
            <p v-if="item.description" class="pc-desc" :title="item.description">
              {{ item.description }}
            </p>
          </div>

          <div class="pc-foot">
            <div class="pc-stock-row">
              <span>剩余 {{ formatCount(item.remaining) }} 张</span>
              <span class="dot" aria-hidden="true">·</span>
              <span>每人限兑 {{ item.memberLimit }} 次</span>
            </div>
            <button
              type="button"
              class="pc-exchange-btn"
              :disabled="!!busy || item.remaining === 0"
              @click="exchange(item)"
            >
              {{
                item.remaining === 0
                  ? "已兑完"
                  : busy === item.id
                    ? "兑换中..."
                    : `${formatCount(item.points)} 积分兑换`
              }}
            </button>
          </div>
        </article>
      </div>
    </template>

    <el-pagination
      v-if="total > 12 || pageNumber > 1"
      class="pagination"
      v-model:current-page="pageNumber"
      :page-size="12"
      :total="total"
      layout="total, prev, pager, next"
      @current-change="load"
    />
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { v4 as uuid } from "uuid";
import Storage from "@/plugins/storage";
import { getMemberMsg } from "@/api/login";
import { listPointsCoupons, exchangePointsCoupon } from "@/api/pointsCoupon";

const emit = defineEmits(["exchanged"]);

const rows = ref([]);
const pageNumber = ref(1);
const total = ref(0);
const loading = ref(false);
const failed = ref(false);
const busy = ref("");
const balance = ref(null);
let version = 0;
let alive = true;

/** 账户标识用于隔离异步结果和重试请求号。 */
function account() {
  try {
    return String(JSON.parse(Storage.getItem("userInfo") || "{}").id || "");
  } catch {
    return "";
  }
}

/** 格式化千分位整数 */
function formatCount(val) {
  const num = Number(val);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/** 格式化券面额：整元不显示 .00 */
function formatPrice(val) {
  const num = Number(val);
  if (Number.isNaN(num)) return "0";
  return Number.isInteger(num)
    ? num.toLocaleString("zh-CN")
    : num.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 格式化折扣数值 */
function formatDiscount(val) {
  const num = Number(val);
  if (Number.isNaN(num)) return "0";
  return String(Number(num.toFixed(1)));
}

/** 格式化使用门槛文案 */
function thresholdText(item) {
  const t = Number(item?.consumeThreshold);
  if (!t || Number.isNaN(t)) return "无使用门槛";
  return `满 ${Number.isInteger(t) ? t : t.toFixed(2)} 元可用`;
}

/** 格式化有效期文案 */
function expireText(item) {
  if (item.rangeDayType === "DYNAMICTIME") {
    return `有效期：领取当日起 ${item.effectiveDays} 天内有效`;
  }
  const end = String(item.couponEndTime || "").split(" ")[0];
  return end ? `有效期至：${end}` : "有效期内可用";
}

/** 分页加载可兑换活动，旧请求或切换账户后的响应不写入页面。 */
async function load() {
  const current = ++version;
  const owner = account();
  loading.value = true;
  failed.value = false;
  try {
    const res = await listPointsCoupons({ pageNumber: pageNumber.value, pageSize: 12 });
    if (!alive || current !== version || owner !== account()) return;
    if (!res.success) throw new Error(res.message);
    rows.value = res.result.records || [];
    total.value = res.result.total || 0;
  } catch {
    if (alive && current === version && owner === account()) {
      rows.value = [];
      total.value = 0;
      failed.value = true;
    }
  } finally {
    if (alive && current === version) loading.value = false;
  }
}

/** 展示券模板限定的适用范围，具体可用商品由结算服务校验。 */
function scopeText(type) {
  return (
    {
      ALL: "全品类通用",
      PORTION_GOODS: "指定商品",
      PORTION_GOODS_CATEGORY: "指定商品分类",
      PORTION_SHOP_CATEGORY: "指定店铺分类",
    }[type] || "以优惠券规则为准"
  );
}

/** 读取服务端当前余额，切换账户时不回写旧会员数据。 */
async function refreshBalance() {
  const owner = account();
  balance.value = null;
  if (!owner) return;
  try {
    const res = await getMemberMsg();
    if (alive && owner === account() && res.success) {
      balance.value = res.result.point || 0;
    }
  } catch {
    /* 余额不可用时仍由兑换接口校验。 */
  }
}

/** 确认积分后兑换；不确定结果保留 sessionStorage 请求号，刷新或重试也不会再次扣款。 */
async function exchange(item) {
  if (busy.value) return;
  const owner = account();
  if (!owner) return ElMessage.warning("请先登录后兑换");
  busy.value = item.id;
  try {
    await ElMessageBox.confirm(
      `确认消耗 ${formatCount(item.points)} 积分兑换“${item.couponName || item.name}”一张？兑换成功后不支持主动退兑。`,
      "积分兑券"
    );
    if (owner !== account()) return;
    const key = `points-coupon:${owner}:${item.id}`;
    let pending = JSON.parse(sessionStorage.getItem(key) || "null");
    if (!pending) {
      pending = { requestId: uuid(), points: item.points };
      sessionStorage.setItem(key, JSON.stringify(pending));
    }
    const res = await exchangePointsCoupon(item.id, pending);
    if (!alive || owner !== account()) return;
    if (res.success) {
      sessionStorage.removeItem(key);
      ElMessage.success("兑换成功，已放入我的优惠券");
      await Promise.all([load(), refreshBalance()]);
      emit("exchanged");
    } else {
      sessionStorage.removeItem(key);
      ElMessage.warning(res.message || "兑换失败，请重试");
      await load();
    }
  } catch (error) {
    // 服务端明确拒绝可结束本请求；超时或网络失败保留请求号，下一次先查询原结果。
    if (error?.response?.data?.success === false && owner === account()) {
      sessionStorage.removeItem(`points-coupon:${owner}:${item.id}`);
    }
  } finally {
    if (alive) busy.value = "";
  }
}

onMounted(() => {
  load();
  refreshBalance();
});

onBeforeUnmount(() => {
  alive = false;
  version++;
});
</script>

<style scoped lang="scss">
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.coupon-mall {
  padding-top: 16px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 13px;
}

.toolbar-balance,
.toolbar-hint {
  margin: 0;
  color: #4b5563;
  font-variant-numeric: tabular-nums;
}

.balance {
  color: $theme_color;
  font-size: 16px;
  font-weight: 700;
}

.toolbar-link {
  color: #4b5563;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.state-box {
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  .state-text {
    margin: 0;
    color: #4b5563;
    font-size: 14px;
  }

  .state-btn {
    height: 34px;
    padding: 0 18px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    color: #171a26;
    font-family: inherit;
    font-size: 13px;
    cursor: pointer;

    &:hover {
      border-color: $theme_color;
      color: $theme_color;
    }
  }
}

.coupon-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.pc-card {
  display: flex;
  flex-direction: column;
  padding: 18px 20px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: color-mix(in srgb, #{$theme_color} 35%, #eef0f3);
  }
}

.pc-card-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-variant-numeric: tabular-nums;
}

.pc-amount {
  display: inline-flex;
  align-items: baseline;
  color: $theme_color;
  line-height: 1;
}

.amount-symbol {
  font-size: 15px;
  font-weight: 600;
  margin-right: 1px;
}

.amount-num {
  font-size: 30px;
  font-weight: 700;
}

.amount-unit {
  font-size: 14px;
  font-weight: 600;
  margin-left: 2px;
}

.pc-threshold {
  color: #4b5563;
  font-size: 13px;
  font-weight: 500;
}

.pc-title {
  margin: 12px 0 8px;
  color: #171a26;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pc-meta-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 14px;
}

.pc-meta,
.pc-desc {
  margin: 0;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
}

.pc-desc {
  color: #8c929f;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pc-foot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #f3f4f6;
}

.pc-stock-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  color: #6b7280;
  font-size: 12px;
  font-variant-numeric: tabular-nums;

  .dot {
    color: #d1d5db;
  }
}

.pc-exchange-btn {
  width: 100%;
  height: 36px;
  border: none;
  border-radius: 6px;
  background: $theme_color;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background: $theme_hover;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  &:disabled {
    background: #e5e7eb;
    color: #8c929f;
    cursor: not-allowed;
  }
}

.pagination {
  margin-top: 20px;
  justify-content: flex-end;
}

@media (prefers-reduced-motion: reduce) {
  .toolbar-link,
  .pc-card,
  .pc-exchange-btn {
    transition: none;
  }
}
</style>
