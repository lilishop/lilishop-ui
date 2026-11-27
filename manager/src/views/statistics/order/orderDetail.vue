<template>
  <div class="expand-detail">
    <div class="expand-section-title">订单详情</div>
    <div class="meta-grid">
      <div class="meta-item">
        <span class="meta-label">订单来源</span>
        <span class="meta-value">{{ $filters.clientTypeWay(res.clientType) || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">订单状态</span>
        <span class="meta-value">{{ orderStatusList[res.orderStatus] || res.orderStatus || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">付款状态</span>
        <span class="meta-value">
          {{ res.payStatus === "UNPAID" ? "未付款" : res.payStatus === "PAID" ? "已付款" : "—" }}
        </span>
      </div>
      <div class="meta-item">
        <span class="meta-label">支付方式</span>
        <span class="meta-value">{{ paymentMethodText(res.paymentMethod) }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">支付时间</span>
        <span class="meta-value mgmt-tabular">{{ res.paymentTime || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">创建时间</span>
        <span class="meta-value mgmt-tabular">{{ res.createTime || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">用户名</span>
        <span class="meta-value">{{ res.memberName || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">店铺名称</span>
        <span class="meta-value">{{ res.storeName || "—" }}</span>
      </div>
    </div>

    <div class="expand-section-title mt-section">商品详情</div>
    <div class="goods-list">
      <div
        class="goods-row"
        v-for="(item, index) in res.orderItems || []"
        :key="index"
        @click="handleClickGoods(item.goodsId)"
      >
        <el-image v-if="item.image" class="goods-thumb" :src="item.image" fit="cover" />
        <div v-else class="goods-thumb-empty">无图</div>
        <div class="goods-info">
          <div class="goods-name">{{ item.name || "—" }}</div>
          <div class="goods-sub mgmt-tabular">数量：×{{ item.num || 0 }}</div>
        </div>
        <div class="goods-price mgmt-tabular">
          {{ $filters.unitPrice(item.flowPrice ?? res.flowPrice, "￥") }}
        </div>
      </div>
    </div>

    <div class="summary-bar">
      <span class="summary-label">订单总额</span>
      <span class="summary-price mgmt-tabular">{{ $filters.unitPrice(res.flowPrice, "￥") }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

defineProps(["res"]);

// 订单状态
const orderStatusList = ref({
  UNDELIVERED: "待发货",
  UNPAID: "未付款",
  PAID: "已付款",
  DELIVERED: "已发货",
  CANCELLED: "已关闭",
  COMPLETED: "已完成",
  TAKE: "已完成",
});

function paymentMethodText(method) {
  const map = {
    WECHAT: "微信支付",
    ALIPAY: "支付宝",
    WALLET: "余额支付",
    BANK_TRANSFER: "银行转账",
    ONLINE: "在线支付",
  };
  return map[method] || "—";
}

function handleClickGoods(id) {
  if (!id) return;
  router.push({
    query: { id },
    path: "/goods/goods-info/goodsDetail",
  });
}
</script>

<style lang="scss" scoped>
.expand-detail {
  padding: 14px 20px;
  background: #f8fafc;
  border-radius: 6px;
}

.expand-section-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin-bottom: 10px;

  &.mt-section {
    margin-top: 16px;
  }
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px 16px;
  padding: 12px 14px;
  background: #ffffff;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  min-width: 0;
}

.meta-label {
  color: var(--el-text-color-secondary);
  flex-shrink: 0;
}

.meta-value {
  color: var(--el-text-color-primary);
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.goods-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.goods-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--el-color-primary-light-5);
  }
}

.goods-thumb {
  width: 52px;
  height: 52px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid var(--el-border-color-lighter);
}

.goods-thumb-empty {
  width: 52px;
  height: 52px;
  border-radius: 4px;
  flex-shrink: 0;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-placeholder);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.goods-info {
  flex: 1;
  min-width: 0;
}

.goods-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);
  margin-bottom: 4px;
}

.goods-sub {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.goods-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  flex-shrink: 0;
}

.summary-bar {
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 10px;
  margin-top: 12px;
}

.summary-label {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.summary-price {
  font-size: 18px;
  font-weight: 700;
  color: $theme_color;
}
</style>
