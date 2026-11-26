<template>
  <div class="member-withdraw-apply-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="filter-card">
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
              <el-input v-model="searchForm.memberId" placeholder="请输入客户ID" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="客户名称" prop="memberName">
              <el-input v-model="searchForm.memberName" placeholder="请输入客户名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="申请编号" prop="sn">
              <el-input v-model="searchForm.sn" placeholder="请输入申请编号" clearable />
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
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="12" :xl="12">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 提现申请数据表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="total-count">共 <strong class="total-num">{{ total }}</strong> 条提现申请</span>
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
        <!-- 会员信息：名称与 ID 分层展示 -->
        <el-table-column label="会员信息" min-width="210">
          <template #default="{ row }">
            <div v-if="row" class="cell-stack">
              <span class="cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="cell-secondary tabular-num" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 申请编号 -->
        <el-table-column prop="sn" label="申请编号" min-width="200">
          <template #default="{ row }">
            <span v-if="row" class="sn-primary tabular-num" :title="row.sn">
              {{ row.sn || "-" }}
            </span>
          </template>
        </el-table-column>

        <!-- 申请提现金额 -->
        <el-table-column
          label="申请金额"
          width="150"
          align="right"
          sortable="custom"
          prop="applyMoney"
        >
          <template #default="{ row }">
            <span v-if="row" class="apply-money-text">¥ {{ formatMoney(row.applyMoney) }}</span>
          </template>
        </el-table-column>

        <!-- 提现状态 -->
        <el-table-column label="提现状态" width="116" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="applyStatusTagType(row.applyStatus)"
              size="small"
              effect="light"
            >
              {{ applyStatusText(row.applyStatus) }}
            </el-tag>
            <span v-else class="empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 申请与审核时间分层对比，保留按申请时间排序 -->
        <el-table-column label="时间信息" width="212" sortable="custom" prop="createTime">
          <template #default="{ row }">
            <div v-if="row" class="time-stack">
              <span class="time-line tabular-num">
                <span class="time-label">申请</span>{{ row.createTime || "-" }}
              </span>
              <span class="time-line is-sub tabular-num">
                <span class="time-label">审核</span>{{ row.inspectTime || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" width="156" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="row-actions">
              <el-button
                v-if="row.applyStatus === 'APPLY'"
                link
                type="primary"
                class="action-link"
                @click="openAudit(row)"
              >
                审核
              </el-button>
              <el-button v-else link type="primary" class="action-link" @click="openQuery(row)">
                查看
              </el-button>
              <template v-if="row.memberId">
                <span class="op-split" aria-hidden="true">|</span>
                <el-button
                  link
                  type="primary"
                  class="action-link"
                  @click="viewMemberDetail(row)"
                >
                  客户详情
                </el-button>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="pagination-wrap mt_10">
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
      width="520px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <div class="dialog-body">
        <el-descriptions :column="1" border size="small" class="custom-dialog-descriptions">
          <el-descriptions-item label="申请编号">
            <span class="tabular-num">{{ showList.sn || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户ID">
            <span class="tabular-num">{{ showList.memberId || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户名称">
            <span class="font-semibold">{{ showList.memberName || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="申请金额">
            <span class="money-text font-semibold tabular-num">
              ¥ {{ formatMoney(showList.applyMoney) }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">
            <span class="tabular-num">{{ showList.createTime || "-" }}</span>
          </el-descriptions-item>
        </el-descriptions>

        <div class="remark-form-item">
          <div class="remark-label">审核备注说明（拒绝时必填）：</div>
          <el-input
            v-model="audit"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="请输入审核备注说明..."
          />
        </div>
      </div>
      <template #footer>
        <el-button @click="roleModalVisible = false">取消</el-button>
        <el-button type="danger" :loading="submitLoading" @click="submitRole(false)">
          拒绝
        </el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitRole(true)">
          通过
        </el-button>
      </template>
    </el-dialog>

    <!-- 查看详情弹窗 -->
    <el-dialog
      v-model="queryModalVisible"
      title="提现申请详情"
      width="520px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <div class="dialog-body">
        <el-descriptions :column="1" border size="small" class="custom-dialog-descriptions">
          <el-descriptions-item label="申请编号">
            <span class="tabular-num">{{ showList.sn || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户ID">
            <span class="tabular-num">{{ showList.memberId || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="客户名称">
            <span class="font-semibold">{{ showList.memberName || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="申请金额">
            <span class="money-text font-semibold tabular-num">
              ¥ {{ formatMoney(showList.applyMoney) }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="提现状态">
            <el-tag :type="applyStatusTagType(showList.applyStatus)" size="small" effect="light">
              {{ paramTypeFilter(showList.applyStatus) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">
            <span class="tabular-num">{{ showList.createTime || "-" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="审核时间">
            <span class="tabular-num">{{ showList.inspectTime || "-" }}</span>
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
import { ElMessage } from "element-plus";

defineOptions({ name: "withdrawApply" });

const route = useRoute();
const searchFormRef = ref(null);
const table = ref(null);
const selectDate = ref(null);

const audit = ref("");
const roleModalVisible = ref(false);
const queryModalVisible = ref(false);
const submitLoading = ref(false);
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

/** 以元展示提现申请金额，保留两位小数并使用千分位；不改变金额计算口径。 */
function formatMoney(val) {
  const num = Number(val || 0);
  return num.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function viewMemberDetail(row) {
  if (!row || !row.memberId) return;
  customRouterPush({ name: "member-detail", query: { id: row.memberId } });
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
  const params = {
    applyId: showList.value.id,
    result: res,
    remark: audit.value ? audit.value.trim() : "",
  };
  if (res === false && !params.remark) {
    ElMessage.error("审核拒绝时备注说明不能为空");
    return;
  }
  submitLoading.value = true;
  withdrawApply(params)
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
    });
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
.filter-card {
  :deep(.el-card__body) {
    padding: 18px 20px 2px;
  }
  .el-form-item {
    margin-bottom: 16px;
  }
  :deep(.el-input),
  :deep(.el-select),
  :deep(.el-date-editor) {
    width: 100%;
  }
  .search-btn {
    margin-left: 0;
  }
  .form-actions :deep(.el-form-item__content) {
    margin-left: 0 !important;
    justify-content: flex-end;
    gap: 8px;
  }
  .form-actions :deep(.el-button + .el-button) {
    margin-left: 0;
  }
}
.total-count {
  color: #606266;
  font-size: 13px;
}
.total-num {
  color: #303133;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cell-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.cell-primary {
  color: #303133;
  font-weight: 600;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sn-primary {
  color: #303133;
  font-weight: 500;
  font-size: 13px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
}
.cell-secondary {
  color: #606266;
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tabular-num {
  font-variant-numeric: tabular-nums;
}
.font-semibold {
  font-weight: 600;
}
.apply-money-text {
  color: #c93b3b;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.time-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.time-line {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #303133;
  font-size: 12px;
  line-height: 1.45;
  white-space: nowrap;
  &.is-sub {
    color: #606266;
  }
}
.time-label {
  color: #909399;
  flex-shrink: 0;
}
.empty-dash {
  color: #909399;
}
.row-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.op-split {
  color: #dcdfe6;
  font-size: 12px;
  user-select: none;
}
.action-link {
  padding: 2px 4px;
  font-weight: 400;
  margin-left: 0;
}
.action-link:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 4px;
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
  font-size: 13px;
  color: #606266;
  margin-bottom: 8px;
}
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  padding-top: 6px;
  overflow-x: auto;
}
</style>
