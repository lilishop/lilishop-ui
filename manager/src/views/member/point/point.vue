<template>
  <div class="member-point-page search">
    <!-- 先选择查看范围，再展示对应筛选、列表或平台统计。 -->
    <el-tabs v-model="activeTab" class="point-tabs">
      <el-tab-pane label="会员积分" name="pointList">
        <el-card shadow="never" class="mgmt-filter-card">
          <el-form
            ref="memberSearchFormRef"
            :model="memberSearchForm"
            label-width="76px"
            @submit.prevent
            @keyup.enter="handleMemberSearch"
          >
            <el-row :gutter="16">
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="客户ID" prop="id">
                  <el-input
                    v-model="memberSearchForm.id"
                    name="point-member-id"
                    autocomplete="off"
                    :spellcheck="false"
                    placeholder="请输入客户ID"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="客户名称" prop="nickName">
                  <el-input
                    v-model="memberSearchForm.nickName"
                    name="point-member-nickname"
                    autocomplete="off"
                    placeholder="请输入客户名称"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="客户账号" prop="username">
                  <el-input
                    v-model="memberSearchForm.username"
                    name="point-member-username"
                    autocomplete="off"
                    :spellcheck="false"
                    placeholder="请输入客户账号"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="账号状态" prop="disabled">
                  <el-select v-model="memberSearchForm.disabled" clearable placeholder="全部状态">
                    <el-option label="全部" value="" />
                    <el-option label="启用" value="OPEN" />
                    <el-option label="禁用" value="CLOSE" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="积分区间">
                  <div class="point-range">
                    <el-input-number
                      v-model="memberSearchForm.minPoint"
                      aria-label="最小积分"
                      :min="0"
                      :precision="0"
                      placeholder="最小"
                      :controls="false"
                    />
                    <span class="point-range-separator" aria-hidden="true">-</span>
                    <el-input-number
                      v-model="memberSearchForm.maxPoint"
                      aria-label="最大积分"
                      :min="0"
                      :precision="0"
                      placeholder="最大"
                      :controls="false"
                    />
                  </div>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item class="form-actions">
                  <el-button class="search-btn" type="primary" :loading="memberLoading" @click="handleMemberSearch">
                    搜索
                  </el-button>
                  <el-button @click="handleMemberReset">重置</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>

        <!-- 会员积分表格 -->
        <el-card shadow="never" class="point-content-card member-list-card mt_10">
          <list-action-bar>
            <template #right>
              <span class="mgmt-total-count" aria-live="polite">
                共 <span class="mgmt-total-num">{{ memberTotal }}</span> 位会员
              </span>
            </template>
          </list-action-bar>

          <el-table
            v-loading="memberLoading"
            border
            stripe
            :data="memberData"
            empty-text="暂无会员积分数据"
            class="custom-point-table"
            style="width: 100%"
          >
            <!-- 客户名称与 ID 按层级展示，便于核对同名会员。 -->
            <el-table-column label="会员信息" min-width="260">
              <template #default="{ row }">
                <div v-if="row" class="member-info">
                  <span class="member-name" :title="row.nickName">{{ row.nickName || "-" }}</span>
                  <span class="member-id" :title="String(row.id || '')">
                    ID：{{ row.id || "-" }}
                  </span>
                </div>
              </template>
            </el-table-column>

            <!-- 客户账号 -->
            <el-table-column label="客户账号" min-width="180" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row" class="account-text">{{ row.username || "-" }}</span>
              </template>
            </el-table-column>

            <!-- 账号状态 -->
            <el-table-column label="账号状态" width="110" align="center">
              <template #default="{ row }">
                <el-tag v-if="row" :type="row.disabled === true ? 'success' : 'info'" size="small">
                  {{ row.disabled === true ? "启用" : "禁用" }}
                </el-tag>
              </template>
            </el-table-column>

            <!-- 积分余额 -->
            <el-table-column label="积分余额" width="130" align="right">
              <template #default="{ row }">
                <span v-if="row" class="point-num-text">
                  {{ formatNumber(row.point == null ? 0 : row.point) }}
                </span>
              </template>
            </el-table-column>

            <!-- 操作 -->
            <el-table-column label="操作" width="220" align="center" fixed="right">
              <template #default="{ row }">
                <template v-if="row">
                  <router-link
                    v-slot="{ href }"
                    :to="{ name: 'member-detail', query: { id: row.id } }"
                    custom
                  >
                    <a :href="href" class="link-text" @click="handleDetailClick($event, row)">
                      客户详情
                    </a>
                  </router-link>
                  <span class="op-split" aria-hidden="true">|</span>
                  <button type="button" class="link-text" @click="viewMemberHistory(row)">变动明细</button>
                </template>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-wrap mt_10">
            <el-pagination
              v-model:current-page="memberSearchForm.pageNumber"
              v-model:page-size="memberSearchForm.pageSize"
              :page-sizes="[20, 50, 100]"
              :total="memberTotal"
              layout="total, sizes, prev, pager, next, jumper"
              size="small"
              @current-change="changeMemberPage"
              @size-change="changeMemberPageSize"
            />
          </div>
        </el-card>
      </el-tab-pane>
      <el-tab-pane label="积分流水" name="pointChangeRecord">
        <el-card shadow="never" class="mgmt-filter-card">
          <el-form
            ref="searchFormRef"
            :model="searchForm"
            label-width="76px"
            @submit.prevent
            @keyup.enter="handleSearch"
          >
            <el-row :gutter="16">
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="客户ID" prop="memberId">
                  <el-input
                    v-model="searchForm.memberId"
                    name="point-history-member-id"
                    autocomplete="off"
                    :spellcheck="false"
                    placeholder="请输入客户ID"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item label="会员名称" prop="memberName">
                  <el-input
                    v-model="searchForm.memberName"
                    name="point-history-member-name"
                    autocomplete="off"
                    placeholder="请输入会员名称"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="6">
                <el-form-item class="form-actions">
                  <el-button class="search-btn" type="primary" :loading="loading" @click="handleSearch">
                    搜索
                  </el-button>
                  <el-button @click="handleHistoryReset">重置</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>

        <!-- 积分记录表格 -->
        <el-card shadow="never" class="point-content-card mt_10">
          <list-action-bar>
            <template #right>
              <span class="mgmt-total-count" aria-live="polite">
                共 <span class="mgmt-total-num">{{ total }}</span> 条明细
              </span>
            </template>
          </list-action-bar>

          <el-table
            v-loading="loading"
            border
            stripe
            :data="data"
            empty-text="暂无积分变动记录"
            ref="table"
            class="custom-point-table"
            style="width: 100%"
          >
            <!-- 保留流水返回的会员名称和 ID，不改变历史快照。 -->
            <el-table-column label="会员信息" min-width="260">
              <template #default="{ row }">
                <div v-if="row" class="member-info">
                  <span class="member-name" :title="row.memberName">
                    {{ row.memberName || "-" }}
                  </span>
                  <span class="member-id" :title="String(row.memberId || '')">
                    ID：{{ row.memberId || "-" }}
                  </span>
                </div>
              </template>
            </el-table-column>

            <!-- 操作内容/原因 -->
            <el-table-column prop="content" label="操作内容" min-width="200" show-overflow-tooltip>
              <template #default="{ row }">
                <span>{{ row ? row.content || "-" : "-" }}</span>
              </template>
            </el-table-column>

            <!-- 变动前积分 -->
            <el-table-column label="变动前积分" width="130" align="right">
              <template #default="{ row }">
                <span v-if="row" class="point-before-num">{{ formatNumber(row.beforePoint) }}</span>
              </template>
            </el-table-column>

            <!-- 变动积分 -->
            <el-table-column label="变动积分" width="130" align="right">
              <template #default="{ row }">
                <template v-if="row">
                  <el-tag
                    v-if="row.pointType === 'INCREASE'"
                    type="success"
                    size="small"
                    effect="light"
                    class="point-change-tag"
                  >
                    +{{ formatNumber(row.variablePoint) }}
                  </el-tag>
                  <el-tag v-else type="danger" size="small" effect="light" class="point-change-tag">
                    -{{ formatNumber(row.variablePoint) }}
                  </el-tag>
                </template>
              </template>
            </el-table-column>

            <!-- 变动后积分 -->
            <el-table-column label="变动后积分" width="130" align="right">
              <template #default="{ row }">
                <span v-if="row" class="point-num-text">
                  {{ formatNumber(row.point) }}
                </span>
              </template>
            </el-table-column>

            <!-- 操作时间 -->
            <el-table-column prop="createTime" label="操作时间" width="170" align="center">
              <template #default="{ row }">
                <span v-if="row" class="time-text">{{ row.createTime || "—" }}</span>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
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
      </el-tab-pane>
      <el-tab-pane label="积分统计" name="pointStatistics">
        <el-card shadow="never" class="points-statistics-card">
          <el-row :gutter="24" class="points-statistics">
            <el-col :xs="24" :sm="12" class="points-statistics-item">
              <div class="stat-inner-box">
                <div class="points-statistics-title">已发放积分数</div>
                <div class="points-statistics-value">
                  {{ formatNumber(pointsStatistics.totalPoint) }}
                </div>
                <p class="points-statistics-description">平台历史累计发放积分总量</p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="12" class="points-statistics-item">
              <div class="stat-inner-box">
                <div class="points-statistics-title">未使用积分数</div>
                <div class="points-statistics-value">
                  {{ formatNumber(pointsStatistics.unUsedPoint) }}
                </div>
                <p class="points-statistics-description">会员账户当前剩余未使用积分总量</p>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import * as API_Member from "@/api/member.js";
