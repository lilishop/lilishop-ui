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
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="单据编号">
              <el-input
                v-model="searchForm.orderSn"
                placeholder="请输入单据编号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="商品名称">
              <el-input
                v-model="searchForm.goodsName"
                placeholder="请输入商品名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="状态">
              <el-select
                v-model="searchForm.status"
                placeholder="全部状态"
                clearable
                style="width: 100%"
              >
                <el-option v-for="(label, value) in PROCUREMENT_STATUS" :key="value" :label="label" :value="value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="6" class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="table-summary-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条采购单
        </span>
      </div>

      <el-table
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无采购单数据"
        style="width: 100%"
      >
        <el-table-column prop="orderSn" label="采购单号" min-width="195" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-sn-primary">{{ row.orderSn || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺" width="126" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.storeName">{{ row.storeName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" width="76" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.totalQuantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="106" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">¥{{ formatMoney(row.totalAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="procurementStatusTag(row.status)"
            >
              {{ procurementStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="时间信息" width="206">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">创建</span>{{ row.createTime || "—" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">审核</span>{{ row.auditTime || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="auditorName" label="审核人" width="96" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.auditorName">{{ row.auditorName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="76" align="center" fixed="right">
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
import { onMounted } from "vue";
import { useTable } from "@/utils/useTable";
import { useRoute, useRouter } from "vue-router";
import { getProcurementOrderPage } from "@/api/procurement";
import { PROCUREMENT_STATUS, procurementStatusText, procurementStatusTag, formatMoney } from "../constants";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-procurement-order-list" });

const route = useRoute();
const router = useRouter();

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getProcurementOrderPage,
  { pageSize: 10, immediate: false, form: { orderSn: "", goodsName: "", status: "" } }
);

function handleReset() {
  resetSearch();
}

onMounted(() => {
  const status = route.query.status;
  if (status) {
    searchForm.status = status;
  }
  getDataList();
});

function goDetail(row) {
  router.push({ name: "manager-procurement-order-detail", query: { id: row.id } });
}
</script>

<style lang="scss" scoped>
.table-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}
</style>
