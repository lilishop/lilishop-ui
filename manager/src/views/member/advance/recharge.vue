<template>
  <div class="member-recharge-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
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
              <el-input
                v-model="searchForm.memberId"
                name="recharge-member-id"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入客户ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="4">
            <el-form-item label="客户名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                name="recharge-member-name"
                autocomplete="off"
                placeholder="请输入客户名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="5">
            <el-form-item label="充值单号" prop="rechargeSn">
              <el-input
                v-model="searchForm.rechargeSn"
                name="recharge-sn"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入充值单号"
                clearable
              />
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
                aria-label="充值时间范围"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="10" :xl="4">
            <el-form-item class="form-actions">
              <el-button type="primary" :loading="loading" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 充值数据表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 条充值记录</span>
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
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 充值单号与第三方流水号分层展示 -->
        <el-table-column label="充值单号 / 流水号" min-width="230">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-sn-primary mgmt-tabular" :title="row.rechargeSn">
                {{ row.rechargeSn || "-" }}
              </span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.receivableNo || ''">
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
              :class="row.payStatus === 'PAID' ? 'mgmt-money-in' : 'mgmt-money-muted'"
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
              {{ formatPaymentMethod(row.rechargeWay) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">-</span>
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
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 充值与支付时间分层对比 -->
        <el-table-column label="时间信息" width="212">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">充值</span>{{ row.createTime || "-" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">支付</span>{{ row.payTime || "-" }}
              </span>
            </div>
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
import { getUserRecharge } from "@/api/member";
import { customRouterPush } from "@/utils/filters";
import { formatMoney, formatPaymentMethod } from "@/utils/formatters";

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

/** 映射充值方式的轻量语义标签类型。 */
function rechargeWayTagType(way) {
  if (way === "ALIPAY") return "primary";
  if (way === "WECHAT") return "success";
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
</style>