import { customRouterPush } from "@/utils/filters";
import { ElMessage } from "element-plus";

defineOptions({ name: "point" });

const emit = defineEmits(["callback"]);

const memberSearchFormRef = ref(null);
const searchFormRef = ref(null);
const table = ref(null);

const activeTab = ref("pointList");
const loading = ref(true);
const memberLoading = ref(false);
const pointsStatistics = ref({
  totalPoint: 0,
  unUsedPoint: 0,
});

const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  memberId: "",
  memberName: "",
});

const memberSearchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  id: "",
  nickName: "",
  username: "",
  disabled: "",
  minPoint: null,
  maxPoint: null,
});

const data = ref([]);
const memberData = ref([]);
const memberTotal = ref(0);
const total = ref(0);

function copyText(text, label = "客户ID") {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(String(text))
      .then(() => ElMessage.success(`已复制${label}到剪贴板`))
      .catch(() => ElMessage.info(String(text)));
  } else {
    ElMessage.info(String(text));
  }
}

function detail(row) {
  customRouterPush({ name: "member-detail", query: { id: row.id } });
}

/** 保留中键及组合键新标签页打开，普通左键沿用系统路由策略。 */
function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  detail(row);
}

function viewMemberHistory(row) {
  activeTab.value = "pointChangeRecord";
  searchForm.memberId = row.id;
  searchForm.memberName = row.nickName || row.username || "";
  searchForm.pageNumber = 1;
  getData();
}

