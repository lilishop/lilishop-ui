<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form inline class="mgmt-filter-form" @keyup.enter="handleSearch">
        <el-form-item label="日期范围">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            value-format="YYYY-MM-DD HH:mm:ss"
            :default-time="defaultTime"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label="店铺">
          <el-select v-model="params.storeId" clearable filterable placeholder="全部店铺" style="width: 200px">
            <el-option v-for="item in shops" :key="item.id" :label="item.storeName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item class="mgmt-filter-actions">
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mgmt-table-card mt_10">
      <ListActionBar>
        <el-button :loading="exportLoading" @click="handleExport">导出报表</el-button>
        <template #right>
          <span class="mgmt-total-count">共 {{ formatInteger(total) }} 条记录</span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe empty-text="暂无店铺业绩数据" :data="data" style="width: 100%">
        <el-table-column label="序号" width="60" align="center" fixed="left">
          <template #default="{ $index }">
            <span class="mgmt-tabular">{{ (params.pageNumber - 1) * params.pageSize + $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺名称" min-width="150" show-overflow-tooltip fixed="left">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.storeName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="payOrderCount" label="订单支付笔数" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.payOrderCount || 0) }}</span></template>
        </el-table-column>
        <el-table-column label="支付金额" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-amount-strong mgmt-tabular">{{ formatMoney(row.payAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="营业额" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.turnover) }}</span></template>
        </el-table-column>
        <el-table-column label="优惠金额" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.discountAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="折扣率" width="90" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatPercent(row.discountRate) }}</span></template>
        </el-table-column>
        <el-table-column label="营业收入" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-amount-strong mgmt-tabular">{{ formatMoney(row.operatingIncome) }}</span></template>
        </el-table-column>
        <el-table-column label="营业收入占比" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatPercent(row.operatingIncomePercent) }}</span></template>
        </el-table-column>
        <el-table-column label="笔单价" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.avgOrderPrice) }}</span></template>
        </el-table-column>
        <el-table-column prop="refundCount" label="退款笔数" width="100" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.refundCount || 0) }}</span></template>
        </el-table-column>
        <el-table-column label="订单退款金额" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.refundAmount) }}</span></template>
        </el-table-column>
        <el-table-column prop="orderConversionRate" label="下单转化率" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ row.orderConversionRate || "0%" }}</span></template>
        </el-table-column>
        <el-table-column prop="payConversionRate" label="支付转化率" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ row.payConversionRate || "0%" }}</span></template>
        </el-table-column>
        <el-table-column label="环比差额" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.momDiff) }}</span></template>
        </el-table-column>
        <el-table-column label="环比增长率" width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular" :class="rateClass(row.momRate)">{{ row.momRate || "0%" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="同比差额" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.yoyDiff) }}</span></template>
        </el-table-column>
        <el-table-column label="同比增长率" width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular" :class="rateClass(row.yoyRate)">{{ row.yoyRate || "0%" }}</span>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="loadData"
          @size-change="loadData"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useTable } from "@/utils/useTable";
import * as API_Statistics from "@/api/statistics";
import { getShopListData } from "@/api/shops";
import { downloadBlob } from "@/utils/downloadBlob";
import { unitPrice } from "@/utils/filters";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "store-performance-report" });

const exportLoading = ref(false);
const dateRange = ref([]);
const defaultTime = ref([new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]);
const { loading, data, total, searchForm: params, getDataList: loadData, handleSearch } = useTable(
  API_Statistics.getStorePerformanceReport,
  {
    pageSize: 20,
    immediate: false,
    form: { storeId: "" },
    beforeRequest: buildParams,
  }
);
const shops = ref([]);

onMounted(() => {
  initDefaultRange();
  loadShops();
  loadData();
});

function initDefaultRange() {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 6);
  dateRange.value = [formatDate(start, true), formatDate(end, false)];
}
function formatDate(date, startOfDay) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return startOfDay ? `${y}-${m}-${d} 00:00:00` : `${y}-${m}-${d} 23:59:59`;
}
function loadShops() {
  getShopListData({ pageNumber: 1, pageSize: 200 }).then((res) => {
    if (res.success) shops.value = res.result.records || [];
  });
}
function buildParams(base = params) {
  const p = { ...base };
  if (dateRange.value && dateRange.value.length === 2) {
    p.startTime = dateRange.value[0];
    p.endTime = dateRange.value[1];
  }
  return p;
}
function handleReset() {
  params.storeId = "";
  initDefaultRange();
  handleSearch();
}
function handleExport() {
  exportLoading.value = true;
  API_Statistics.exportStorePerformanceReport(buildParams())
    .then((blob) => {
      downloadBlob(blob, "店铺业绩报表.xlsx");
    })
    .finally(() => {
      exportLoading.value = false;
    });
}
function formatMoney(val) {
  return unitPrice(val, "￥");
}
function formatPercent(val) {
  if (val == null || val === "") return "0%";
  return `${Number(val).toFixed(2)}%`;
}
function rateClass(rate) {
  if (!rate) return "";
  if (rate.startsWith("+")) return "trend-up";
  if (rate.startsWith("-") && rate !== "0%") return "trend-down";
  return "";
}
</script>

<style scoped>
.trend-up {
  color: #f56c6c;
}
.trend-down {
  color: #67c23a;
}
</style>
