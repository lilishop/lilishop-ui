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
        <el-form-item label="商品关键词">
          <el-input v-model="params.keyword" clearable placeholder="商品名称" style="width: 180px" />
        </el-form-item>
        <el-form-item label="排序">
          <el-select v-model="params.sortType" style="width: 120px">
            <el-option label="按销售额" value="PRICE" />
            <el-option label="按销量" value="NUM" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺">
          <el-select v-model="params.storeId" clearable filterable placeholder="全部店铺" style="width: 190px">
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

      <el-table v-loading="loading" border stripe empty-text="暂无商品销售汇总数据" :data="data" style="width: 100%">
        <el-table-column label="序号" width="60" align="center" fixed="left">
          <template #default="{ $index }">
            <span class="mgmt-tabular">{{ (params.pageNumber - 1) * params.pageSize + $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="销售商品" min-width="180" show-overflow-tooltip fixed="left">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.goodsName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="goodsId" label="SPU编码" width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.goodsId || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="salesNum" label="商品销售数量" width="116" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.salesNum || 0) }}</span></template>
        </el-table-column>
        <el-table-column prop="salesAmount" label="商品销售金额" width="124" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.salesAmount) }}</span></template>
        </el-table-column>
        <el-table-column prop="refundNum" label="商品退货数量" width="116" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.refundNum || 0) }}</span></template>
        </el-table-column>
        <el-table-column prop="refundAmount" label="商品退款金额" width="124" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.refundAmount) }}</span></template>
        </el-table-column>
        <el-table-column prop="netNum" label="商品净销售数量" width="130" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.netNum || 0) }}</span></template>
        </el-table-column>
        <el-table-column prop="netAmount" label="商品净销售金额" width="136" align="right">
          <template #default="{ row }"><span class="mgmt-amount-strong mgmt-tabular">{{ formatMoney(row.netAmount) }}</span></template>
        </el-table-column>
        <el-table-column prop="netAmountPercent" label="占净销售额比" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatPercent(row.netAmountPercent) }}</span></template>
        </el-table-column>
        <el-table-column prop="avgPrice" label="商品平均单价" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.avgPrice) }}</span></template>
        </el-table-column>
        <el-table-column prop="salePriceAmount" label="商品售价金额" width="124" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.salePriceAmount) }}</span></template>
        </el-table-column>
        <el-table-column prop="discountAmount" label="商品优惠金额" width="124" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.discountAmount) }}</span></template>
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
import * as filters from "@/utils/filters";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "goods-sales-summary-report" });

const exportLoading = ref(false);
const dateRange = ref([]);
const defaultTime = ref([new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]);
const { loading, data, total, searchForm: params, getDataList: loadData, handleSearch } = useTable(
  API_Statistics.getGoodsSalesSummaryReport,
  {
    pageSize: 20,
    immediate: false,
    form: { storeId: "", keyword: "", sortType: "PRICE" },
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
  params.keyword = "";
  params.sortType = "PRICE";
  initDefaultRange();
  handleSearch();
}

function handleExport() {
  exportLoading.value = true;
  API_Statistics.exportGoodsSalesSummaryReport(buildParams())
    .then((blob) => {
      downloadBlob(blob, "商品销售汇总报表.xlsx");
    })
    .finally(() => {
      exportLoading.value = false;
    });
}

function formatMoney(val) {
  return filters.unitPrice(val, "￥");
}

function formatPercent(val) {
  if (val == null || val === "") return "0%";
  return `${Number(val).toFixed(2)}%`;
}
</script>
