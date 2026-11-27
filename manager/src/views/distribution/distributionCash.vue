<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="84px"
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :span="8">
            <el-form-item label="分销员名称" prop="memberName">
              <el-input v-model="searchForm.memberName" placeholder="请输入分销员名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="提现编号" prop="sn">
              <el-input v-model="searchForm.sn" placeholder="请输入提现编号" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8" class="mgmt-filter-actions filter-actions-right">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="cash-tab-bar">
        <el-tabs v-model="tabStatus" class="cash-tabs" @tab-change="handleTabChange">
          <el-tab-pane label="全部" name="" />
          <el-tab-pane :label="applyCountLabel" name="APPLY" />
          <el-tab-pane label="已通过" name="VIA_AUDITING" />
          <el-tab-pane label="已拒绝" name="FAIL_AUDITING" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条提现记录
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无提现记录"
        style="width: 100%"
      >
        <el-table-column prop="sn" label="提现编号" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary mgmt-tabular">{{ row.sn || "—" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="分销员" min-width="180">
          <template #default="{ row }">
            <div v-if="row" class="dist-stack">
              <span class="mgmt-cell-primary text-ellipsis" :title="row.distributionName">
                {{ row.distributionName || "—" }}
              </span>
              <span class="mgmt-cell-sub mgmt-tabular text-ellipsis" :title="row.distributionId">
                ID：{{ row.distributionId || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="申请金额" width="126" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
              ¥{{ formatMoney(row.price) }}
            </span>
          </template>
        </el-table-column>

        <el-table-column label="申请 / 处理时间" width="206">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">申</span>{{ row.createTime || "—" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">处</span>{{ row.distributionCashStatus === "APPLY" ? "待处理" : row.updateTime || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="96" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="cashStatusTagType(row.distributionCashStatus)"
            >
              {{ cashStatusText(row.distributionCashStatus) }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="90" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                v-if="row.distributionCashStatus != 'APPLY'"
                link
                type="primary"
                class="mgmt-action-link"
                @click="view(row)"
              >
                查看
              </el-button>
              <el-button
                v-else
                link
                type="primary"
                class="mgmt-action-link"
                @click="edit(row)"
              >
                审核
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>

    <el-drawer
      v-model="drawerVisible"
      :title="drawerTitle"
      size="560px"
      direction="rtl"
      :close-on-click-modal="true"
      append-to-body
      destroy-on-close
      class="cash-detail-drawer"
    >
      <div class="detail-body">
        <div class="detail-section-title">申请信息</div>
        <div class="detail-meta">
          <div class="detail-meta-row">
            <span class="detail-meta-label">编号</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.sn || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">分销员ID</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.distributionId || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">分销员名称</span>
            <span class="detail-meta-value">{{ form.distributionName || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">申请金额(元)</span>
            <span class="detail-meta-value detail-meta-price mgmt-tabular">
              {{ form.price != null ? `¥${formatMoney(form.price)}` : "—" }}
            </span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">状态</span>
            <el-tag size="small" effect="light" :type="cashStatusTagType(form.distributionCashStatus)">
              {{ cashStatusText(form.distributionCashStatus) }}
            </el-tag>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">申请时间</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.createTime || "—" }}</span>
          </div>
          <div v-if="form.updateTime && form.distributionCashStatus !== 'APPLY'" class="detail-meta-row">
            <span class="detail-meta-label">处理时间</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.updateTime || "—" }}</span>
          </div>
        </div>

        <div class="detail-section-title">银行卡信息</div>
        <div class="detail-meta">
          <div class="detail-meta-row">
            <span class="detail-meta-label">持卡人</span>
            <span class="detail-meta-value">{{ form.name || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">银行</span>
            <span class="detail-meta-value">{{ form.settlementBankAccountName || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">银行卡号</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.settlementBankAccountNum || "—" }}</span>
          </div>
        </div>

        <template v-if="handleStatus === 'edit'">
          <div class="detail-section-title">审核操作</div>
          <div class="audit-action">
            <el-radio-group v-model="result">
              <el-radio-button value="VIA_AUDITING">通过</el-radio-button>
              <el-radio-button value="FAIL_AUDITING">拒绝</el-radio-button>
            </el-radio-group>
          </div>
        </template>
      </div>

      <template v-if="handleStatus === 'edit'" #footer>
        <div class="drawer-footer">
          <el-button @click="drawerVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">提交审核</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useTable } from "@/utils/useTable";
import { auditDistributionCash, getDistributionCash } from "@/api/distribution";
import { Message, Modal } from "@/utils/message";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "distributionCash" });

const route = useRoute();
const searchFormRef = ref(null);
const table = ref(null);

const tabStatus = ref("");
const applyCount = ref(0);
const drawerVisible = ref(false);
const drawerTitle = ref("");
const result = ref("VIA_AUDITING");
const handleStatus = ref("edit");
const form = ref({
  sn: "",
  distributionId: "",
  distributionName: "",
  price: "",
  name: "",
  settlementBankAccountName: "",
  settlementBankAccountNum: "",
});
const submitLoading = ref(false);

const applyCountLabel = computed(() => {
  return applyCount.value > 0 ? `待处理(${applyCount.value})` : "待处理";
});

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getDistributionCash,
  {
    pageSize: 20,
    immediate: false,
    sort: "createTime",
    order: "desc",
    form: {
      memberName: "",
      sn: "",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      if (tabStatus.value) {
        params.distributionCashStatus = tabStatus.value;
      }
      return params;
    },
    onSuccess: () => {
      loadApplyCount();
    },
  }
);

function cashStatusText(status) {
  if (status === "APPLY") return "待处理";
  if (status === "VIA_AUDITING") return "已通过";
  if (status === "FAIL_AUDITING") return "审核拒绝";
  return "—";
}

function cashStatusTagType(status) {
  if (status === "APPLY") return "warning";
  if (status === "VIA_AUDITING") return "success";
  if (status === "FAIL_AUDITING") return "danger";
  return "info";
}

function handleTabChange(name) {
  tabStatus.value = name;
  handleSearch();
}

function handleReset() {
  tabStatus.value = "";
  resetSearch();
}

function loadApplyCount() {
  getDistributionCash({
    distributionCashStatus: "APPLY",
    pageSize: 1,
    pageNumber: 1,
  }).then((res) => {
    if (res && res.success) {
      applyCount.value = res.result?.total || 0;
    }
  });
}

function handleSubmit() {
  const resultText = result.value === "VIA_AUDITING" ? "通过" : "拒绝";
  Modal.confirm({
    title: "确认审核",
    content: "您确认要审核" + resultText + "么?",
    loading: true,
    onOk: () => {
      auditDistributionCash(form.value.id, { result: result.value }).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("审核成功");
          drawerVisible.value = false;
          getDataList();
          loadApplyCount();
        }
      });
    },
  });
}

function edit(v) {
  drawerTitle.value = "提现审核";
  handleStatus.value = "edit";
  result.value = "VIA_AUDITING";
  const formData = {};
  for (const attr in v) {
    formData[attr] = v[attr] === null ? "" : v[attr];
  }
  form.value = formData;
  drawerVisible.value = true;
}

function view(v) {
  drawerTitle.value = "提现详情";
  handleStatus.value = "view";
  const formData = {};
  for (const attr in v) {
    formData[attr] = v[attr] === null ? "" : v[attr];
  }
  form.value = formData;
  drawerVisible.value = true;
}

onMounted(() => {
  const queryTabStatus = route.query.tabStatus;
  if (queryTabStatus) {
    tabStatus.value = queryTabStatus;
  }
  getDataList();
  loadApplyCount();
});
</script>

<style lang="scss" scoped>
.filter-actions-right {
  justify-content: flex-end;
}

.cash-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.cash-tabs {
  flex: 1;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item:focus),
  :deep(.el-tabs__item:focus-visible) {
    outline: none !important;
    box-shadow: none !important;
  }
}

.dist-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.audit-action {
  margin-top: 4px;
}

.cash-detail-drawer {
  :deep(.el-drawer__body) {
    padding: 20px;
    background: #f7f8fa;
  }
}

.detail-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-section-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  padding-left: 8px;
  border-left: 3px solid var(--el-color-primary, #409eff);
  margin-top: 8px;
}

.detail-meta {
  background: #fff;
  border-radius: 6px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid #ebeef5;
}

.detail-meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.detail-meta-label {
  color: #909399;
}

.detail-meta-value {
  color: #303133;
  font-weight: 500;
  word-break: break-all;
  max-width: 340px;
  text-align: right;
}

.detail-meta-price {
  color: #f56c6c;
  font-size: 16px;
  font-weight: 600;
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
