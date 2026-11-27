<template>
  <div class="search">
    <el-card shadow="never" v-loading="loading">
      <template #header>
        <div class="detail-header">
          <div class="detail-header-left">
            <span class="detail-title">采购单详情</span>
            <span v-if="detail.orderSn" class="detail-sn mgmt-tabular">{{ detail.orderSn }}</span>
            <el-tag
              v-if="detail.status"
              size="small"
              effect="light"
              :type="procurementStatusTag(detail.status)"
            >
              {{ procurementStatusText(detail.status) }}
            </el-tag>
          </div>
          <el-button @click="$router.back()">返回</el-button>
        </div>
      </template>

      <el-descriptions v-if="detail.id" :column="3" border>
        <el-descriptions-item label="采购单号">
          <span class="mgmt-sn-primary">{{ detail.orderSn || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="店铺">
          {{ detail.storeName || "—" }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag
            v-if="detail.status"
            size="small"
            effect="light"
            :type="procurementStatusTag(detail.status)"
          >
            {{ procurementStatusText(detail.status) }}
          </el-tag>
          <span v-else class="mgmt-empty-dash">—</span>
        </el-descriptions-item>
        <el-descriptions-item label="制单人">
          {{ detail.makerName || "—" }}
        </el-descriptions-item>
        <el-descriptions-item label="审核人">
          {{ detail.auditorName || "—" }}
        </el-descriptions-item>
        <el-descriptions-item label="审核时间">
          <span class="mgmt-time-text">{{ detail.auditTime || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="总数量">
          <span class="mgmt-num-text">{{ formatInteger(detail.totalQuantity ?? 0) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="总金额">
          <span class="detail-amount-strong mgmt-tabular">¥{{ formatMoney(detail.totalAmount) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="出入库原因">
          {{ stockReasonText }}
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="3">
          {{ detail.remark || "—" }}
        </el-descriptions-item>
      </el-descriptions>

      <div class="detail-section-bar">
        <span class="detail-section-title">采购明细</span>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger((detail.items || []).length) }}</span> 条
        </span>
      </div>

      <el-table
        :data="detail.items || []"
        row-key="id"
        border
        stripe
        empty-text="暂无采购明细"
        class="item-table"
        style="width: 100%"
      >
        <el-table-column prop="goodsName" label="商品名称" class-name="goods-name-col" min-width="240">
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.goodsName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="skuId" label="SKU ID" class-name="sku-id-col" min-width="195">
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row.skuId || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购数量" width="96" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.quantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="已入库" width="90" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.receivedQuantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="含税单价" width="115" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular">¥{{ formatMoney(row.unitPriceWithTax) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="含税小计" width="120" align="right">
          <template #default="{ row }">
            <span class="detail-amount-strong mgmt-tabular">¥{{ formatMoney(row.subtotalWithTax) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getProcurementOrderDetail, getStockReasonPage } from "@/api/procurement";
import { procurementStatusText, procurementStatusTag, formatMoney } from "../constants";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-procurement-order-detail" });

const route = useRoute();

const loading = ref(false);
const detail = ref({});
const reasonOptions = ref([]);

const stockReasonText = computed(() => {
  const reason = reasonOptions.value.find((item) => item.id === detail.value.stockReasonId);
  return reason ? reason.reason : "—";
});

onMounted(() => {
  const id = route.query.id;
  loading.value = true;
  const tasks = [
    getStockReasonPage({ category: "INBOUND", pageNumber: 1, pageSize: 100 }).then((res) => {
      if (res && res.success) {
        reasonOptions.value = res.result.records || [];
      }
    }),
  ];
  if (id) {
    tasks.push(
      getProcurementOrderDetail(id).then((res) => {
        if (res && res.success) detail.value = res.result || {};
      })
    );
  }
  Promise.all(tasks).finally(() => {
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
