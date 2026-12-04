<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="68px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="搜索日志" prop="searchKey">
              <el-input
                v-model="searchForm.searchKey"
                name="searchKey"
                autocomplete="off"
                placeholder="请输入搜索日志内容"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="5" :xl="5">
            <el-form-item label="操作人" prop="operatorName">
              <el-input
                v-model="searchForm.operatorName"
                name="operatorName"
                autocomplete="off"
                spellcheck="false"
                placeholder="请输入操作人"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="16" :lg="9" :xl="9">
            <el-form-item label="创建时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                value-format="YYYY-MM-DD"
                clearable
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="4" :xl="4">
            <el-form-item class="form-actions">
              <el-button type="primary" native-type="submit" class="search-btn">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mgmt-table-card mt_10">
      <div class="log-table-header">
        <span class="mgmt-total-count" aria-live="polite">共 {{ formatInteger(total) }} 条操作日志</span>
      </div>

      <el-table
        v-loading="loading"
        border
        stripe
        empty-text="暂无操作日志"
        :data="data"
        ref="tableRef"
        style="width: 100%"
      >
        <el-table-column label="操作名称 / 内容" min-width="180">
          <template #default="{ row }">
            <div v-if="row" class="log-stack">
              <span class="mgmt-cell-primary" :title="row.name || '—'">{{ row.name || "—" }}</span>
              <span class="mgmt-cell-secondary" :title="row.customerLog || '—'">
                {{ row.customerLog || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作人 / IP" min-width="138">
          <template #default="{ row }">
            <div v-if="row" class="log-stack">
              <span class="mgmt-cell-primary" :title="row.username || '—'">{{ row.username || "—" }}</span>
              <span
                class="mgmt-cell-secondary mgmt-tabular"
                :title="[row.ip, row.ipInfo && String(row.ipInfo).trim()].filter(Boolean).join(' · ') || '—'"
              >
                {{ row.ip || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="请求接口" min-width="210">
          <template #default="{ row }">
            <div v-if="row" class="log-req-cell">
              <el-tag
                v-if="row.requestType"
                size="small"
                effect="light"
                translate="no"
                :type="methodTagType(row.requestType)"
              >
                {{ row.requestType }}
              </el-tag>
              <span class="mgmt-tabular text-ellipsis" translate="no" :title="row.requestUrl">
                {{ row.requestUrl || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="requestParam" label="请求参数" min-width="120" show-overflow-tooltip>
          <template #default="{ row }">{{ row.requestParam || "—" }}</template>
        </el-table-column>
        <el-table-column prop="costTime" label="耗时 (ms)" width="86" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.costTime ?? 0 }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" width="156" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ formatLogTime(row.createTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="68" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="openDetail(row)">详情</el-button>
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
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>

    <el-drawer
      v-model="detailVisible"
      title="操作日志详情"
      direction="rtl"
      size="min(560px, 92vw)"
      append-to-body
      destroy-on-close
      class="log-detail-drawer"
    >
      <template v-if="currentLog">
        <el-descriptions :column="2" border size="small" class="log-detail-desc">
          <el-descriptions-item label="操作名称">{{ currentLog.name || "—" }}</el-descriptions-item>
          <el-descriptions-item label="操作用户">{{ currentLog.username || "—" }}</el-descriptions-item>
          <el-descriptions-item label="操作时间">
            <span class="mgmt-tabular">{{ formatLogTime(currentLog.createTime) }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="请求耗时">
            <span class="mgmt-tabular">{{ currentLog.costTime ?? 0 }}&nbsp;ms</span>
          </el-descriptions-item>
          <el-descriptions-item label="IP / 归属地">
            <span class="mgmt-tabular">{{ currentLog.ip || "—" }}</span>
            <span v-if="currentLog.ipInfo && String(currentLog.ipInfo).trim()" class="mgmt-cell-sub ml_6">
              {{ currentLog.ipInfo }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="请求方式">
            <el-tag
              v-if="currentLog.requestType"
              size="small"
              effect="light"
              translate="no"
              :type="methodTagType(currentLog.requestType)"
            >
              {{ currentLog.requestType }}
            </el-tag>
            <span v-else>—</span>
          </el-descriptions-item>
          <el-descriptions-item label="请求接口" :span="2">
            <span class="mgmt-tabular log-break-all" translate="no">{{ currentLog.requestUrl || "—" }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="日志内容" :span="2">
            <span class="log-break-all">{{ currentLog.customerLog || "—" }}</span>
          </el-descriptions-item>
        </el-descriptions>

        <div class="log-param-section">
          <div class="log-param-header">
            <span class="log-param-title">请求参数</span>
            <el-button
              v-if="currentLog.requestParam"
              type="primary"
              link
              size="small"
              @click="copyRequestParam"
            >
              复制参数
            </el-button>
          </div>
          <pre class="log-param-pre" tabindex="0">{{ formattedRequestParam }}</pre>
        </div>
      </template>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { unixToDate } from "@/utils/filters";
import { getLogListData } from "@/api/index";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "log-manage" });

const loading = ref(true);
const selectDate = ref(null);
const detailVisible = ref(false);
const currentLog = ref(null);
const searchForm = reactive({
  type: 1,
  searchKey: "",
  operatorName: "",
  pageNumber: 1,
  pageSize: 20,
  startDate: "",
  endDate: "",
  sort: "createTime",
  order: "desc",
});
const data = ref([]);
const total = ref(0);

// 模板 ref：searchForm 与 reactive 数据同名，改名避免互相覆盖；table 未被 script 使用，仅为保留模板 ref 声明
const searchFormRef = ref(null);
const tableRef = ref(null);

const formattedRequestParam = computed(() => {
  const raw = currentLog.value?.requestParam;
  if (!raw) return "—";
  if (typeof raw === "object") {
    return JSON.stringify(raw, null, 2);
  }
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return String(raw);
  }
});

function formatLogTime(ts) {
  if (ts === null || ts === undefined || ts === "") return "—";
  const num = Number(ts);
  if (!Number.isFinite(num) || num <= 0) return "—";
  return unixToDate(num / 1000);
}

function openDetail(row) {
  currentLog.value = row;
  detailVisible.value = true;
}

async function copyRequestParam() {
  const text = formattedRequestParam.value;
  if (!text || text === "—") return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (!copied) {
        throw new Error("copy failed");
      }
    }
    ElMessage.success("已复制请求参数");
  } catch {
    ElMessage.warning("复制失败，请手动复制");
  }
}

function methodTagType(method) {
  if (method === "POST") return "primary";
  if (method === "PUT") return "warning";
  if (method === "DELETE") return "danger";
  return "info";
}

function init() {
  getLogList();
}
function changePage(v) {
  searchForm.pageNumber = v;
  getLogList();
}
function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getLogList();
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
function handleSearch() {
  searchForm.pageNumber = 1;
  if (selectDate.value && selectDate.value.length === 2) {
    searchForm.startDate = selectDate.value[0];
    searchForm.endDate = selectDate.value[1];
  }
  getLogList();
}
function handleReset() {
  searchForm.searchKey = "";
  searchForm.operatorName = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  selectDate.value = null;
  searchForm.pageNumber = 1;
  getLogList();
}
function getLogList() {
  loading.value = true;
  getLogListData(searchForm)
    .then((res) => {
      if (res && res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      } else {
        data.value = [];
        total.value = 0;
        ElMessage.error((res && res.message) || "日志查询失败");
      }
    })
    .catch(() => {
      data.value = [];
      total.value = 0;
      ElMessage.error("日志查询失败，请稍后重试");
    })
    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  init();
});
</script>

<style scoped lang="scss">
.log-table-header {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 8px;
}

.log-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.log-req-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ml_6 {
  margin-left: 6px;
}

.log-break-all {
  word-break: break-all;
}

.log-param-section {
  margin-top: 14px;
}

.log-param-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.log-param-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.log-param-pre {
  margin: 0;
  padding: 10px 12px;
  min-height: 120px;
  max-height: calc(100vh - 380px);
  overflow: auto;
  overscroll-behavior: contain;
  border-radius: 4px;
  border: 1px solid var(--el-border-color-lighter);
  background-color: var(--el-fill-color-light);
  color: var(--el-text-color-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>

<style lang="scss">
.log-detail-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
</style>
