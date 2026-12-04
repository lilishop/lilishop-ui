<!--
  用途：管理端财务中心-发票管理页面，支持查看全平台发票记录并操作百望电子开票、刷新状态、重试开票与快捷冲红
  作者：Bulbasaur
  日期：2026-12-03
-->
<template>
  <div class="search">
    <el-card>
      <el-form :model="searchForm" inline label-width="76px" @keyup.enter="handleSearch">
        <el-form-item label="订单编号">
          <el-input v-model="searchForm.orderSn" clearable placeholder="请输入订单编号" style="width: 220px" />
        </el-form-item>
        <el-form-item label="会员名称">
          <el-input v-model="searchForm.memberName" clearable placeholder="请输入会员名称" style="width: 200px" />
        </el-form-item>
        <el-form-item label="发票抬头">
          <el-input v-model="searchForm.receiptTitle" clearable placeholder="请输入发票抬头" style="width: 200px" />
        </el-form-item>
        <el-form-item label="发票状态">
          <el-select v-model="searchForm.receiptStatus" clearable placeholder="请选择" style="width: 160px">
            <el-option label="未开票" :value="0" />
            <el-option label="已开票" :value="1" />
            <el-option label="开票中" :value="2" />
            <el-option label="开票失败" :value="3" />
            <el-option label="已冲红" :value="4" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="mt_10">
      <div class="receipt-tip">
        <template v-if="!electronicMode.enabled">
          当前未开启百望电子发票，请前往「系统设置 -> 电子发票设置」完成配置并开启
        </template>
        <template v-else-if="electronicMode.issuerMode === 'PLATFORM'">
          当前模式：平台电子开票（订单完成后，由平台在此统一发起电子开票与快捷冲红，开票结果由定时任务自动同步）
        </template>
        <template v-else>
          当前模式：商家电子开票（平台管理端亦可直接协助操作电子开票与快捷冲红，开票结果由定时任务自动同步）
        </template>
      </div>

      <el-table v-loading="loading" border :data="data" style="width: 100%">
        <el-table-column prop="orderSn" label="订单号" min-width="170" show-overflow-tooltip />
        <el-table-column prop="storeName" label="商家名称" min-width="120" show-overflow-tooltip />
        <el-table-column prop="memberName" label="会员名称" min-width="110" show-overflow-tooltip />
        <el-table-column label="发票抬头" min-width="130" show-overflow-tooltip>
          <template #default="{ row }">{{ row.receiptTitle || "暂未填写" }}</template>
        </el-table-column>
        <el-table-column label="纳税人识别号" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">{{ row.taxpayerId || "暂未填写" }}</template>
        </el-table-column>
        <el-table-column label="发票金额" width="120">
          <template #default="{ row }">￥{{ row.receiptPrice ?? 0 }}</template>
        </el-table-column>
        <el-table-column label="发票状态" width="105">
          <template #default="{ row }">
            <el-tag :type="receiptStatusTagType(row.receiptStatus)">
              {{ receiptStatusText(row.receiptStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="订单状态" width="100">
          <template #default="{ row }">
            <el-tag :type="orderStatusTagType(row.orderStatus)">{{ orderStatusText(row.orderStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260" align="right" fixed="right">
          <template #default="{ row }">
            <a class="link-text" style="margin-right: 10px" @click="openDetailModal(row)">详情</a>
            <template v-if="electronicMode.enabled">
              <a
                v-if="Number(row.receiptStatus) === 0"
                class="link-text"
                style="margin-right: 10px"
                :class="{ disabled: !canInvoicing(row) }"
                @click="canInvoicing(row) && handleElectronicIssue(row)"
              >
                电子开票
              </a>
              <a
                v-if="Number(row.receiptStatus) === 3"
                class="link-text"
                style="margin-right: 10px"
                @click="handleElectronicRetry(row)"
              >
                重试开票
              </a>
              <a
                v-if="Number(row.receiptStatus) === 1 && (hasValue(row.serialNo) || hasValue(row.digitInvoiceNo))"
                class="link-text"
                style="color: #f56c6c"
                @click="handleElectronicRed(row)"
              >
                快捷冲红
              </a>
            </template>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10" style="display: flex; justify-content: flex-end">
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
          <span class="receipt-value">{{ currentReceipt.orderSn }}</span>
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
          <span class="receipt-value">{{ currentReceipt.taxpayerId }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptContent)" class="receipt-item">
          <span class="receipt-label">发票内容：</span>
          <span class="receipt-value">{{ currentReceipt.receiptContent }}</span>
        </div>
        <div class="receipt-item">
          <span class="receipt-label">发票金额：</span>
          <span class="receipt-value">￥{{ currentReceipt.receiptPrice ?? 0 }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptPhone)" class="receipt-item">
          <span class="receipt-label">收票人手机：</span>
          <span class="receipt-value">{{ currentReceipt.receiptPhone }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.receiptEmail)" class="receipt-item">
          <span class="receipt-label">收票人邮箱：</span>
          <span class="receipt-value">{{ currentReceipt.receiptEmail }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.serialNo)" class="receipt-item">
          <span class="receipt-label">百望流水号：</span>
          <span class="receipt-value">{{ currentReceipt.serialNo }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.digitInvoiceNo)" class="receipt-item">
          <span class="receipt-label">数电发票号：</span>
          <span class="receipt-value">{{ currentReceipt.digitInvoiceNo }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.invoiceAddress)" class="receipt-item">
          <span class="receipt-label">发票附件：</span>
          <span class="receipt-value">
            <a class="link-text" @click="openUrl(currentReceipt.invoiceAddress)">查看/下载 PDF</a>
          </span>
        </div>
        <div v-if="hasValue(currentReceipt.failReason)" class="receipt-item">
          <span class="receipt-label">失败原因：</span>
          <span class="receipt-value" style="color: #f56c6c">{{ currentReceipt.failReason }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.redSerialNo)" class="receipt-item">
          <span class="receipt-label">红票流水号：</span>
          <span class="receipt-value">{{ currentReceipt.redSerialNo }}</span>
        </div>
        <div v-if="hasValue(currentReceipt.redPdfUrl)" class="receipt-item">
          <span class="receipt-label">红票附件：</span>
          <span class="receipt-value">
            <a class="link-text" @click="openUrl(currentReceipt.redPdfUrl)">查看红字发票 PDF</a>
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
  padding: 8px 12px;
  color: #e6a23c;
  background: #fdf6ec;
  border: 1px solid #faecd8;
  border-radius: 4px;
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
  color: #606266;
  flex-shrink: 0;
  text-align: right;
}

.receipt-value {
  flex: 1;
  color: #303133;
  word-break: break-all;
}

.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
}

.link-text.disabled {
  color: #c0c4cc;
  cursor: not-allowed;
}
</style>
