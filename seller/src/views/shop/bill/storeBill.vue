<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="7">
            <el-form-item label="开始时间" prop="startDate">
              <el-date-picker
                v-model="searchForm.startDate"
                type="date"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择开始时间"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="7">
            <el-form-item label="结束时间" prop="endDate">
              <el-date-picker
                v-model="searchForm.endDate"
                type="date"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择结束时间"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="10">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="currentStatus" class="mgmt-tabs" @tab-click="onStatusTabClick">
          <el-tab-pane
            v-for="(item, index) in billStatusTabs"
            :key="index"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
      </div>

      <ListActionBar>
        <el-button :loading="exporting" @click="handleExport">导出列表</el-button>
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
        </template>
      </ListActionBar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无结算账单"
        style="width: 100%"
      >
        <el-table-column prop="sn" label="账单号" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.sn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="生成时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算时间段" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-time-text">{{ row.startTime }} ~ {{ row.endTime }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算金额" min-width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" :class="billPriceClass(row.billPrice)">{{ formatBillPrice(row.billPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.billStatus === 'OUT'" type="primary">已出账</el-tag>
              <el-tag v-else-if="row.billStatus === 'CHECK'" type="info">已对账</el-tag>
              <el-tag v-else type="success">已付款</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right" width="100">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <a
                class="link-text mgmt-action-link"
                :href="billDetailHref(row)"
                @click="handleDetailClick($event, row)"
              >
                查看
              </a>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";
import * as API_Shop from "@/api/shops";
import * as API_Finance from "@/api/finance";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { formatMoney } from "@lilishop/shared/utils/formatters";
import { downloadBlob } from "@/utils/downloadBlob";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "storeBill" });

const route = useRoute();
const router = useRouter();

const searchFormRef = ref(null);
const tableRef = ref(null);

const loading = ref(true);
const exporting = ref(false);
const searchForm = ref({
  pageNumber: 1,
  pageSize: 10,
  sort: "createTime",
  order: "desc",
  startDate: "",
  endDate: "",
});
const data = ref([]);
const total = ref(0);
const currentStatus = ref("ALL");

const billStatusTabs = computed(() => {
  return [
    { title: "全部", value: "ALL" },
    { title: "已出账", value: "OUT" },
    { title: "已对账", value: "CHECK" },
    { title: "已完成", value: "COMPLETE" },
  ];
});

/**
 * 格式化账单结算金额，负数时将负号置于货币符号前
 * @param {number|string|null|undefined} val 结算金额（元）
 * @returns {string} 格式化后的金额文案
 */
function formatBillPrice(val) {
  const num = Number(val || 0);
  if (Number.isNaN(num)) return "¥0.00";
  return num < 0 ? `-¥${formatMoney(Math.abs(num))}` : `¥${formatMoney(num)}`;
}

/**
 * 根据结算金额正负返回语义颜色样式类
 * @param {number|string|null|undefined} val 结算金额（元）
 * @returns {string} 金额语义样式类
 */
function billPriceClass(val) {
  const num = Number(val || 0);
  if (Number.isNaN(num) || num === 0) return "mgmt-money-muted";
  return num > 0 ? "mgmt-money-in" : "mgmt-money-out";
}

function onStatusTabClick(tab) {
  billStatusClick(tab.paneName);
}
function billStatusClick(name) {
  const nextQuery = { ...route.query };
  if (name === "ALL" || name === "" || name === undefined || name === null) {
    delete searchForm.value.billStatus;
    delete nextQuery.billStatus;
    currentStatus.value = "ALL";
  } else {
    searchForm.value.billStatus = name;
    nextQuery.billStatus = name;
    currentStatus.value = name;
  }
  router.replace({ query: nextQuery });
  searchForm.value.pageNumber = 1;
  getDataList();
}
function init() {
  getDataList();
}
function changePage() {
  getDataList();
}
function changePageSize() {
  searchForm.value.pageNumber = 1;
  getDataList();
}
function handleSearch() {
  searchForm.value.pageNumber = 1;
  searchForm.value.pageSize = 10;
  getDataList();
}
function handleReset() {
  const { billStatus } = searchForm.value;
  searchForm.value = {
    pageNumber: 1,
    pageSize: 10,
    sort: "createTime",
    order: "desc",
    startDate: "",
    endDate: "",
  };
  if (currentStatus.value !== "ALL") {
    searchForm.value.billStatus = billStatus;
  }
  getDataList();
}
function getDataList() {
  loading.value = true;
  API_Shop.getBillPage(searchForm.value)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
/**
 * 解析结算单详情链接地址，支持新标签页打开与右键复制链接
 * @param {object} v 结算单行数据
 * @returns {string} 解析后的路由 href
 */
function billDetailHref(v) {
  return router.resolve({
    name: "bill-detail",
    query: { id: v.id },
  }).href;
}
/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {object} v 结算单行数据
 */
function handleDetailClick(event, v) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  detail(v);
}
function detail(v) {
  customRouterPush({
    name: "bill-detail",
    query: { id: v.id },
  });
}
function handleExport() {
  const params = { ...searchForm.value };
  exporting.value = true;
  API_Finance.exportBillList(params)
    .then((blob) => {
      downloadBlob(blob, "结算单列表.xlsx");
    })
    .finally(() => {
      exporting.value = false;
    });
}

onMounted(() => {
  const billStatus = route.query.billStatus;
  if (billStatus) {
    currentStatus.value = billStatus;
    searchForm.value.billStatus = billStatus;
  }
  init();
});

onBeforeRouteLeave((to, from) => {
  from.meta.keepAlive = false;
});
</script>

<style lang="scss" scoped>
@import "@/styles/table-common.scss";
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}
</style>
