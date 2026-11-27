<template>
  <div class="member-experience-log-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="84px"
        class="experience-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="9" :lg="7" :xl="6">
            <el-form-item label="客户手机号" prop="memberMobile">
              <el-input
                v-model="searchForm.memberMobile"
                name="experience-member-mobile"
                type="tel"
                inputmode="tel"
                autocomplete="off"
                :spellcheck="false"
                clearable
                placeholder="请输入客户手机号"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="9" :lg="7" :xl="6">
            <el-form-item label="规则类型" prop="ruleKey">
              <el-select
                v-model="searchForm.ruleKey"
                name="experience-rule-key"
                clearable
                filterable
                placeholder="全部规则"
              >
                <el-option label="全部规则" value="" />
                <el-option
                  v-for="item in ruleOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="6" :lg="10" :xl="12">
            <el-form-item class="form-actions">
              <el-button type="primary" :loading="loading" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 经验值记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 条经验值记录</span>
      </list-action-bar>

      <el-table
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无客户经验值记录"
        style="width: 100%"
      >
        <!-- 会员信息：名称、手机号与 ID 分层展示 -->
        <el-table-column label="会员信息" min-width="230">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <div class="member-primary-line">
                <span class="mgmt-cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
                <span
                  v-if="row.memberMobile || row.mobile"
                  class="member-mobile mgmt-tabular"
                >
                  {{ row.memberMobile || row.mobile }}
                </span>
              </div>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 规则名称 -->
        <el-table-column label="规则类型" width="124" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && (row.ruleName || findRuleName(row.ruleKey))"
              size="small"
              type="info"
              effect="light"
            >
              {{ row.ruleName || findRuleName(row.ruleKey) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 变动经验值 -->
        <el-table-column label="变动经验值" width="120" align="right">
          <template #default="{ row }">
            <template v-if="row">
              <span v-if="getDelta(row) > 0" class="mgmt-money-in">
                +{{ formatInteger(getDelta(row)) }}
              </span>
              <span v-else-if="getDelta(row) < 0" class="mgmt-money-out">
                -{{ formatInteger(Math.abs(getDelta(row))) }}
              </span>
              <span v-else class="mgmt-money-muted">0</span>
            </template>
          </template>
        </el-table-column>

        <!-- 变动前 / 变动后经验值对比 -->
        <el-table-column label="变动前 / 后" width="180" align="right">
          <template #default="{ row }">
            <div v-if="row" class="exp-transition mgmt-tabular">
              <span class="exp-before">
                {{ row.beforeExperience != null ? formatInteger(row.beforeExperience) : "-" }}
              </span>
              <span class="exp-arrow" aria-hidden="true">→</span>
              <span class="exp-after">{{ formatInteger(row.experience ?? 0) }}</span>
            </div>
          </template>
        </el-table-column>

        <!-- 操作说明 / 备注 -->
        <el-table-column label="操作说明" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="content-text">
              {{ row ? row.content || row.remark || row.description || "-" : "-" }}
            </span>
          </template>
        </el-table-column>

        <!-- 创建时间 -->
        <el-table-column prop="createTime" label="创建时间" width="176" align="center">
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
                <a :href="href" class="exp-router-link" @click="handleDetailClick($event, row)">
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
import * as API_Member from "@/api/member";
import { customRouterPush } from "@/utils/filters";
import { formatInteger } from "@/utils/formatters";

const ruleOptions = [
  { value: "CONSUME", label: "消费" },
  { value: "REGISTER", label: "注册" },
  { value: "SIGN_IN", label: "签到" },
  { value: "COMMENT", label: "评价" },
  { value: "SHARE", label: "分享商城" },
  { value: "PROFILE", label: "完善信息" },
  { value: "FOLLOW_STORE", label: "关注店铺" },
  { value: "BIND_WECHAT", label: "绑定微信" },
  { value: "ADD_ADDRESS", label: "添加收货地址" },
  { value: "SHARE_REGISTER", label: "分享注册" },
  { value: "SHARE_BUY", label: "分享购买" },
];

defineOptions({ name: "memberGradeExperienceLog" });

const searchFormRef = ref(null);

const { loading, data, total, searchForm, getDataList: getData, resetSearch } = useTable(
  API_Member.getMemberExperienceByPage,
  {
    pageSize: 20,
    immediate: false,
    form: { memberMobile: "", ruleKey: "" },
    beforeRequest: buildParams,
  }
);

/** 获取单条记录的经验值变动量（兼容 variableExperience 与 value 字段）。 */
function getDelta(row) {
  return Number(row?.variableExperience ?? row?.value ?? 0);
}

function findRuleName(ruleKey) {
  const hit = ruleOptions.find((item) => item.value === ruleKey);
  return hit ? hit.label : ruleKey || "";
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

function buildParams(base = searchForm) {
  const params = {
    pageNumber: base.pageNumber,
    pageSize: base.pageSize,
  };
  if (base.memberMobile) params.mobile = base.memberMobile.trim();
  if (base.ruleKey) params.ruleKey = base.ruleKey;
  return params;
}

function handleSearch() {
  searchForm.pageNumber = 1;
  getData();
}

function handleReset() {
  searchForm.memberMobile = "";
  searchForm.ruleKey = "";
  searchForm.pageNumber = 1;
  resetSearch();
}

function changePage(v) {
  searchForm.pageNumber = v;
  getData();
}

function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getData();
}

onMounted(() => {
  getData();
});
</script>

<style lang="scss" scoped>
.member-primary-line {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.member-mobile {
  color: #606266;
  font-size: 12px;
  flex-shrink: 0;
}
.exp-transition {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  white-space: nowrap;
}
.exp-before {
  color: #606266;
  font-size: 13px;
}
.exp-arrow {
  color: #909399;
  font-size: 12px;
}
.exp-after {
  color: #303133;
  font-weight: 600;
  font-size: 13px;
}
.content-text {
  color: #303133;
}
.exp-router-link {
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
