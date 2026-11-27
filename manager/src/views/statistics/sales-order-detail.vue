<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form inline class="mgmt-filter-form" @keyup.enter="handleSearch">
        <el-form-item label="发生日期">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            value-format="YYYY-MM-DD HH:mm:ss"
            :default-time="defaultTime"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label="订单号">
          <el-input v-model="params.orderSn" clearable placeholder="订单编号" style="width: 160px" />
        </el-form-item>
        <el-form-item label="买家">
          <el-input v-model="params.memberName" clearable placeholder="买家名称" style="width: 140px" />
        </el-form-item>
        <el-form-item label="商品关键词">
          <el-input v-model="params.keyword" clearable placeholder="商品名称" style="width: 160px" />
        </el-form-item>
        <el-form-item label="店铺">
          <el-select v-model="params.storeId" clearable filterable placeholder="全部店铺" style="width: 180px">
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
          <span class="mgmt-total-count">共 {{ formatInteger(total) }} 条流水</span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe empty-text="暂无订单明细数据" :data="data" style="width: 100%">
        <el-table-column label="序号" width="60" align="center" fixed="left">
          <template #default="{ $index }">
            <span class="mgmt-tabular">{{ (params.pageNumber - 1) * params.pageSize + $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="orderRefundSn" label="订单编号 / 售后单号" min-width="200" show-overflow-tooltip fixed="left">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title mgmt-tabular">{{ row.orderRefundSn || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="occurTime" label="发生时间" width="166" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.occurTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="flowTypeName" label="交易类型" width="96" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.flowTypeName"
              size="small"
              effect="light"
              :type="row.flowTypeName.includes('退') ? 'warning' : 'success'"
            >
              {{ row.flowTypeName }}
            </el-tag>
            <span v-else class="mgmt-cell-sub">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="num" label="成交数量" width="90" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.num || 0) }}</span></template>
        </el-table-column>
        <el-table-column label="成交金额" width="115" align="right">
          <template #default="{ row }"><span class="mgmt-amount-strong mgmt-tabular">{{ formatMoney(row.transactionAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="售价金额" width="115" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.salePriceAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="优惠金额" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.discountAmount) }}</span></template>
        </el-table-column>
        <el-table-column prop="paymentDetail" label="收款明细" width="130" show-overflow-tooltip>
          <template #default="{ row }">{{ row.paymentDetail || "—" }}</template>
        </el-table-column>
        <el-table-column prop="discountDetail" label="优惠明细" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">{{ row.discountDetail || "—" }}</template>
        </el-table-column>
        <el-table-column label="订单来源" width="100" align="center">
          <template #default="{ row }">{{ clientTypeText(row.clientType) || "—" }}</template>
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

defineOptions({ name: "sales-order-detail-report" });

const exportLoading = ref(false);
const dateRange = ref([]);
const defaultTime = ref([new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]);
const { loading, data, total, searchForm: params, getDataList: loadData, handleSearch } = useTable(
  API_Statistics.getSalesOrderDetailReport,
  {
    pageSize: 20,
    immediate: false,
    form: { storeId: "", orderSn: "", memberName: "", keyword: "" },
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
  params.orderSn = "";
  params.memberName = "";
  params.keyword = "";
  initDefaultRange();
  handleSearch();
}
function handleExport() {
  exportLoading.value = true;
  API_Statistics.exportSalesOrderDetailReport(buildParams())
    .then((blob) => {
      downloadBlob(blob, "销售订单明细报表.xlsx");
    })
    .finally(() => {
      exportLoading.value = false;
    });
}
function formatMoney(val) {
  return unitPrice(val, "￥");
}
function clientTypeText(val) {
  const map = {
    H5: "移动端",
    PC: "PC端",
    WECHAT_MP: "小程序",
    APP: "移动应用端",
    UNKNOWN: "未知",
  };
  return map[val] || val || "";
}
</script>
