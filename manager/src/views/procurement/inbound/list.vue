<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        :model="searchForm"
        label-width="72px"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="10" :lg="8">
            <el-form-item label="入库单号">
              <el-input
                v-model="searchForm.inboundSn"
                placeholder="请输入入库单号"
                clearable
                @clear="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="14" :lg="16" class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="table-summary-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条入库单
        </span>
      </div>

      <el-table
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无入库单数据"
        style="width: 100%"
      >
        <el-table-column prop="inboundSn" label="入库单号" min-width="210" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-sn-primary">{{ row.inboundSn || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeId" label="店铺ID" min-width="175" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.storeId" class="mgmt-num-text is-muted">{{ row.storeId }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="已入库" width="92" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.confirmedQuantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="成本" width="116" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">¥{{ formatMoney(row.totalCost) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="operatorName" label="操作人" width="116" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.operatorName">{{ row.operatorName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="入库时间" width="170" align="center">
          <template #default="{ row }">
            <span v-if="row && row.inboundTime" class="mgmt-time-text">{{ row.inboundTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80" align="center" fixed="right">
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
import { getProcurementInboundPage } from "@/api/procurement";
import { formatMoney } from "../constants";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-procurement-inbound-list" });

const router = useRouter();

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getProcurementInboundPage,
  { pageSize: 10, form: { inboundSn: "" } }
);

function goDetail(row) {
  router.push({ name: "manager-procurement-inbound-detail", query: { id: row.id } });
}
</script>

<style lang="scss" scoped>
.table-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}
</style>
