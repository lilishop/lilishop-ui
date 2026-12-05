<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form label-width="76px" @submit.prevent @keyup.enter="handleSearch">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="客户ID">
              <el-input v-model="searchForm.memberId" placeholder="请输入客户ID" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="会员名称">
              <el-input v-model="searchForm.memberName" placeholder="请输入会员名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="16" :lg="8" :xl="8">
            <el-form-item label="日期范围">
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="8" :lg="4" :xl="6">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <el-button type="primary" @click="handleExport">导出</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无钱包流水明细" style="width: 100%">
        <el-table-column label="会员信息" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary">{{ row.memberName || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">ID: {{ row.memberId || "-" }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="变动金额" width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" :class="walletMoneyClass(row.money)">
              {{ formatSignedMoney(row.money) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="业务类型" width="140" align="center">
          <template #default="{ row }">
            <el-tag v-if="row && row.serviceType" size="small" type="info">{{ row.serviceType }}</el-tag>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>
        <el-table-column prop="detail" label="明细" min-width="240" show-overflow-tooltip />
        <el-table-column label="时间" width="175" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="handleSearch"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useTable } from "@/utils/useTable";
import * as API_Finance from "@/api/finance";
import { getRequest } from "@/libs/axios";
import { downloadBlob } from "@/utils/downloadBlob";
import { formatInteger, formatMoney } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "finance-wallet-log" });

const dateRange = ref([]);
const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  (p) => getRequest("/wallet/log", p),
  {
    pageSize: 20,
    form: { memberId: "", memberName: "" },
    beforeRequest: (p) => {
      const params = { ...p };
      if (dateRange.value?.length === 2) {
        params.startDate = dateRange.value[0];
        params.endDate = dateRange.value[1];
      }
      return params;
    },
  }
);

function walletMoneyClass(val) {
  const num = Number(val || 0);
  if (num > 0) return "mgmt-money-in";
  if (num < 0) return "mgmt-money-out";
  return "mgmt-money-muted";
}

function formatSignedMoney(val) {
  const num = Number(val || 0);
  if (num > 0) return `+¥${formatMoney(num)}`;
  if (num < 0) return `-¥${formatMoney(Math.abs(num))}`;
  return `¥${formatMoney(0)}`;
}

function handleReset() {
  dateRange.value = [];
  searchForm.memberId = "";
  searchForm.memberName = "";
  resetSearch();
}

function handleExport() {
  const params = {
    memberId: searchForm.memberId || undefined,
    memberName: searchForm.memberName || undefined,
  };
  if (dateRange.value?.length === 2) {
    params.startDate = dateRange.value[0];
    params.endDate = dateRange.value[1];
  }
  API_Finance.exportWalletLog(params).then((blob) => {
    downloadBlob(blob, "钱包流水.xlsx");
  });
}
</script>
