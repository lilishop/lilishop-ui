<template>
  <div class="search">
    <el-card shadow="never" v-loading="loading">
      <template #header>
        <div class="detail-header">
          <div class="detail-header-left">
            <span class="detail-title">入库单详情</span>
            <span v-if="detail.inboundSn" class="detail-sn mgmt-tabular">{{ detail.inboundSn }}</span>
          </div>
          <el-button @click="$router.back()">返回</el-button>
        </div>
      </template>

      <el-descriptions v-if="detail.id" :column="3" border>
        <el-descriptions-item label="入库单号">
          <span class="mgmt-sn-primary">{{ detail.inboundSn || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="采购单ID">
          <el-button
            v-if="detail.procurementOrderId"
            link
            type="primary"
            class="mgmt-action-link mgmt-tabular"
            @click="goPurchaseOrder(detail.procurementOrderId)"
          >
            {{ detail.procurementOrderId }}
          </el-button>
          <span v-else class="mgmt-empty-dash">—</span>
        </el-descriptions-item>
        <el-descriptions-item label="操作人">
          {{ detail.operatorName || "—" }}
        </el-descriptions-item>
        <el-descriptions-item label="本次入库数量">
          <span class="mgmt-num-text">{{ formatInteger(totalInboundQuantity) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="入库成本">
          <span class="detail-amount-strong mgmt-tabular">¥{{ formatMoney(detail.totalCost) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="入库时间">
          <span class="mgmt-time-text">{{ detail.inboundTime || "—" }}</span>
        </el-descriptions-item>
      </el-descriptions>

      <div class="detail-section-bar">
        <span class="detail-section-title">入库明细</span>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(items.length) }}</span> 条
        </span>
      </div>

      <el-table
        :data="items"
        row-key="id"
        border
        stripe
        empty-text="暂无入库明细"
        class="item-table"
        style="width: 100%"
      >
        <el-table-column prop="goodsName" label="商品名称" class-name="goods-name-col" min-width="280">
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.goodsName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="skuId" label="SKU ID" class-name="sku-id-col" min-width="220">
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row.skuId || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="入库数量" width="120" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.inboundQuantity ?? 0) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getProcurementInboundDetail, getProcurementInboundItems } from "@/api/procurement";
import { formatMoney } from "../constants";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-procurement-inbound-detail" });

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const detail = ref({});
const items = ref([]);

const totalInboundQuantity = computed(() => {
  return (items.value || []).reduce(
    (sum, item) => sum + (Number(item.inboundQuantity) || 0),
    0
  );
});

function goPurchaseOrder(id) {
  router.push({ name: "manager-procurement-order-detail", query: { id } });
}

onMounted(() => {
  const id = route.query.id;
  if (!id) return;
  loading.value = true;
  Promise.all([getProcurementInboundDetail(id), getProcurementInboundItems(id)])
    .then(([detailRes, itemsRes]) => {
      if (detailRes && detailRes.success) detail.value = detailRes.result || {};
      if (itemsRes && itemsRes.success) items.value = itemsRes.result || [];
    })
    .finally(() => {
      loading.value = false;
    });
});
</script>

<style lang="scss" scoped>
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.detail-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.detail-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.detail-sn {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.detail-amount-strong {
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.detail-section-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 18px 0 10px;
}

.detail-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.item-table :deep(.sku-id-col .cell),
.item-table :deep(.goods-name-col .cell) {
  white-space: normal;
  word-break: break-all;
  line-height: 1.45;
}
</style>
