<template>
  <div class="member-withdraw-apply-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="withdraw-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="客户ID" prop="memberId">
              <el-input
                v-model="searchForm.memberId"
                name="withdraw-member-id"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入客户ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="客户名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                name="withdraw-member-name"
                autocomplete="off"
                placeholder="请输入客户名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="申请编号" prop="sn">
              <el-input
                v-model="searchForm.sn"
                name="withdraw-sn"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入申请编号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="提现状态" prop="applyStatus">
              <el-select v-model="searchForm.applyStatus" placeholder="全部状态" clearable>
                <el-option label="全部" value="" />
                <el-option label="申请中" value="APPLY" />
                <el-option label="审核通过" value="VIA_AUDITING" />
                <el-option label="提现成功" value="SUCCESS" />
                <el-option label="用户确认" value="WAIT_USER_CONFIRM" />
                <el-option label="审核拒绝" value="FAIL_AUDITING" />
                <el-option label="提现失败" value="ERROR" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="16" :lg="12" :xl="12">
            <el-form-item label="申请时间">
              <el-date-picker
                v-model="selectDate"
                type="datetimerange"
                value-format="YYYY-MM-DD HH:mm:ss"
                clearable
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                aria-label="申请时间范围"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="12" :xl="12">
            <el-form-item class="form-actions">
              <el-button type="primary" :loading="loading" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 提现申请数据表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 条提现申请</span>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无会员提现申请"
        style="width: 100%"
        @sort-change="changeSort"
      >
        <!-- 客户信息：名称与 ID 分层展示 -->
        <el-table-column label="客户信息" min-width="176">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 申请编号 -->
        <el-table-column prop="sn" label="申请编号" min-width="176">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-sn-primary mgmt-tabular" :title="row.sn">
              {{ row.sn || "-" }}
            </span>
          </template>
        </el-table-column>

        <!-- 申请提现金额 -->
        <el-table-column
          label="申请金额"
          width="132"
          align="right"
          sortable="custom"
          prop="applyMoney"
        >
          <template #default="{ row }">
            <span v-if="row" class="mgmt-money-out">¥ {{ formatMoney(row.applyMoney) }}</span>
          </template>
        </el-table-column>

        <!-- 提现状态 -->
        <el-table-column label="提现状态" width="104" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="applyStatusTagType(row.applyStatus)"
              size="small"
              effect="light"
            >
              {{ applyStatusText(row.applyStatus) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 申请与审核时间分层对比，保留按申请时间排序 -->
        <el-table-column label="时间信息" width="196" sortable="custom" prop="createTime">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">申请</span>{{ row.createTime || "-" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">审核</span>{{ row.inspectTime || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" width="140" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                v-if="row.applyStatus === 'APPLY'"
                link
                type="primary"
                class="mgmt-action-link"
                @click="openAudit(row)"
              >
                审核
              </el-button>
              <el-button v-else link type="primary" class="mgmt-action-link" @click="openQuery(row)">
                查看
              </el-button>
              <template v-if="row.memberId">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <router-link
                  v-slot="{ href }"
                  :to="{ name: 'member-detail', query: { id: row.memberId } }"
                  custom
                >
                  <a :href="href" class="advance-router-link" @click="handleDetailClick($event, row)">
                    客户详情
                  </a>
                </router-link>
              </template>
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

    <!-- 审核弹窗 -->
    <el-dialog
      v-model="roleModalVisible"
      title="提现申请审核"
      width="min(520px, 95vw)"
      :close-on-click-modal="false"
      :before-close="handleAuditDialogBeforeClose"
      class="withdraw-dialog"
      destroy-on-close
    >
      <div class="dialog-body">
        <el-descriptions :column="1" border size="small" class="custom-dialog-descriptions">
          <el-descriptions-item label="申请编号">
            <span class="mgmt-tabular">{{ showList.sn || "—" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户ID">
            <span class="mgmt-tabular">{{ showList.memberId || "—" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户名称">
            <span class="font-semibold">{{ showList.memberName || "—" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="申请金额">
            <span class="money-text font-semibold mgmt-tabular">
              ¥ {{ formatMoney(showList.applyMoney) }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">
            <span class="mgmt-tabular">{{ showList.createTime || "—" }}</span>
          </el-descriptions-item>
        </el-descriptions>

        <div class="remark-form-item">
          <label for="withdraw-audit-remark" class="remark-label">审核备注说明（拒绝时必填）：</label>
          <el-input
            id="withdraw-audit-remark"
            v-model="audit"
            name="withdraw-audit-remark"
            autocomplete="off"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="请输入审核备注说明…"
          />
        </div>
      </div>
      <template #footer>
        <el-button :disabled="submitLoading" @click="requestCloseAuditDialog">取消</el-button>
        <el-button
          type="danger"
          :loading="submitLoading && submitAction === 'reject'"
          :disabled="submitLoading && submitAction !== 'reject'"
          @click="submitRole(false)"
        >
          拒绝
        </el-button>
        <el-button
          type="primary"
          :loading="submitLoading && submitAction === 'approve'"
          :disabled="submitLoading && submitAction !== 'approve'"
          @click="submitRole(true)"
        >
          通过
        </el-button>
      </template>
    </el-dialog>

    <!-- 查看详情弹窗 -->
    <el-dialog
      v-model="queryModalVisible"
      title="提现申请详情"
      width="min(520px, 95vw)"
      :close-on-click-modal="false"
      class="withdraw-dialog"
      destroy-on-close
    >
      <div class="dialog-body">
        <el-descriptions :column="1" border size="small" class="custom-dialog-descriptions">
          <el-descriptions-item label="申请编号">
            <span class="mgmt-tabular">{{ showList.sn || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户ID">
            <span class="mgmt-tabular">{{ showList.memberId || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户名称">
            <span class="font-semibold">{{ showList.memberName || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="申请金额">
            <span class="money-text font-semibold mgmt-tabular">
              ¥ {{ formatMoney(showList.applyMoney) }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="提现状态">
            <el-tag :type="applyStatusTagType(showList.applyStatus)" size="small" effect="light">
              {{ paramTypeFilter(showList.applyStatus) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">
            <span class="mgmt-tabular">{{ showList.createTime || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="审核时间">
            <span class="mgmt-tabular">{{ showList.inspectTime || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="审核备注">
            <span>{{ showList.inspectRemark || "暂无备注" }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button @click="queryModalVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import ListActionBar from "@/components/list-action-bar.vue";
import { useTable } from "@/utils/useTable";
import { getUserWithdrawApply, withdrawApply } from "@/api/member";
import { customRouterPush } from "@/utils/filters";
import { formatMoney } from "@/utils/formatters";
import { ElMessage, ElMessageBox } from "element-plus";

defineOptions({ name: "withdrawApply" });

const route = useRoute();
const searchFormRef = ref(null);
const table = ref(null);
const selectDate = ref(null);

const audit = ref("");
const roleModalVisible = ref(false);
const queryModalVisible = ref(false);
const submitLoading = ref(false);
const submitAction = ref("");
const showList = ref({});

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getUserWithdrawApply,
  {
    pageSize: 20,
    immediate: false,
    form: {
      sort: "createTime",
      order: "desc",
      memberId: "",
      memberName: "",
      sn: "",
      applyStatus: "",
      startDate: "",
      endDate: "",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      if (selectDate.value && selectDate.value.length === 2) {
        params.startDate = selectDate.value[0];
        params.endDate = selectDate.value[1];
      } else {
        params.startDate = "";
        params.endDate = "";
      }
      return params;
    },
  }
);

function viewMemberDetail(row) {
  if (!row || !row.memberId) return;
  customRouterPush({ name: "member-detail", query: { id: row.memberId } });
}

/** 保留中键及组合键新标签页打开，普通左键沿用系统路由策略。 */
function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  viewMemberDetail(row);
}

function handleAuditDialogBeforeClose(done) {
  if (submitLoading.value) return;
  if (!audit.value || !audit.value.trim()) {
    done();
    return;
  }
  ElMessageBox.confirm("当前已填写审核备注，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseAuditDialog() {
  handleAuditDialogBeforeClose(() => {
    roleModalVisible.value = false;
  });
}

function paramTypeFilter(val) {
  if (val === "APPLY") return "申请中";
  if (val === "VIA_AUDITING") return "审核通过(提现成功)";
  if (val === "WAIT_USER_CONFIRM") return "用户确认";
  if (val === "FAIL_AUDITING") return "审核拒绝";
  if (val === "SUCCESS") return "提现成功";
  if (val === "ERROR") return "提现失败";
  return val || "未知状态";
}

function applyStatusText(status) {
  if (status === "APPLY") return "申请中";
  if (status === "VIA_AUDITING") return "审核通过";
  if (status === "WAIT_USER_CONFIRM") return "用户确认";
  if (status === "SUCCESS") return "提现成功";
  if (status === "ERROR") return "提现失败";
  if (status === "FAIL_AUDITING") return "审核拒绝";
  return status || "-";
}

function applyStatusTagType(status) {
  if (status === "APPLY") return "warning";
  if (status === "VIA_AUDITING") return "success";
  if (status === "WAIT_USER_CONFIRM") return "warning";
  if (status === "SUCCESS") return "primary";
  if (status === "ERROR") return "danger";
  return "danger";
}

function openAudit(row) {
  showList.value = { ...row };
  audit.value = "";
  roleModalVisible.value = true;
}

function openQuery(row) {
  showList.value = { ...row };
  queryModalVisible.value = true;
}

function submitRole(res) {
  if (submitLoading.value) return;
  const params = {
    applyId: showList.value.id,
    result: res,
    remark: audit.value ? audit.value.trim() : "",
  };
  if (res === false && !params.remark) {
    ElMessage.error("审核拒绝时备注说明不能为空");
    return;
  }
  const actionText = res ? "通过" : "拒绝";
  const amountText = formatMoney(showList.value.applyMoney);
  ElMessageBox.confirm(
    `确定${actionText}「${showList.value.memberName || showList.value.memberId || "该会员"}」的 ¥${amountText} 提现申请吗？该操作不可撤销。`,
    "审核确认",
    {
      type: "warning",
      confirmButtonText: `确定${actionText}`,
      cancelButtonText: "取消",
    }
  )
    .then(() => {
      submitAction.value = res ? "approve" : "reject";
      submitLoading.value = true;
      return withdrawApply(params)
        .then((result) => {
          const success = result === true || (result && result.success === true);
          if (success) {
            ElMessage.success("操作成功");
            roleModalVisible.value = false;
            queryModalVisible.value = false;
            audit.value = "";
            showList.value = {};
            getDataList();
          }
        })
        .finally(() => {
          submitLoading.value = false;
          submitAction.value = "";
        });
    })
    .catch(() => {});
}

function handleReset() {
  selectDate.value = null;
  searchForm.memberId = "";
  searchForm.memberName = "";
  searchForm.sn = "";
  searchForm.applyStatus = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  searchForm.pageNumber = 1;
  resetSearch();
}

function changeSort(e) {
  searchForm.sort = e.prop || e.key || "createTime";
  searchForm.order = e.order === "ascending" ? "asc" : e.order === "descending" ? "desc" : "";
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

function selectDateRange(v) {
  if (v && v.length === 2) {
    searchForm.startDate = v[0];
    searchForm.endDate = v[1];
  } else {
    searchForm.startDate = "";
    searchForm.endDate = "";
  }
}

onMounted(() => {
  if (route.query && route.query.applyStatus) {
    searchForm.applyStatus = route.query.applyStatus;
  }
  getDataList();
});
</script>

<style lang="scss" scoped>
.font-semibold {
  font-weight: 600;
}
.custom-dialog-descriptions {
  :deep(.el-descriptions__label) {
    width: 100px;
    background-color: #fafafa;
    color: #606266;
  }
  .money-text {
    font-size: 15px;
    color: #c93b3b;
  }
}
.remark-form-item {
  margin-top: 16px;
}
.remark-label {
  display: block;
  font-size: 13px;
  color: #606266;
  margin-bottom: 8px;
}
.advance-router-link {
  color: var(--el-color-primary, #409eff);
  text-decoration: none;
  font-size: 13px;

  &:hover {
    color: var(--el-color-primary-light-3, #79bbff);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}
.withdraw-dialog {
  :deep(.el-dialog__body) {
    overscroll-behavior: contain;
  }
}
</style>
