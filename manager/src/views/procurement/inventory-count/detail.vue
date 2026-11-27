<template>
  <div class="search">
    <el-card shadow="never">
      <template #header>
        <div class="detail-header">
          <div class="detail-header-left">
            <span class="detail-title">盘点单明细</span>
            <span v-if="sn" class="detail-sn mgmt-tabular">{{ sn }}</span>
            <span class="mgmt-total-count">
              共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条明细
            </span>
          </div>
          <div class="detail-header-actions">
            <el-button type="primary" :loading="exporting" @click="handleExport">导出 Excel</el-button>
            <el-button @click="$router.back()">返回</el-button>
          </div>
        </div>
      </template>

      <el-table
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无盘点明细"
        class="item-table"
        style="width: 100%"
      >
        <el-table-column prop="goodsName" label="商品名称" class-name="goods-name-col" min-width="260">
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.goodsName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="skuName" label="规格" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.skuName">{{ row.skuName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="skuId" label="SKU ID" class-name="sku-id-col" min-width="200">
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row.skuId || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="库存数量" width="120" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.quantity ?? 0) }}</span>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute } from "vue-router";
import { getInventoryCountItemsPage, exportInventoryCountItems } from "@/api/procurement";
import { downloadBlob } from "@/utils/downloadBlob";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-inventory-count-detail" });

const route = useRoute();

const loading = ref(false);
const exporting = ref(false);
const data = ref([]);
const total = ref(0);
const sn = ref("");
const searchForm = reactive({ pageNumber: 1, pageSize: 20 });

onMounted(() => {
  sn.value = route.query.sn || "";
  getDataList();
});

function getDataList() {
  const id = route.query.id;
  if (!id) return;
  loading.value = true;
  getInventoryCountItemsPage(id, searchForm)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function handleExport() {
  const id = route.query.id;
  if (!id) return;
  exporting.value = true;
  exportInventoryCountItems(id)
    .then((blob) => {
      downloadBlob(blob, `盘点单_${sn.value || id}.xlsx`);
    })
    .finally(() => {
      exporting.value = false;
    });
}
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
  gap: 12px;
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

.detail-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.item-table :deep(.sku-id-col .cell),
.item-table :deep(.goods-name-col .cell) {
  white-space: normal;
  word-break: break-all;
  line-height: 1.45;
}
</style>
