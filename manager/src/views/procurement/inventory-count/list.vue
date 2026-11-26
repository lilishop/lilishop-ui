<template>
  <div class="search">
    <el-card shadow="never">
      <div class="table-summary-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条盘点单
        </span>
      </div>

      <el-table
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无盘点单数据"
        style="width: 100%"
      >
        <el-table-column prop="sn" label="盘点单号" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-sn-primary">{{ row.sn || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeId" label="店铺ID" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.storeId" class="mgmt-num-text is-muted">{{ row.storeId }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="商品数" width="96" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.itemTotal ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="makerName" label="制单人" width="130" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.makerName">{{ row.makerName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="盘点时间" width="176" align="center">
          <template #default="{ row }">
            <span v-if="row && row.countTime" class="mgmt-time-text">{{ row.countTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="84" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="goDetail(row)">详情</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50, 100]"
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
import { useTable } from "@/utils/useTable";
import { useRouter } from "vue-router";
import { getInventoryCountPage } from "@/api/procurement";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-inventory-count-list" });

const router = useRouter();

const { loading, data, total, searchForm, getDataList } = useTable(
  getInventoryCountPage,
  { pageSize: 10 }
);

function goDetail(row) {
  router.push({ name: "manager-inventory-count-detail", query: { id: row.id, sn: row.sn } });
}
</script>

<style lang="scss" scoped>
.table-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}
</style>
