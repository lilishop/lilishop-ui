<template>
  <div class="expand-detail">
    <div class="expand-section-title">售后详情</div>
    <div class="meta-grid">
      <div class="meta-item">
        <span class="meta-label">售后类型</span>
        <span class="meta-value">{{ serviceTypeList[res.serviceType] || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">售后状态</span>
        <span class="meta-value">{{ serviceStatusList[res.serviceStatus] || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">退款时间</span>
        <span class="meta-value mgmt-tabular">
          {{ res.refundTime ? $filters.unixToDate(new Date(res.refundTime).getTime() / 1000) : "—" }}
        </span>
      </div>
      <div class="meta-item">
        <span class="meta-label">申请退款金额</span>
        <span class="meta-value mgmt-tabular is-accent">
          {{ $filters.unitPrice(res.applyRefundPrice || 0, "￥") }}
        </span>
      </div>
      <div class="meta-item">
        <span class="meta-label">用户名</span>
        <span class="meta-value">{{ res.memberName || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">店铺名称</span>
        <span class="meta-value">{{ res.storeName || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">创建时间</span>
        <span class="meta-value mgmt-tabular">{{ res.createTime || "—" }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">申请原因</span>
        <span class="meta-value" :title="res.reason">{{ res.reason || "—" }}</span>
      </div>
      <div class="meta-item is-full" v-if="res.auditRemark">
        <span class="meta-label">商家备注</span>
        <span class="meta-value">{{ res.auditRemark }}</span>
      </div>
    </div>

    <div class="expand-section-title mt-section">商品详情</div>
    <div class="goods-row" @click="handleClickGoods(res.goodsId)">
      <el-image v-if="res.goodsImage" class="goods-thumb" :src="res.goodsImage" fit="cover" />
      <div v-else class="goods-thumb-empty">无图</div>
      <div class="goods-info">
        <div class="goods-name">{{ res.goodsName || "—" }}</div>
        <div class="goods-sub mgmt-tabular">数量：×{{ res.num || 0 }}</div>
      </div>
      <div class="goods-price mgmt-tabular">
        {{ $filters.unitPrice(res.flowPrice || 0, "￥") }}
      </div>
    </div>

    <div class="summary-bar">
      <span class="summary-label">实际退款金额</span>
      <span class="summary-price mgmt-tabular">{{ $filters.unitPrice(res.flowPrice || 0, "￥") }}</span>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";

defineProps(["res"]);

const router = useRouter();

// 售后类型
const serviceTypeList = reactive({
  CANCEL: "取消",
  RETURN_GOODS: "退货",
  EXCHANGE_GOODS: "换货",
  RETURN_MONEY: "退款",
});
const serviceStatusList = reactive({
  APPLY: "申请售后",
  PASS: "通过售后",
  REFUSE: "拒绝售后",
  BUYER_RETURN: "买家退货，待卖家收货",
  SELLER_RE_DELIVERY: "商家换货/补发",
  SELLER_CONFIRM: "卖家确认收货",
  SELLER_TERMINATION: "卖家终止售后",
  BUYER_CONFIRM: "买家确认收货",
  BUYER_CANCEL: "买家取消售后",
  WAIT_REFUND: "等待平台退款",
  COMPLETE: "完成售后",
});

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

  &.is-full {
    grid-column: 1 / -1;
  }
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

  &.is-accent {
    color: $theme_color;
  }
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
