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
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="订单号" prop="orderSn">
              <el-input
                v-model="searchForm.orderSn"
                placeholder="请输入订单号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="会员名称" prop="buyerName">
              <el-input
                v-model="searchForm.buyerName"
                placeholder="请输入会员名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="7">
            <el-form-item label="下单时间">
              <el-date-picker
                v-model="selectDate"
                type="datetimerange"
                value-format="YYYY-MM-DD"
                clearable
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="24" :lg="5">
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
            v-for="(item, index) in orderStatus"
            :key="index"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
      </div>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无虚拟订单"
        style="width: 100%"
        @sort-change="changeSort"
      >
        <el-table-column prop="sn" label="订单号" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.sn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="下单时间" width="180">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单来源" width="105" align="center">
          <template #default="{ row }">
            <span v-if="row">
              <span v-if="row.clientType == 'H5'">移动端</span>
              <span v-else-if="row.clientType == 'PC'">PC端</span>
              <span v-else-if="row.clientType == 'WECHAT_MP'">小程序端</span>
              <span v-else-if="row.clientType == 'APP'">移动应用端</span>
              <span v-else>{{ row.clientType }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="memberName" label="会员名称" width="140" show-overflow-tooltip />
        <el-table-column label="订单金额" prop="flowPrice" min-width="120" align="right" sortable="custom">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">¥{{ formatMoney(row.flowPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单状态" width="100" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.orderStatus == 'UNPAID'" type="danger">未付款</el-tag>
              <el-tag v-else-if="row.orderStatus == 'PAID'" type="primary">已付款</el-tag>
              <el-tag v-else-if="row.orderStatus == 'COMPLETED'" type="success">已完成</el-tag>
              <el-tag v-else-if="row.orderStatus == 'TAKE'" type="warning">待核验</el-tag>
              <el-tag v-else-if="row.orderStatus == 'CANCELLED'" type="info">已关闭</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <button
                type="button"
                class="link-text link-btn mgmt-action-link"
                :disabled="row.orderStatus != 'UNPAID'"
                @click="confirmPrice(row)"
              >
                收款
              </button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <a
                class="link-text mgmt-action-link"
                :href="detailHref(row)"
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
          :page-sizes="[20, 50, 100]"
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
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import * as API_Order from "@/api/order";
import { formatMoney } from "@lilishop/shared/utils/formatters";
import { Message, Modal } from "@/utils/message";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "fictitiousOrderList" });

const route = useRoute();
const router = useRouter();

const { loading, data, total, searchForm, getDataList, resetSearch } = useTable(API_Order.getOrderList, {
  pageSize: 20,
  immediate: false,
  form: {
    sort: "",
    order: "",
    startDate: "",
    endDate: "",
    orderType: "VIRTUAL",
    orderSn: "",
    buyerName: "",
    orderStatus: "",
  },
});
const selectDate = ref(null);
const orderStatus = ref([
  { title: "全部", value: "" },
  { title: "未付款", value: "UNPAID" },
  { title: "已付款", value: "PAID" },
  { title: "待核验", value: "TAKE" },
  { title: "已完成", value: "COMPLETED" },
  { title: "已关闭", value: "CANCELLED" },
]);
const currentStatus = ref("");

// searchFormRef/tableRef：模板 ref 改名避免与顶层变量互相覆盖
const searchFormRef = ref(null);
const tableRef = ref(null);

onMounted(() => {
  const statusFromQuery = typeof route.query.orderStatus === "string" ? route.query.orderStatus : "";
  if (statusFromQuery && orderStatus.value.some((item) => item.value === statusFromQuery)) {
    currentStatus.value = statusFromQuery;
    searchForm.orderStatus = statusFromQuery;
  }
  init();
});

function init() {
  getDataList();
}
function changePage() {
  getDataList();
}
function changePageSize() {
  searchForm.pageNumber = 1;
  getDataList();
}
function handleSearch() {
  searchForm.pageNumber = 1;
  searchForm.pageSize = 20;
  getDataList();
}
function handleReset() {
  selectDate.value = null;
  currentStatus.value = "";
  resetSearch();
}
function changeSort(e) {
  searchForm.sort = e.prop;
  searchForm.order = e.order === "ascending" ? "asc" : e.order === "descending" ? "desc" : "";
  getDataList();
}
function selectDateRange(v) {
  if (v) {
    searchForm.startDate = v[0];
    searchForm.endDate = v[1];
  } else {
    searchForm.startDate = "";
    searchForm.endDate = "";
  }
}
function confirmPrice(v) {
  Modal.confirm({
    title: "确认收款",
    content: "您确定要收款吗？",
    loading: true,
    onOk: () => {
      API_Order.orderPay(v.sn).then((res) => {
        if (res.success) {
          Message.success("收款成功");
          getDataList();
        }
        Modal.remove();
      });
    },
  });
}
/**
 * 解析虚拟订单详情页链接地址，支持新标签页打开与右键复制
 * @param {object} v 订单行数据
 * @returns {string} 解析后的路由 href
 */
function detailHref(v) {
  return router.resolve({
    name: "order-detail",
    query: { sn: v.sn, orderType: v.orderType },
  }).href;
}
/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {object} v 订单行数据
 */
function handleDetailClick(event, v) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  detail(v);
}
function detail(v) {
  let sn = v.sn;
  customRouterPush({
    name: "order-detail",
    query: { sn: sn, orderType: v.orderType },
  });
}
function onStatusTabClick(tab) {
  const item = tab.paneName;
  currentStatus.value = item;
  searchForm.orderStatus = item;
  searchForm.pageNumber = 1;
  const nextQuery = { ...route.query };
  if (item) {
    nextQuery.orderStatus = item;
  } else {
    delete nextQuery.orderStatus;
  }
  router.replace({ query: nextQuery });
  getDataList();
}
</script>

<style lang="scss" scoped>
.order-tab {
  margin-top: 20px;
}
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
.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;

  &:disabled {
    color: #c0c4cc;
    cursor: not-allowed;
    text-decoration: none;
  }
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
