<template>
  <div class="member-wallet-log-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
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
              <el-input
                v-model="searchForm.memberId"
                name="wallet-member-id"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入客户ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="5" :xl="5">
            <el-form-item label="客户名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                name="wallet-member-name"
                autocomplete="off"
                placeholder="请输入客户名称"
                clearable
              />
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
                aria-label="变动时间范围"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="5" :xl="5">
            <el-form-item class="form-actions">
              <el-button type="primary" :loading="loading" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 变动记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 条明细</span>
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
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 变动金额 -->
        <el-table-column label="变动金额" width="160" align="right" prop="money">
          <template #default="{ row }">
            <template v-if="row">
              <span v-if="row.money > 0" class="mgmt-money-in">
                +¥ {{ formatMoney(row.money) }}
              </span>
              <span v-else-if="row.money < 0" class="mgmt-money-out">
                -¥ {{ formatMoney(Math.abs(row.money)) }}
              </span>
              <span v-else class="mgmt-money-muted">¥ 0.00</span>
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
            <span v-else class="mgmt-empty-dash">-</span>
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
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 变动时间 -->
        <el-table-column prop="createTime" label="变动时间" width="176" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ (row && row.createTime) || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" width="108" align="center" fixed="right">
          <template #default="{ row }">
            <template v-if="row">
              <router-link
                v-if="row.memberId"
                v-slot="{ href }"
                :to="{ name: 'member-detail', query: { id: row.memberId } }"
                custom
              >
                <a :href="href" class="advance-router-link" @click="handleDetailClick($event, row)">
                  客户详情
                </a>
              </router-link>
              <span v-else class="mgmt-empty-dash">—</span>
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
import { getUserWallet } from "@/api/member";
import { customRouterPush } from "@/utils/filters";
import { formatMoney } from "@/utils/formatters";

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

  &:hover {
    background-color: #f5f7fa;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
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

.detail-text {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  line-height: 1.5;
}

.wallet-detail-full {
  margin: 0;
  color: #303133;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 50vh;
  overflow-y: auto;
  overscroll-behavior: contain;
}
</style>
