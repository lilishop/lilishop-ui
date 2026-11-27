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
      <div class="table-summary-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条退款流水
        </span>
      </div>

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
        <!-- 订单编号 -->
        <el-table-column prop="orderSn" label="订单编号" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.orderSn" class="mgmt-sn-primary mgmt-tabular">
              {{ row.orderSn }}
            </span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>

        <!-- 退款类型 -->
        <el-table-column label="退款类型" width="88" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="isOrderCancelRefund(row) ? 'info' : 'primary'"
            >
              {{ isOrderCancelRefund(row) ? "订单取消" : "售后退款" }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 售后单号 -->
        <el-table-column prop="afterSaleNo" label="售后单号" min-width="178" show-overflow-tooltip>
          <template #default="{ row }">
            <span
              v-if="row && row.afterSaleNo && !isOrderCancelRefund(row)"
              class="mgmt-num-text is-muted"
            >
              {{ row.afterSaleNo }}
            </span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>

        <!-- 退款渠道 -->
        <el-table-column label="退款渠道" width="92" align="center">
          <template #default="{ row }">
            <span v-if="row && row.paymentName">{{ formatPaymentMethod(row.paymentName) }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>

        <!-- 退款金额 -->
        <el-table-column label="退款金额" width="104" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-money-out">¥{{ formatMoney(row.totalAmount) }}</span>
          </template>
        </el-table-column>

        <!-- 退款状态 -->
        <el-table-column label="退款状态" width="84" align="center">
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

        <!-- 申请时间 -->
        <el-table-column prop="createTime" label="申请时间" width="162" align="center">
          <template #default="{ row }">
            <span v-if="row && row.createTime" class="mgmt-time-text">{{ row.createTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" width="68" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="openDetail(row)">
                详情
              </el-button>
            </div>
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

    <!-- 退款流水详情抽屉 -->
    <el-drawer
      v-model="detailVisible"
      title="退款流水详情"
      direction="rtl"
      size="520px"
      append-to-body
      destroy-on-close
      class="mgmt-form-drawer"
    >
      <div v-if="currentLog" class="refund-detail-body">
        <div class="refund-detail-hero">
          <div class="refund-hero-top">
            <span class="refund-hero-label">退款金额</span>
            <div class="refund-hero-tags">
              <el-tag
                size="small"
                effect="light"
                :type="isOrderCancelRefund(currentLog) ? 'info' : 'primary'"
              >
                {{ isOrderCancelRefund(currentLog) ? "订单取消" : "售后退款" }}
              </el-tag>
              <el-tag
                size="small"
                effect="light"
                :type="currentLog.isRefund ? 'success' : 'danger'"
              >
                {{ currentLog.isRefund ? "已退款" : "未退款" }}
              </el-tag>
            </div>
          </div>
          <div class="refund-hero-amount mgmt-tabular">¥{{ formatMoney(currentLog.totalAmount) }}</div>
          <div class="refund-hero-meta">
            <span>渠道：{{ formatPaymentMethod(currentLog.paymentName) }}</span>
            <span class="mgmt-time-text">{{ currentLog.createTime || "—" }}</span>
          </div>
        </div>

        <el-alert
          v-if="!currentLog.isRefund && formatRefundError(currentLog)"
          type="error"
          :closable="false"
          title="退款失败原因"
          :description="formatRefundError(currentLog)"
          class="refund-error-alert"
        />

        <el-descriptions :column="1" border class="refund-detail-desc">
          <el-descriptions-item label="订单编号">
            <div class="copy-cell">
              <span class="mgmt-tabular">{{ currentLog.orderSn || "—" }}</span>
              <el-button
                v-if="currentLog.orderSn"
                link
                type="primary"
                size="small"
                @click="copyText(currentLog.orderSn)"
              >
                复制
              </el-button>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="售后单号">
            <div v-if="currentLog.afterSaleNo && !isOrderCancelRefund(currentLog)" class="copy-cell">
              <span class="mgmt-tabular">{{ currentLog.afterSaleNo }}</span>
              <el-button
                link
                type="primary"
                size="small"
                @click="copyText(currentLog.afterSaleNo)"
              >
                复制
              </el-button>
            </div>
            <span v-else class="mgmt-empty-dash">—（订单取消无售后单）</span>
          </el-descriptions-item>
          <el-descriptions-item label="退款请求流水">
            <div v-if="currentLog.outOrderNo" class="copy-cell">
              <span class="mgmt-tabular break-all">{{ currentLog.outOrderNo }}</span>
              <el-button
                link
                type="primary"
                size="small"
                @click="copyText(currentLog.outOrderNo)"
              >
                复制
              </el-button>
            </div>
            <span v-else class="mgmt-empty-dash">—</span>
          </el-descriptions-item>
          <el-descriptions-item label="第三方付款流水">
            <div v-if="currentLog.paymentReceivableNo" class="copy-cell">
              <span class="mgmt-tabular break-all">{{ currentLog.paymentReceivableNo }}</span>
              <el-button
                link
                type="primary"
                size="small"
                @click="copyText(currentLog.paymentReceivableNo)"
              >
                复制
              </el-button>
            </div>
            <span v-else class="mgmt-empty-dash">—</span>
          </el-descriptions-item>
          <el-descriptions-item label="第三方退款流水">
            <div v-if="currentLog.receivableNo" class="copy-cell">
              <span class="mgmt-tabular break-all">{{ currentLog.receivableNo }}</span>
              <el-button
                link
                type="primary"
                size="small"
                @click="copyText(currentLog.receivableNo)"
              >
                复制
              </el-button>
            </div>
            <span v-else class="mgmt-empty-dash">—</span>
          </el-descriptions-item>
          <el-descriptions-item label="退款理由">
            {{ currentLog.refundReason || "—" }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button @click="detailVisible = false">关闭</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useTable } from "@/utils/useTable";
import * as API_Order from "@/api/order";
import { ElMessage } from "element-plus";
import { formatInteger, formatMoney, formatPaymentMethod } from "@/utils/formatters";

defineOptions({ name: "refundLog" });

const searchFormRef = ref(null);
const table = ref(null);
const selectDate = ref(null);
const detailVisible = ref(false);
const currentLog = ref(null);

const { loading, data, total, searchForm, getDataList, resetSearch } = useTable(
  API_Order.refundLog,
  {
    pageSize: 20,
    immediate: false,
    form: { sort: "createTime", order: "desc", startDate: "", endDate: "", orderSn: "", isRefund: "" },
  }
);

function isOrderCancelRefund(row) {
  return Boolean(row && row.afterSaleNo === "ORDER_CANCEL");
}

function openDetail(row) {
  currentLog.value = row;
  detailVisible.value = true;
}

function copyText(text) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(String(text))
      .then(() => ElMessage.success("已复制"))
      .catch(() => ElMessage.warning("复制失败，请手动选中复制"));
    return;
  }
  ElMessage.warning("当前环境不支持一键复制，请手动选中复制");
}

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
.table-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.refund-error-tag {
  cursor: help;
}

.refund-detail-hero {
  padding: 16px;
  border-radius: 8px;
  background-color: var(--el-fill-color-lighter);
  border: 1px solid var(--el-border-color-lighter);
  margin-bottom: 14px;
}

.refund-hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.refund-hero-label {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.refund-hero-tags {
  display: flex;
  align-items: center;
  gap: 6px;
}

.refund-hero-amount {
  margin-top: 8px;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--el-color-danger);
}

.refund-hero-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.refund-error-alert {
  margin-bottom: 14px;
}

.copy-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.break-all {
  word-break: break-all;
}
</style>
