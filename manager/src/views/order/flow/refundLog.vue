<template>
  <div class="search refund-log-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="refund-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="订单号" prop="orderSn">
              <el-input v-model="searchForm.orderSn" placeholder="请输入订单/交易号" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="5" :xl="5">
            <el-form-item label="退款状态" prop="isRefund">
              <el-select v-model="searchForm.isRefund" placeholder="全部状态" clearable>
                <el-option label="未退款" value="false" />
                <el-option label="已退款" value="true" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="16" :lg="8" :xl="8">
            <el-form-item label="退款时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="5" :xl="5">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 退款流水表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="mgmt-total-count">共 <strong class="mgmt-total-num">{{ total }}</strong> 条退款流水</span>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无退款流水记录"
        style="width: 100%"
      >
        <!-- 售后单号 + 订单号 -->
        <el-table-column label="售后 / 订单号" min-width="220">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-sn-primary mgmt-tabular" :title="row.afterSaleNo || ''">
                {{ row.afterSaleNo || "-" }}
              </span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.orderSn || ''">
                订单：{{ row.orderSn || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 第三方付款 / 退款流水 -->
        <el-table-column label="第三方流水号" min-width="240">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.paymentReceivableNo || ''">
                付款：{{ row.paymentReceivableNo || "-" }}
              </span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.receivableNo || ''">
                退款：{{ row.receivableNo || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 退款金额 -->
        <el-table-column label="退款金额" width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-money-out">¥ {{ formatMoney(row.totalAmount) }}</span>
          </template>
        </el-table-column>

        <!-- 申请时间 -->
        <el-table-column prop="createTime" label="申请时间" width="176" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ (row && row.createTime) || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 退款状态 -->
        <el-table-column label="退款状态" width="120" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.isRefund" type="success" size="small" effect="light">已退款</el-tag>
              <el-tooltip
                v-else-if="formatRefundError(row)"
                placement="top"
                :content="formatRefundError(row)"
              >
                <el-tag type="danger" size="small" effect="light" class="refund-error-tag">
                  未退款
                </el-tag>
              </el-tooltip>
              <el-tag v-else type="danger" size="small" effect="light">未退款</el-tag>
            </template>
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
import ListActionBar from "@/components/list-action-bar.vue";
import { useTable } from "@/utils/useTable";
import * as API_Order from "@/api/order";
import { formatMoney } from "@/utils/formatters";

defineOptions({ name: "refundLog" });

const searchFormRef = ref(null);
const table = ref(null);
const selectDate = ref(null);

const { loading, data, total, searchForm, getDataList, resetSearch } = useTable(
  API_Order.refundLog,
  {
    pageSize: 20,
    immediate: false,
    form: { sort: "createTime", order: "desc", startDate: "", endDate: "", orderSn: "", isRefund: "" },
  }
);

/** 安全提取退款失败说明，避免微信非 JSON 错误文本触发解析异常。 */
function formatRefundError(row) {
  if (!row || !row.errorMessage) return "";
  if (row.paymentName === "WECHAT") {
    try {
      const parsed = JSON.parse(row.errorMessage);
      return (parsed && parsed.message) || String(row.errorMessage);
    } catch {
      return String(row.errorMessage);
    }
  }
  return String(row.errorMessage);
}

function init() {
  getDataList();
}

function changePage(v) {
  searchForm.pageNumber = v;
  getDataList();
}

function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getDataList();
}

function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}

function handleReset() {
  selectDate.value = null;
  searchForm.orderSn = "";
  searchForm.isRefund = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  searchForm.pageNumber = 1;
  resetSearch();
}

function selectDateRange(v) {
  if (v && v[0] && v[1]) {
    searchForm.startDate = v[0];
    searchForm.endDate = v[1];
  } else {
    searchForm.startDate = "";
    searchForm.endDate = "";
  }
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.refund-error-tag {
  cursor: help;
}
</style>
