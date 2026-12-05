<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form label-width="76px" @submit.prevent @keyup.enter="handleSearch">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="8" :xl="6">
            <el-form-item label="订单号">
              <el-input v-model="searchForm.orderSn" clearable placeholder="请输入订单号" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="16" :xl="18">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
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

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无退款流水" style="width: 100%">
        <el-table-column label="售后单号" min-width="190" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.afterSaleNo || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单号" min-width="190" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.orderSn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="退款金额" width="130" align="right">
          <template #default="{ row }">
            <span :class="Number(row.totalAmount || 0) > 0 ? 'mgmt-money-out' : 'mgmt-money-muted'">
              ¥{{ formatMoney(row.totalAmount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="退款方式" width="130" align="center">
          <template #default="{ row }">
            {{ formatPaymentMethod(row.paymentName) }}
          </template>
        </el-table-column>
        <el-table-column label="退款状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.isRefund ? 'success' : 'warning'" size="small">
              {{ row.isRefund ? "已退款" : "未退款" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="175" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row.createTime || "-" }}</span>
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
import { useTable } from "@/utils/useTable";
import * as API_Finance from "@/api/finance";
import { downloadBlob } from "@/utils/downloadBlob";
import { formatInteger, formatMoney, formatPaymentMethod } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "finance-refund-log" });

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  API_Finance.refundLogPage,
  { pageSize: 20, form: { orderSn: "" } }
);

function handleExport() {
  const { pageNumber, pageSize, ...rest } = searchForm;
  API_Finance.exportRefundFlow(rest).then((blob) => {
    downloadBlob(blob, "退款流水.xlsx");
  });
}
</script>
