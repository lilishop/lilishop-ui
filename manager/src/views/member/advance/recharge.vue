<template>
  <div class="member-recharge-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="recharge-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="4">
            <el-form-item label="客户ID" prop="memberId">
              <el-input v-model="searchForm.memberId" placeholder="请输入客户ID" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="4">
            <el-form-item label="客户名称" prop="memberName">
              <el-input v-model="searchForm.memberName" placeholder="请输入客户名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="5">
            <el-form-item label="充值单号" prop="rechargeSn">
              <el-input v-model="searchForm.rechargeSn" placeholder="请输入充值单号" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="16" :lg="14" :xl="7">
            <el-form-item label="充值时间">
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
          <el-col :xs="24" :sm="24" :md="8" :lg="10" :xl="4">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 充值数据表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="total-count">共 <strong class="total-num">{{ total }}</strong> 条充值记录</span>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无会员充值记录"
        style="width: 100%"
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

        <!-- 充值单号与第三方流水号分层展示 -->
        <el-table-column label="充值单号 / 流水号" min-width="230">
          <template #default="{ row }">
            <div v-if="row" class="cell-stack">
              <span class="sn-primary tabular-num" :title="row.rechargeSn">
                {{ row.rechargeSn || "-" }}
              </span>
              <span class="cell-secondary tabular-num" :title="row.receivableNo || ''">
                流水：{{ row.receivableNo || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 充值金额：保留金额口径，按支付状态区分视觉层级 -->
        <el-table-column label="充值金额" width="150" align="right" sortable prop="rechargeMoney">
          <template #default="{ row }">
            <span
              v-if="row"
              :class="[
                'recharge-money-text',
                row.payStatus === 'PAID' ? 'is-paid' : 'is-unpaid',
              ]"
            >
              +¥ {{ formatMoney(row.rechargeMoney) }}
            </span>
          </template>
        </el-table-column>

        <!-- 充值方式 -->
        <el-table-column label="充值方式" width="116" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.rechargeWay"
              :type="rechargeWayTagType(row.rechargeWay)"
              size="small"
              effect="plain"
            >
              {{ rechargeWayText(row.rechargeWay) }}
            </el-tag>
            <span v-else class="empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 支付状态 -->
        <el-table-column label="支付状态" width="108" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="row.payStatus === 'PAID' ? 'success' : 'warning'"
              size="small"
              effect="light"
            >
              {{ row.payStatus === "PAID" ? "已付款" : "未付款" }}
            </el-tag>
            <span v-else class="empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 充值与支付时间分层对比 -->
        <el-table-column label="时间信息" width="212">
          <template #default="{ row }">
            <div v-if="row" class="time-stack">
              <span class="time-line tabular-num">
                <span class="time-label">充值</span>{{ row.createTime || "-" }}
              </span>
              <span class="time-line is-sub tabular-num">
                <span class="time-label">支付</span>{{ row.payTime || "-" }}
              </span>
            </div>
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
import { getUserRecharge } from "@/api/member";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "recharge" });

const searchFormRef = ref(null);
const table = ref(null);
const selectDate = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getUserRecharge,
  {
    pageSize: 20,
    immediate: false,
    form: {
      sort: "createTime",
      order: "desc",
      memberId: "",
      memberName: "",
      rechargeSn: "",
      payStatus: "PAID",
      startDate: "",
      endDate: "",
    },
    beforeRequest: (p) => {
      const params = { ...p, payStatus: "PAID" };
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

function rechargeWayText(way) {
  if (way === "ALIPAY") return "支付宝";
  if (way === "WECHAT") return "微信支付";
  if (way === "BANK_TRANSFER") return "线下转账";
  return way || "-";
}

/** 映射充值方式的轻量语义标签类型。 */
function rechargeWayTagType(way) {
  if (way === "ALIPAY") return "primary";
  if (way === "WECHAT") return "success";
  return "info";
}

/** 以元展示充值金额，保留两位小数并使用千分位；不改变金额计算口径。 */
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
  searchForm.rechargeSn = "";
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
.recharge-money-text {
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  &.is-paid {
    color: #2f7d32;
  }
  &.is-unpaid {
    color: #606266;
  }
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
