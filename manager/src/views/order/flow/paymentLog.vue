<template>
  <div class="search payment-log-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="payment-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="订单号" prop="sn">
              <el-input v-model="searchForm.sn" placeholder="请输入订单/交易号" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="支付方式" prop="paymentMethod">
              <el-select v-model="searchForm.paymentMethod" placeholder="全部方式" clearable style="width: 100%">
                <el-option label="微信" value="WECHAT" />
                <el-option label="支付宝" value="ALIPAY" />
                <el-option label="余额" value="WALLET" />
                <el-option label="银行转账" value="BANK_TRANSFER" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" class="mgmt-filter-actions">
            <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 收款记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <div class="payment-tab-bar">
        <el-tabs v-model="activePayTab" @tab-change="handlePayTabChange">
          <el-tab-pane label="全部" name="ALL" />
          <el-tab-pane label="已收款" name="PAID" />
          <el-tab-pane label="未收款" name="UNPAID" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条收款记录
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="sn"
        empty-text="暂无收款记录"
        style="width: 100%"
      >
        <!-- 订单/交易编号 + 第三方流水 -->
        <el-table-column label="订单号 / 第三方流水" min-width="220">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-sn-primary mgmt-tabular" :title="row.sn">{{ row.sn || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.receivableNo || ''">
                流水：{{ row.receivableNo || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 店铺名称 -->
        <el-table-column prop="storeName" label="店铺名称" min-width="130" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.storeName || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 客户端 -->
        <el-table-column label="客户端" width="96" align="center">
          <template #default="{ row }">
            <span v-if="row">{{ clientTypeText(row.clientType) }}</span>
          </template>
        </el-table-column>

        <!-- 支付方式 -->
        <el-table-column label="支付方式" width="108" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.paymentMethod && paymentMethodLabel(row.paymentMethod)"
              :type="paymentMethodTagType(row.paymentMethod)"
              size="small"
              effect="plain"
            >
              {{ paymentMethodLabel(row.paymentMethod) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 订单金额 -->
        <el-table-column label="订单金额" width="126" align="right">
          <template #default="{ row }">
            <span
              v-if="row"
              :class="row.payStatus === 'PAID' ? 'mgmt-money-in' : 'mgmt-money-muted'"
            >
              ¥ {{ formatMoney(row.flowPrice) }}
            </span>
          </template>
        </el-table-column>

        <!-- 支付状态 -->
        <el-table-column label="收款状态" width="96" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="row.payStatus === 'PAID' ? 'success' : 'warning'"
              size="small"
              effect="light"
            >
              {{ row.payStatus === "PAID" ? "已收款" : "未收款" }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 支付时间 -->
        <el-table-column label="支付时间" width="172" align="center">
          <template #default="{ row }">
            <span v-if="row && row.paymentTime" class="mgmt-time-text">{{ row.paymentTime }}</span>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="mgmt-pagination-wrap mt_10">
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
import { useTable } from "@/utils/useTable";
import * as API_Order from "@/api/order";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "paymentLog" });

const searchFormRef = ref(null);
const table = ref(null);
const activePayTab = ref("ALL");

const { loading, data, total, searchForm, getDataList, resetSearch } = useTable(
  API_Order.paymentLog,
  {
    pageSize: 20,
    immediate: false,
    form: {
      sort: "createTime",
      order: "desc",
      sn: "",
      payStatus: "",
      paymentMethod: "",
      startDate: "",
      endDate: "",
    },
  }
);

/** 映射客户端来源为简洁中文文案。 */
function clientTypeText(type) {
  if (type === "WECHAT_MP" || type === "小程序") return "小程序";
  if (type === "APP") return "APP";
  if (type === "PC") return "PC网页";
  if (type === "H5" || type === "wap") return "移动端";
  return type || "-";
}

/** 映射支付方式展示名称。 */
function paymentMethodLabel(method) {
  const map = {
    WECHAT: "微信",
    ALIPAY: "支付宝",
    WALLET: "余额支付",
    BANK_TRANSFER: "银行转账",
  };
  return map[method] || "";
}

/** 映射支付方式的轻量标签类型。 */
function paymentMethodTagType(method) {
  const map = {
    WECHAT: "success",
    ALIPAY: "primary",
    WALLET: "info",
    BANK_TRANSFER: "warning",
  };
  return map[method] || "info";
}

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

function handlePayTabChange(tabName) {
  searchForm.payStatus = tabName === "ALL" ? "" : tabName;
  searchForm.pageNumber = 1;
  getDataList();
}

function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}

function handleReset() {
  activePayTab.value = "ALL";
  searchForm.sn = "";
  searchForm.payStatus = "";
  searchForm.paymentMethod = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  searchForm.pageNumber = 1;
  resetSearch();
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.payment-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--el-border-color-lighter);

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }
}
</style>
