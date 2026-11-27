<template>
  <div class="search">
    <el-card shadow="never" v-loading="loading">
      <template #header>
        <div class="detail-header">
          <div class="detail-header-left">
            <span class="detail-title">报损单详情</span>
            <span v-if="detail.sn" class="detail-sn mgmt-tabular">{{ detail.sn }}</span>
            <el-tag
              v-if="detail.status"
              size="small"
              effect="light"
              :type="damageStatusTag(detail.status)"
            >
              {{ damageStatusText(detail.status) }}
            </el-tag>
          </div>
          <el-button @click="$router.back()">返回</el-button>
        </div>
      </template>

      <el-descriptions v-if="detail.id" :column="3" border class="detail-descriptions">
        <el-descriptions-item label="报损单号">
          <span class="mgmt-sn-primary">{{ detail.sn || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag
            v-if="detail.status"
            size="small"
            effect="light"
            :type="damageStatusTag(detail.status)"
          >
            {{ damageStatusText(detail.status) }}
          </el-tag>
          <span v-else class="mgmt-empty-dash">—</span>
        </el-descriptions-item>
        <el-descriptions-item label="报损日期">
          <span class="mgmt-time-text">{{ detail.damageDate || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="创建人">
          {{ detail.makerName || detail.createBy || "—" }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          <span class="mgmt-time-text">{{ detail.createTime || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="总数量">
          <span class="mgmt-num-text">{{ formatInteger(detail.totalQuantity ?? 0) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="审核人">
          {{ detail.auditorName || "—" }}
        </el-descriptions-item>
        <el-descriptions-item label="审核时间">
          <span class="mgmt-time-text">{{ detail.auditTime || "—" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="总金额">
          <span class="detail-amount-strong mgmt-tabular">¥{{ formatMoney(detail.totalAmount) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="3">
          {{ detail.remark || "—" }}
        </el-descriptions-item>
      </el-descriptions>

      <div class="detail-section-bar">
        <span class="detail-section-title">报损明细</span>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(items.length) }}</span> 条
        </span>
      </div>

      <el-table
        :data="items"
        row-key="id"
        border
        stripe
        empty-text="暂无报损明细"
        class="item-table"
        style="width: 100%"
      >
        <el-table-column prop="goodsName" label="商品名称" class-name="goods-name-col" min-width="260">
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.goodsName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="skuId" label="SKU ID" class-name="sku-id-col" min-width="195">
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row.skuId || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="报损数量" width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.quantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单价" width="120" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular">¥{{ formatMoney(row.unitPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="130" align="right">
          <template #default="{ row }">
            <span class="detail-amount-strong mgmt-tabular">¥{{ formatMoney(row.amount) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getDamageReportDetail, getDamageReportItems } from "@/api/procurement";
import { damageStatusText, damageStatusTag, formatMoney } from "../constants";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-damage-report-detail" });

const route = useRoute();

const loading = ref(false);
const detail = ref({});
const items = ref([]);

onMounted(() => {
  const id = route.query.id;
  if (!id) return;
  loading.value = true;
  Promise.all([getDamageReportDetail(id), getDamageReportItems(id)])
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
