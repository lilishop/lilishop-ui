<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form inline class="mgmt-filter-form goods-comparison-form" @keyup.enter="handleSearch">
        <div class="filter-row">
          <el-form-item label="时间类型">
            <el-radio-group v-model="dateType" @change="onDateTypeChange">
              <el-radio value="DAY">日</el-radio>
              <el-radio value="PERIOD">指定周期</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="dateType === 'DAY'" label="日期">
            <el-date-picker
              v-model="queryDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择日期"
              style="width: 150px"
            />
          </el-form-item>
          <el-form-item v-else label="日期范围">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              value-format="YYYY-MM-DD HH:mm:ss"
              :default-time="defaultTime"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
            />
          </el-form-item>
          <el-form-item label="商品分类">
            <el-cascader
              v-model="params.categoryId"
              :options="categoryList"
              :props="categoryProps"
              clearable
              filterable
              placeholder="全部分类"
              style="width: 170px"
            />
          </el-form-item>
          <el-form-item label="品牌">
            <el-select v-model="params.brandId" clearable filterable placeholder="全部品牌" style="width: 140px">
              <el-option v-for="item in brandList" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </div>
        <div class="filter-row">
          <el-form-item label="商品名称">
            <el-input v-model="params.keyword" clearable placeholder="商品名称" style="width: 160px" />
          </el-form-item>
          <el-form-item label="订单来源">
            <el-select v-model="params.clientType" clearable placeholder="全部来源" style="width: 130px">
              <el-option v-for="item in clientTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="店铺">
            <el-select v-model="params.storeId" clearable filterable placeholder="全部店铺" style="width: 170px">
              <el-option v-for="item in shops" :key="item.id" :label="item.storeName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="排序">
            <el-select v-model="params.sortType" style="width: 110px">
              <el-option label="按销售额" value="PRICE" />
              <el-option label="按销量" value="NUM" />
            </el-select>
          </el-form-item>
          <el-form-item class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </div>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mgmt-table-card mt_10">
      <ListActionBar>
        <el-button :loading="exportLoading" @click="handleExport">导出报表</el-button>
        <template #right>
          <span class="mgmt-total-count">共 {{ formatInteger(total) }} 条记录</span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe empty-text="暂无商品对比数据" :data="data" style="width: 100%">
        <el-table-column label="序号" width="60" align="center" fixed="left">
          <template #default="{ $index }">
            <span class="mgmt-tabular">{{ (params.pageNumber - 1) * params.pageSize + $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="商品名称" min-width="170" show-overflow-tooltip fixed="left">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.goodsName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="reportTime" label="时间" width="190" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.reportTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品销售金额" width="120" align="right">
          <template #default="{ row }"><span class="mgmt-amount-strong mgmt-tabular">{{ formatMoney(row.salesAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="商品销售总金额" width="130" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.totalSalesAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="占比" width="90" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatPercent(row.amountPercent) }}</span></template>
        </el-table-column>
        <el-table-column label="环比" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.momAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="环比率" width="90" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular" :class="rateClass(row.momRate)">{{ row.momRate || "0%" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="环比差额" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.momDiff) }}</span></template>
        </el-table-column>
        <el-table-column label="同比" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.yoyAmount) }}</span></template>
        </el-table-column>
        <el-table-column label="同比率" width="90" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular" :class="rateClass(row.yoyRate)">{{ row.yoyRate || "0%" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="同比差额" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatMoney(row.yoyDiff) }}</span></template>
        </el-table-column>
        <el-table-column prop="salesNum" label="商品销售数" width="110" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatInteger(row.salesNum || 0) }}</span></template>
        </el-table-column>
        <el-table-column label="销售占比" width="90" align="right">
          <template #default="{ row }"><span class="mgmt-tabular">{{ formatPercent(row.salesNumPercent) }}</span></template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺名称" width="140" show-overflow-tooltip />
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
import { onMounted, reactive, ref } from "vue";
import * as API_Statistics from "@/api/statistics";
import { getShopListData } from "@/api/shops";
import { getBrandListData, getCategoryTree } from "@/api/goods";
import { downloadBlob } from "@/utils/downloadBlob";
import { unitPrice } from "@/utils/filters";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "goods-comparison-report" });

const CLIENT_TYPE_OPTIONS = [
  { label: "移动端", value: "H5" },
  { label: "PC端", value: "PC" },
  { label: "小程序", value: "WECHAT_MP" },
  { label: "移动应用端", value: "APP" },
  { label: "未知", value: "UNKNOWN" },
];

const loading = ref(false);
const exportLoading = ref(false);
const dateType = ref("DAY");
const queryDate = ref("");
const dateRange = ref([]);
const defaultTime = ref([new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  storeId: "",
  categoryId: "",
  brandId: "",
  clientType: "",
  keyword: "",
  sortType: "PRICE",
});
const categoryList = ref([]);
const categoryProps = ref({ value: "id", label: "name", children: "children", checkStrictly: true, emitPath: false });
const brandList = ref([]);
const clientTypeOptions = ref(CLIENT_TYPE_OPTIONS);
const data = ref([]);
const total = ref(0);
const shops = ref([]);

onMounted(() => {
  initDefaultRange();
  loadOptions();
  loadData();
});

function initDefaultRange() {
  const today = new Date();
  queryDate.value = formatDay(today);
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 6);
  dateRange.value = [formatDate(start, true), formatDate(end, false)];
}
function formatDay(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function onDateTypeChange() {
  if (dateType.value === "DAY" && !queryDate.value) {
    queryDate.value = formatDay(new Date());
  }
}
function loadOptions() {
  getCategoryTree().then((res) => {
    if (res.success) categoryList.value = res.result || [];
  });
  getBrandListData().then((res) => {
    if (res.success) brandList.value = res.result || [];
  });
  getShopListData({ pageNumber: 1, pageSize: 200 }).then((res) => {
    if (res.success) shops.value = res.result.records || [];
  });
}
function formatDate(date, startOfDay) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return startOfDay ? `${y}-${m}-${d} 00:00:00` : `${y}-${m}-${d} 23:59:59`;
}
function buildParams() {
  const p = { ...params, reportDateType: dateType.value };
  if (dateType.value === "DAY") {
    if (queryDate.value) {
      p.queryDate = `${queryDate.value} 00:00:00`;
    }
  } else if (dateRange.value && dateRange.value.length === 2) {
    p.startTime = dateRange.value[0];
    p.endTime = dateRange.value[1];
  }
  return p;
}
function handleSearch() {
  params.pageNumber = 1;
  loadData();
}
function handleReset() {
  dateType.value = "DAY";
  initDefaultRange();
  params.storeId = "";
  params.categoryId = "";
  params.brandId = "";
  params.clientType = "";
  params.keyword = "";
  params.sortType = "PRICE";
  handleSearch();
}
function loadData() {
  loading.value = true;
  API_Statistics.getGoodsComparisonReport(buildParams())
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
  exportLoading.value = true;
  API_Statistics.exportGoodsComparisonReport(buildParams())
    .then((blob) => {
      downloadBlob(blob, "商品同比环比报表.xlsx");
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
.goods-comparison-form .filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  width: 100%;
}
.goods-comparison-form .filter-row + .filter-row {
  margin-top: 8px;
}
.trend-up {
  color: #f56c6c;
}
.trend-down {
  color: #67c23a;
}
</style>