function init() {
  getStatistics();
  getMemberList();
  getData();
}

function getStatistics() {
  API_Member.queryMemberPointsStatistics().then((res) => {
    if (res && res.success && res.result) {
      pointsStatistics.value = {
        totalPoint: res.result.totalPoint || 0,
        unUsedPoint: res.result.unUsedPoint || 0,
      };
    }
  });
}

function formatNumber(value) {
  const numericValue = Number(value || 0);
  if (!Number.isFinite(numericValue)) return "0";
  return numericValue.toLocaleString();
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

function handleSearch() {
  searchForm.pageNumber = 1;
  getData();
}

function handleHistoryReset() {
  searchForm.memberId = "";
  searchForm.memberName = "";
  searchForm.pageNumber = 1;
  getData();
}

function handleMemberSearch() {
  memberSearchForm.pageNumber = 1;
  getMemberList();
}

function handleMemberReset() {
  memberSearchForm.id = "";
  memberSearchForm.nickName = "";
  memberSearchForm.username = "";
  memberSearchForm.disabled = "";
  memberSearchForm.minPoint = null;
  memberSearchForm.maxPoint = null;
  memberSearchForm.pageNumber = 1;
  getMemberList();
}

function changeMemberPage(v) {
  memberSearchForm.pageNumber = v;
  getMemberList();
}

function changeMemberPageSize(v) {
  memberSearchForm.pageNumber = 1;
  memberSearchForm.pageSize = v;
  getMemberList();
}

function getMemberList() {
  memberLoading.value = true;
  const params = {
    pageNumber: memberSearchForm.pageNumber,
    pageSize: memberSearchForm.pageSize,
    id: memberSearchForm.id ? memberSearchForm.id.trim() : undefined,
    nickName: memberSearchForm.nickName ? memberSearchForm.nickName.trim() : undefined,
    username: memberSearchForm.username ? memberSearchForm.username.trim() : undefined,
    disabled: memberSearchForm.disabled || undefined,
    minPoint: memberSearchForm.minPoint,
    maxPoint: memberSearchForm.maxPoint,
  };
  API_Member.getMemberListData(params)
    .then((res) => {
      memberLoading.value = false;
      if (res && res.success && res.result && res.result.records) {
        memberData.value = res.result.records;
        memberTotal.value = res.result.total;
      }
    })
    .catch(() => {
      memberLoading.value = false;
    });
}

function getData() {
  loading.value = true;
  const params = {
    pageNumber: searchForm.pageNumber,
    pageSize: searchForm.pageSize,
    memberId: searchForm.memberId ? searchForm.memberId.trim() : undefined,
    memberName: searchForm.memberName ? searchForm.memberName.trim() : undefined,
  };
  API_Member.getHistoryPointData(params)
    .then((res) => {
      loading.value = false;
      if (res && res.success && res.result) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .catch(() => {
      loading.value = false;
    });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
/* 统计使用品牌蓝，普通余额不使用异常颜色。 */
.points-statistics-card {
  margin-bottom: 10px;

  :deep(.el-card__body) {
    padding: 16px 20px;
  }
  .stat-inner-box {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 16px;
    row-gap: 4px;
  }
  .points-statistics-title {
    color: #303133;
    font-size: 14px;
  }
  .points-statistics-value {
    color: #2d8cf0;
    font-size: 24px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
}

.point-tabs :deep(.el-tabs__header) {
  margin-bottom: 10px;
  padding: 8px 20px 0;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}
.point-tabs :deep(.el-tabs__nav-wrap::after) {
  height: 0;
}
.points-statistics-description {
  margin: 0;
  color: #606266;
  font-size: 12px;
  flex-basis: 100%;
}
.point-search-form {
  display: block;
  width: 100%;
}
.point-filter-card {
  :deep(.el-card__body) {
    padding: 20px 20px 2px;
  }
  .search-btn {
    margin-left: 0;
  }
  margin-bottom: 10px;
  .el-form-item {
    margin-bottom: 18px;
  }
  :deep(.el-input),
  :deep(.el-select) {
    width: 100%;
  }
  .form-actions :deep(.el-form-item__content) {
    justify-content: flex-end;
    margin-left: 0 !important;
  }
}
.point-range {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
}
.point-range :deep(.el-input-number) {
  width: 0;
  min-width: 0;
  flex: 1;
}
.point-range-separator {
  color: #606266;
}
.total-count {
  color: #606266;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.member-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.member-name {
  color: #303133;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.member-id {
  color: #606266;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.account-text {
  color: #606266;
}
.custom-point-table {
  :deep(.el-table__cell) {
    padding: 12px 0;
  }
  .point-before-num {
    font-variant-numeric: tabular-nums;
  }
  .point-num-text {
    color: #303133;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .point-change-tag {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .time-text {
    color: #606266;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
}
/* 操作链接沿用会员分组页的字号、颜色及分隔线。 */
.link-text {
  display: inline-block;
  padding: 0;
  border: none;
  background: transparent;
  color: #2d8cf0;
  cursor: pointer;
  text-decoration: none;
  font: inherit;
  font-size: 14px;
  line-height: 1;

  &:hover {
    color: #57a3f3;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
  font-size: 14px;
}
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  padding-top: 6px;
  overflow-x: auto;
}
@media (max-width: 767px) {
  .points-statistics-item + .points-statistics-item {
    margin-top: 12px;
  }
}
</style>
