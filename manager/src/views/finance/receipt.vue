<!--
  用途：管理端财务中心-发票管理页面，支持查看全平台发票记录并操作百望电子开票、刷新状态、重试开票与快捷冲红
  作者：Bulbasaur
  日期：2026-12-03
-->
<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form :model="searchForm" label-width="76px" @submit.prevent @keyup.enter="handleSearch">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="订单编号">
              <el-input v-model="searchForm.orderSn" clearable placeholder="请输入订单编号" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="会员名称">
              <el-input v-model="searchForm.memberName" clearable placeholder="请输入会员名称" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="发票抬头">
              <el-input v-model="searchForm.receiptTitle" clearable placeholder="请输入发票抬头" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="4">
            <el-form-item label="发票状态">
              <el-select v-model="searchForm.receiptStatus" clearable placeholder="全部状态">
                <el-option label="未开票" :value="0" />
                <el-option label="已开票" :value="1" />
                <el-option label="开票中" :value="2" />
                <el-option label="开票失败" :value="3" />
                <el-option label="已冲红" :value="4" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :lg="24" :xl="5">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <el-alert
        class="receipt-tip"
        :type="electronicMode.enabled ? 'info' : 'warning'"
        :closable="false"
        show-icon
      >
        <template #title>
          <template v-if="!electronicMode.enabled">
            当前未开启百望电子发票，请前往「系统设置 -&gt; 电子发票设置」完成配置并开启
          </template>
          <template v-else-if="electronicMode.issuerMode === 'PLATFORM'">
            当前模式：平台电子开票（订单完成后，由平台在此统一发起电子开票与快捷冲红，开票结果由定时任务自动同步）
          </template>
          <template v-else>
            当前模式：商家电子开票（平台管理端亦可直接协助操作电子开票与快捷冲红，开票结果由定时任务自动同步）
          </template>
        </template>
      </el-alert>

      <ListActionBar>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无发票记录" style="width: 100%">
        <el-table-column label="订单号" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.orderSn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商家 / 会员" min-width="165" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span class="mgmt-cell-primary">{{ row.storeName || "-" }}</span>
              <span class="mgmt-cell-secondary">会员：{{ row.memberName || "-" }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="发票抬头 / 税号" min-width="195" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span class="mgmt-cell-primary">{{ row.receiptTitle || "暂未填写" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">
                税号：{{ row.taxpayerId || "暂未填写" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="发票金额" width="125" align="right">
          <template #default="{ row }">
            <span :class="Number(row.receiptPrice || 0) > 0 ? 'mgmt-num-text' : 'mgmt-money-muted'">
              ¥{{ formatMoney(row.receiptPrice) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="发票状态" width="105" align="center">
          <template #default="{ row }">
            <el-tag :type="receiptStatusTagType(row.receiptStatus)" size="small">
              {{ receiptStatusText(row.receiptStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="订单状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="orderStatusTagType(row.orderStatus)" size="small">
              {{ orderStatusText(row.orderStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="210" align="center" fixed="right">
          <template #default="{ row }">
            <div class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="openDetailModal(row)">
                详情
              </el-button>
              <template v-if="electronicMode.enabled">
                <template v-if="Number(row.receiptStatus) === 0">
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button
                    link
                    type="primary"
                    class="mgmt-action-link"
                    :disabled="!canInvoicing(row)"
                    @click="handleElectronicIssue(row)"
                  >
                    电子开票
                  </el-button>
                </template>
                <template v-if="Number(row.receiptStatus) === 3">
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button link type="primary" class="mgmt-action-link" @click="handleElectronicRetry(row)">
                    重试开票
                  </el-button>
                </template>
                <template v-if="Number(row.receiptStatus) === 1 && (hasValue(row.serialNo) || hasValue(row.digitInvoiceNo))">
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button link type="danger" class="mgmt-action-link" @click="handleElectronicRed(row)">
                    快捷冲红
                  </el-button>
                </template>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getData"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>

    <el-dialog v-model="detailVisible" title="发票详情" :close-on-click-modal="false" width="660px">
      <div v-loading="detailLoading" class="receipt-modal-content">
        <div v-if="hasValue(currentReceipt.orderSn)" class="receipt-item">
          <span class="receipt-label">订单号：</span>
          <span class="receipt-value mgmt-tabular">{{ currentReceipt.orderSn }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.storeName)" class="receipt-item">
          <span class="receipt-label">商家名称：</span>
          <span class="receipt-value">{{ currentReceipt.storeName }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.memberName)" class="receipt-item">
          <span class="receipt-label">会员名称：</span>
          <span class="receipt-value">{{ currentReceipt.memberName }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptType)" class="receipt-item">
          <span class="receipt-label">发票类型：</span>
          <span class="receipt-value">{{ currentReceipt.receiptType }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptTitle)" class="receipt-item">
          <span class="receipt-label">发票抬头：</span>
          <span class="receipt-value">{{ currentReceipt.receiptTitle }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.companyName)" class="receipt-item">
          <span class="receipt-label">单位名称：</span>
          <span class="receipt-value">{{ currentReceipt.companyName }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.taxpayerId)" class="receipt-item">
          <span class="receipt-label">纳税人识别号：</span>
          <span class="receipt-value mgmt-tabular">{{ currentReceipt.taxpayerId }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptContent)" class="receipt-item">
          <span class="receipt-label">发票内容：</span>
          <span class="receipt-value">{{ currentReceipt.receiptContent }}</span>
        </div>
        <div class="receipt-item">
          <span class="receipt-label">发票金额：</span>
          <span class="receipt-value mgmt-num-text">¥{{ formatMoney(currentReceipt.receiptPrice) }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptPhone)" class="receipt-item">
          <span class="receipt-label">收票人手机：</span>
          <span class="receipt-value mgmt-tabular">{{ currentReceipt.receiptPhone }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptEmail)" class="receipt-item">
          <span class="receipt-label">收票人邮箱：</span>
          <span class="receipt-value">{{ currentReceipt.receiptEmail }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.serialNo)" class="receipt-item">
          <span class="receipt-label">百望流水号：</span>
          <span class="receipt-value mgmt-tabular">{{ currentReceipt.serialNo }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.digitInvoiceNo)" class="receipt-item">
          <span class="receipt-label">数电发票号：</span>
          <span class="receipt-value mgmt-tabular">{{ currentReceipt.digitInvoiceNo }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.invoiceAddress)" class="receipt-item">
          <span class="receipt-label">发票附件：</span>
          <span class="receipt-value">
            <el-button link type="primary" class="mgmt-action-link" @click="openUrl(currentReceipt.invoiceAddress)">
              查看/下载 PDF
            </el-button>
          </span>
        </div>
        <div v-if="hasValue(currentReceipt.failReason)" class="receipt-item">
          <span class="receipt-label">失败原因：</span>
          <span class="receipt-value mgmt-money-out">{{ currentReceipt.failReason }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.redSerialNo)" class="receipt-item">
          <span class="receipt-label">红票流水号：</span>
          <span class="receipt-value mgmt-tabular">{{ currentReceipt.redSerialNo }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.redPdfUrl)" class="receipt-item">
          <span class="receipt-label">红票附件：</span>
          <span class="receipt-value">
            <el-button link type="primary" class="mgmt-action-link" @click="openUrl(currentReceipt.redPdfUrl)">
              查看红字发票 PDF
            </el-button>
          </span>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import * as API_Finance from "@/api/finance";
import { formatInteger, formatMoney } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "finance-receipt" });

const loading = ref(false);
const data = ref([]);
const total = ref(0);
const detailVisible = ref(false);
const detailLoading = ref(false);
const currentReceipt = ref({});
const electronicMode = ref({ enabled: false, issuerMode: "STORE" });

const searchForm = ref({
  pageNumber: 1,
  pageSize: 10,
  sort: "createTime",
  order: "desc",
  orderSn: "",
  memberName: "",
  receiptTitle: "",
  receiptStatus: "",
});

function hasValue(val) {
  return val !== null && val !== undefined && String(val).trim() !== "";
}

function receiptStatusText(status) {
  const map = { 0: "未开票", 1: "已开票", 2: "开票中", 3: "开票失败", 4: "已冲红" };
  return map[Number(status)] || "未开票";
}

function receiptStatusTagType(status) {
  const map = { 0: "warning", 1: "success", 2: "primary", 3: "danger", 4: "info" };
  return map[Number(status)] || "warning";
}

function orderStatusText(status) {
  const map = {
    UNPAID: "未付款",
    PAID: "已付款",
    UNDELIVERED: "待发货",
    DELIVERED: "已发货",
    COMPLETED: "已完成",
    TAKE: "待核验",
    CANCELLED: "已取消",
  };
  return map[status] || status;
}

function orderStatusTagType(status) {
  const map = {
    UNPAID: "danger",
    PAID: "primary",
    UNDELIVERED: "info",
    DELIVERED: "info",
    COMPLETED: "success",
    TAKE: "warning",
    CANCELLED: "danger",
  };
  return map[status] || "info";
}

function canInvoicing(row) {
  if (!row) return false;
  return row.orderStatus === "COMPLETED" && Number(row.receiptStatus) === 0;
}

function openUrl(url) {
  if (url) window.open(url, "_blank");
}

function loadMode() {
  API_Finance.getManagerElectronicInvoiceMode()
    .then((res) => {
      if (res && res.success && res.result) {
        electronicMode.value = {
          enabled: !!res.result.enabled,
          issuerMode: res.result.issuerMode || "STORE",
        };
      }
    })
    .catch(() => {});
}

function getData() {
  loading.value = true;
  API_Finance.getManagerReceiptPage(searchForm.value)
    .then((res) => {
      if (res && res.success && res.result) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleSearch() {
  searchForm.value.pageNumber = 1;
  getData();
}

function handleSizeChange(size) {
  searchForm.value.pageSize = size;
  searchForm.value.pageNumber = 1;
  getData();
}

function handleReset() {
  searchForm.value = {
    pageNumber: 1,
    pageSize: 10,
    sort: "createTime",
    order: "desc",
    orderSn: "",
    memberName: "",
    receiptTitle: "",
    receiptStatus: "",
  };
  getData();
}

async function openDetailModal(row) {
  currentReceipt.value = { ...row };
  detailVisible.value = true;
  detailLoading.value = true;
  try {
    const res = await API_Finance.getManagerReceiptDetail(row.id);
    if (res && res.success && res.result) {
      currentReceipt.value = { ...row, ...res.result };
    }
  } finally {
    detailLoading.value = false;
  }
}

async function handleElectronicIssue(row) {
  if (!canInvoicing(row)) return;
  try {
    await ElMessageBox.confirm(`确认向百望提交订单「${row.orderSn}」的电子发票开具申请？`, "电子开票确认", {
      type: "info",
    });
  } catch {
    return;
  }
  loading.value = true;
  try {
    const res = await API_Finance.issueManagerElectronicInvoice(row.id);
    if (res && res.success) {
      ElMessage.success("已提交百望开票申请，系统将通过定时任务自动同步开票结果");
      getData();
    }
  } finally {
    loading.value = false;
  }
}

async function handleElectronicRetry(row) {
  loading.value = true;
  try {
    const res = await API_Finance.retryManagerElectronicInvoice(row.id);
    if (res && res.success) {
      ElMessage.success("已重新推送百望开具");
      getData();
    }
  } finally {
    loading.value = false;
  }
}

async function handleElectronicRed(row) {
  try {
    await ElMessageBox.confirm(`确认对订单「${row.orderSn}」的电子发票执行全额快捷冲红？`, "冲红确认", {
      type: "warning",
    });
  } catch {
    return;
  }
  loading.value = true;
  try {
    const res = await API_Finance.fastRedManagerElectronicInvoice(row.id, { redInvoiceLabel: "1" });
    if (res && res.success) {
      ElMessage.success("已提交百望快捷冲红申请");
      getData();
    }
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadMode();
  getData();
});
</script>

<style scoped lang="scss">
.receipt-tip {
  margin-bottom: 14px;
}

.receipt-modal-content {
  max-height: 460px;
  overflow-y: auto;
}

.receipt-item {
  display: flex;
  margin-bottom: 12px;
  line-height: 22px;
}

.receipt-label {
  width: 110px;
  color: var(--lili-text-secondary, #606266);
  flex-shrink: 0;
  text-align: right;
}

.receipt-value {
  flex: 1;
  color: var(--lili-text-primary, #303133);
  word-break: break-all;
}
</style>
