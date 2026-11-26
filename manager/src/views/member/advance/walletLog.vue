<template>
  <div class="member-wallet-log-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="wallet-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="12" :lg="5" :xl="5">
            <el-form-item label="客户ID" prop="memberId">
              <el-input v-model="searchForm.memberId" placeholder="请输入客户ID" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="5" :xl="5">
            <el-form-item label="客户名称" prop="memberName">
              <el-input v-model="searchForm.memberName" placeholder="请输入客户名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="16" :lg="9" :xl="9">
            <el-form-item label="变动时间">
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
          <el-col :xs="24" :sm="24" :md="8" :lg="5" :xl="5">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 变动记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="total-count">共 <strong class="total-num">{{ total }}</strong> 条明细</span>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无预存款变动记录"
        style="width: 100%"
      >
        <!-- 名称与 ID 分层，保留流水返回的客户信息。 -->
        <el-table-column label="会员信息" min-width="220">
          <template #default="{ row }">
            <div v-if="row" class="member-info">
              <span class="member-name" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="member-id" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 变动金额 -->
        <el-table-column label="变动金额" width="160" align="right" prop="money">
          <template #default="{ row }">
            <template v-if="row">
              <span v-if="row.money > 0" class="money-increase">
                +¥ {{ formatMoney(row.money) }}
              </span>
              <span v-else-if="row.money < 0" class="money-decrease">
                -¥ {{ formatMoney(Math.abs(row.money)) }}
              </span>
              <span v-else class="money-zero">¥ 0.00</span>
            </template>
          </template>
        </el-table-column>

        <!-- 业务类型 -->
        <el-table-column label="业务类型" width="120" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="getServiceTagType(row.serviceType)"
              size="small"
              effect="light"
            >
              {{ serviceTypeText(row.serviceType) }}
            </el-tag>
            <span v-else>-</span>
          </template>
        </el-table-column>

        <!-- 日志详细说明 -->
        <el-table-column label="变动说明" min-width="300">
          <template #default="{ row }">
            <el-popover
              v-if="row && row.detail"
              trigger="click"
              placement="top-start"
              width="min(420px, calc(100vw - 32px))"
              title="完整变动说明"
              :show-after="0"
              :hide-after="0"
            >
              <p class="wallet-detail-full">{{ row.detail }}</p>
              <template #reference>
                <button
                  type="button"
                  class="detail-preview"
                  :title="row.detail"
                  aria-label="查看完整变动说明"
                >
                  <span class="detail-text">{{ row.detail }}</span>
                </button>
              </template>
            </el-popover>
            <span v-else class="empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 变动时间 -->
        <el-table-column prop="createTime" label="变动时间" width="176" align="center">
          <template #default="{ row }">
            <span class="time-text">{{ (row && row.createTime) || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" width="108" align="center" fixed="right">
          <template #default="{ row }">
            <template v-if="row">
              <el-button
                v-if="row.memberId"
                link
                type="primary"
                class="action-link"
                @click="viewMemberDetail(row)"
              >
                客户详情
              </el-button>
              <span v-else class="empty-dash">-</span>
            </template>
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
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import { useTable } from "@/utils/useTable";
import { getUserWallet } from "@/api/member";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "walletLog" });

const searchFormRef = ref(null);
const table = ref(null);
const selectDate = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getUserWallet,
  {
    pageSize: 20,
    immediate: false,
    form: {
      sort: "createTime",
      order: "desc",
      memberId: "",
      memberName: "",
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

function serviceTypeText(type) {
  if (type === "WALLET_WITHDRAWAL") return "余额提现";
  if (type === "WALLET_PAY") return "余额支付";
  if (type === "WALLET_REFUND") return "余额退款";
  if (type === "WALLET_RECHARGE") return "余额充值";
  return "佣金提成";
}

function getServiceTagType(type) {
  if (type === "WALLET_RECHARGE") return "success";
  if (type === "WALLET_REFUND") return "primary";
  if (type === "WALLET_PAY") return "warning";
  if (type === "WALLET_WITHDRAWAL") return "danger";
  return "info";
}

/** 以元展示流水金额，保留两位小数并使用千分位；不改变金额计算口径。 */
function formatMoney(val) {
  const num = Number(val || 0);
  return num.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function viewMemberDetail(row) {
  if (!row || !row.memberId) return;
  customRouterPush({ name: "member-detail", query: { id: row.memberId } });
}

function handleReset() {
  selectDate.value = null;
  searchForm.memberId = "";
  searchForm.memberName = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  searchForm.pageNumber = 1;
  resetSearch();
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
.member-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.member-name {
  color: #303133;
  font-weight: 600;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.member-id {
  color: #606266;
  font-size: 12px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.money-increase,
.money-decrease,
.money-zero {
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.money-increase {
  color: #2f7d32;
}
.money-decrease {
  color: #c93b3b;
}
.money-zero {
  color: #606266;
}
.detail-preview {
  display: block;
  width: 100%;
  padding: 2px 4px;
  margin: -2px -4px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  text-align: left;
  font: inherit;
  color: #303133;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.detail-preview:hover {
  background-color: #f5f7fa;
}
.detail-text {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.detail-preview:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
}
.wallet-detail-full {
  margin: 0;
  color: #303133;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 50vh;
  overflow-y: auto;
}
.time-text {
  color: #606266;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.empty-dash {
  color: #909399;
}
.action-link {
  padding: 2px 4px;
  font-weight: 400;
}
.action-link:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 4px;
}
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  padding-top: 6px;
  overflow-x: auto;
}
</style>
