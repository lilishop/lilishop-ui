<template>
  <div class="search">
    <el-tabs v-model="activeTab" class="mgmt-tabs" @tab-change="handleTabChange">
      <el-tab-pane label="客户绑定" name="customer">
        <el-card shadow="never" class="mgmt-filter-card">
          <el-form ref="searchFormRef" :model="searchForm" label-width="76px" @submit.prevent="handleSearch" @keyup.enter="handleSearch">
            <el-row :gutter="16">
              <el-col :xs="24" :sm="12" :lg="6" :xl="5">
                <el-form-item label="客户昵称">
                  <el-input v-model="searchForm.memberName" clearable placeholder="请输入客户昵称" />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="6" :xl="5">
                <el-form-item label="手机号">
                  <el-input v-model="searchForm.memberMobile" type="tel" inputmode="tel" clearable placeholder="请输入手机号" />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="6" :xl="4">
                <el-form-item label="分销员">
                  <el-input v-model="searchForm.distributionName" clearable placeholder="请输入分销员名称" />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="6" :xl="3">
                <el-form-item label="状态">
                  <el-select v-model="searchForm.status" clearable placeholder="全部">
                    <el-option v-for="item in bindStatusList" :key="item.value" :value="item.value" :label="item.label" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8" :xl="3">
                <el-form-item label="来源">
                  <el-select v-model="searchForm.bindSource" clearable placeholder="全部">
                    <el-option v-for="item in bindSourceList" :key="item.value" :value="item.value" :label="item.label" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="16" :xl="4">
                <el-form-item class="form-actions">
                  <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
                  <el-button @click="handleReset">重置</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>

        <el-card shadow="never" class="mt_10">
          <ListActionBar>
            <template #right>
              <span class="mgmt-total-count">
                共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条
              </span>
            </template>
          </ListActionBar>

          <el-table v-loading="loading" border stripe :data="data" empty-text="暂无客户绑定记录" style="width: 100%">
            <el-table-column label="客户信息" min-width="170" show-overflow-tooltip>
              <template #default="{ row }">
                <div class="mgmt-cell-stack">
                  <span class="mgmt-cell-primary">{{ row.memberName || "-" }}</span>
                  <span class="mgmt-cell-secondary mgmt-tabular">{{ row.memberMobile || "-" }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="归属分销员" min-width="130" show-overflow-tooltip>
              <template #default="{ row }">
                <span class="mgmt-cell-primary">{{ row.distributionName || "-" }}</span>
              </template>
            </el-table-column>
            <el-table-column label="绑定来源 / 类型" min-width="130">
              <template #default="{ row }">
                <div class="mgmt-cell-stack">
                  <span>{{ bindSourceLabel(row.bindSource) || "-" }}</span>
                  <span class="mgmt-cell-secondary">{{ row.bindType === "PERMANENT" ? "永久" : "短期" }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="绑定 / 到期时间" min-width="215">
              <template #default="{ row }">
                <div class="mgmt-time-stack">
                  <div class="mgmt-time-line">
                    <span class="mgmt-time-label">绑定</span>
                    <span class="mgmt-tabular">{{ row.bindStartTime || "-" }}</span>
                  </div>
                  <div class="mgmt-time-line is-sub">
                    <span class="mgmt-time-label">到期</span>
                    <span class="mgmt-tabular">{{ row.bindExpireTime || "-" }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="保护期剩余" width="110" align="right">
              <template #default="{ row }">
                <span v-if="row.protectRemainDays != null" class="mgmt-num-text">
                  {{ formatInteger(row.protectRemainDays) }} 天
                </span>
                <span v-else class="mgmt-empty-dash">-</span>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="95" align="center">
              <template #default="{ row }">
                <el-tag v-if="row.status === 'ACTIVE'" type="success" size="small">有效</el-tag>
                <el-tag v-else type="info" size="small">已过期</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="130" fixed="right" align="center">
              <template #default="{ row }">
                <div class="mgmt-row-actions">
                  <el-button link type="primary" class="mgmt-action-link" @click="openRebind(row)">换绑</el-button>
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button link type="primary" class="mgmt-action-link" @click="viewMemberLog(row)">日志</el-button>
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
              @size-change="handlePageSizeChange"
            />
          </div>
        </el-card>
      </el-tab-pane>

      <el-tab-pane label="绑定日志" name="log">
        <el-card shadow="never" class="mgmt-filter-card">
          <el-form ref="logSearchFormRef" :model="logSearchForm" label-width="76px" @submit.prevent="handleLogSearch" @keyup.enter="handleLogSearch">
            <el-row :gutter="16">
              <el-col :xs="24" :sm="12" :lg="6" :xl="5">
                <el-form-item label="客户昵称">
                  <el-input v-model="logSearchForm.memberName" clearable placeholder="请输入客户昵称" />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="5" :xl="4">
                <el-form-item label="变更类型">
                  <el-select v-model="logSearchForm.changeType" clearable placeholder="全部">
                    <el-option v-for="item in bindChangeTypeList" :key="item.value" :value="item.value" :label="item.label" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="16" :lg="8" :xl="8">
                <el-form-item label="时间">
                  <el-date-picker
                    v-model="logDateRange"
                    type="daterange"
                    range-separator="至"
                    value-format="YYYY-MM-DD"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="8" :lg="5" :xl="7">
                <el-form-item class="form-actions">
                  <el-button type="primary" class="search-btn" :loading="logLoading" @click="handleLogSearch">搜索</el-button>
                  <el-button @click="handleLogReset">重置</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>

        <el-card shadow="never" class="mt_10">
          <ListActionBar>
            <template #right>
              <span class="mgmt-total-count">
                共 <span class="mgmt-total-num">{{ formatInteger(logTotal) }}</span> 条
              </span>
            </template>
          </ListActionBar>

          <el-table v-loading="logLoading" border stripe :data="logData" empty-text="暂无绑定日志" style="width: 100%">
            <el-table-column label="时间" width="175" align="center">
              <template #default="{ row }">
                <span class="mgmt-time-text">{{ row.createTime || "-" }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="memberName" label="客户" min-width="110" show-overflow-tooltip />
            <el-table-column prop="fromDistributionName" label="原分销员" min-width="120" show-overflow-tooltip />
            <el-table-column prop="toDistributionName" label="新分销员" min-width="120" show-overflow-tooltip />
            <el-table-column label="变更类型" min-width="110" align="center">
              <template #default="{ row }">
                <el-tag size="small" type="info">{{ bindChangeTypeLabel(row.changeType) || "-" }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="operatorType" label="操作方" width="100" align="center" />
            <el-table-column prop="remark" label="备注" min-width="170" show-overflow-tooltip />
          </el-table>

          <div class="mgmt-pagination-wrap mt_10">
            <el-pagination
              v-model:current-page="logSearchForm.pageNumber"
              v-model:page-size="logSearchForm.pageSize"
              :page-sizes="[20, 50, 100]"
              :total="logTotal"
              layout="total, sizes, prev, pager, next, jumper"
              size="small"
              @current-change="getLogList"
              @size-change="handleLogPageSizeChange"
            />
          </div>
        </el-card>
      </el-tab-pane>
    </el-tabs>

    <el-dialog v-model="rebindVisible" title="手动换绑" width="520px">
      <el-form ref="rebindFormRef" :model="rebindForm" :rules="rebindRules" label-width="100px" @submit.prevent="submitRebind">
        <el-form-item label="客户">
          <el-input :model-value="rebindForm.memberLabel" disabled />
        </el-form-item>
        <el-form-item label="新分销员" prop="distributionId">
          <el-select
            v-model="rebindForm.distributionId"
            filterable
            remote
            reserve-keyword
            placeholder="输入分销员名称搜索"
            :remote-method="searchDistributor"
            :loading="distributorLoading"
            style="width: 100%"
          >
            <el-option
              v-for="item in distributorOptions"
              :key="item.id"
              :label="item.memberName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="rebindForm.remark" type="textarea" :rows="3" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="rebindVisible = false">取消</el-button>
        <el-button type="primary" :loading="rebindSubmitting" @click="submitRebind">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import {
  getDistributionCustomerPage,
  getDistributionBindLogPage,
  getDistributionListData,
  rebindDistributionCustomer,
} from "@/api/distribution";
import { bindStatusList, bindSourceList, bindChangeTypeList } from "./dataJson";
import { Message } from "@/utils/message";
import { formatInteger } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "distributionCustomer" });

const searchFormRef = ref(null);
const logSearchFormRef = ref(null);
const rebindFormRef = ref(null);

const activeTab = ref("customer");
const loading = ref(false);
const data = ref([]);
const total = ref(0);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "bindStartTime",
  order: "desc",
  memberName: "",
  memberMobile: "",
  distributionName: "",
  status: "",
  bindSource: "",
});
const logLoading = ref(false);
const logData = ref([]);
const logTotal = ref(0);
const logDateRange = ref([]);
const logSearchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  memberName: "",
  memberId: "",
  changeType: "",
  startDate: "",
  endDate: "",
});
const rebindVisible = ref(false);
const rebindSubmitting = ref(false);
const distributorLoading = ref(false);
const distributorOptions = ref([]);
const rebindForm = ref({
  memberId: "",
  memberLabel: "",
  distributionId: "",
  remark: "",
});
const rebindRules = {
  distributionId: [{ required: true, message: "请选择分销员", trigger: "change" }],
};

function bindSourceLabel(value) {
  const item = bindSourceList.find((i) => i.value === value);
  return item ? item.label : value;
}
function bindChangeTypeLabel(value) {
  const item = bindChangeTypeList.find((i) => i.value === value);
  return item ? item.label : value;
}
function handleTabChange(name) {
  if (name === "log" && logData.value.length === 0) {
    getLogList();
  }
}
function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}
function handleReset() {
  Object.assign(searchForm, {
    pageNumber: 1,
    memberName: "",
    memberMobile: "",
    distributionName: "",
    status: "",
    bindSource: "",
  });
  getDataList();
}
function handlePageSizeChange() {
  searchForm.pageNumber = 1;
  getDataList();
}
function getDataList() {
  loading.value = true;
  getDistributionCustomerPage(searchForm)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function handleLogSearch() {
  logSearchForm.pageNumber = 1;
  if (logDateRange.value && logDateRange.value.length === 2) {
    logSearchForm.startDate = logDateRange.value[0];
    logSearchForm.endDate = logDateRange.value[1];
  } else {
    logSearchForm.startDate = "";
    logSearchForm.endDate = "";
  }
  getLogList();
}
function handleLogReset() {
  logDateRange.value = [];
  Object.assign(logSearchForm, {
    pageNumber: 1,
    memberName: "",
    memberId: "",
    changeType: "",
    startDate: "",
    endDate: "",
  });
  getLogList();
}
function handleLogPageSizeChange() {
  logSearchForm.pageNumber = 1;
  getLogList();
}
function getLogList() {
  logLoading.value = true;
  getDistributionBindLogPage(logSearchForm)
    .then((res) => {
      if (res.success) {
        logData.value = res.result.records;
        logTotal.value = res.result.total;
      }
    })
    .finally(() => {
      logLoading.value = false;
    });
}
function openRebind(row) {
  rebindForm.value = {
    memberId: row.memberId,
    memberLabel: `${row.memberName || ""}${row.memberMobile ? " / " + row.memberMobile : ""}`,
    distributionId: "",
    remark: "",
  };
  distributorOptions.value = [];
  rebindVisible.value = true;
}
function searchDistributor(query) {
  if (!query) {
    distributorOptions.value = [];
    return;
  }
  distributorLoading.value = true;
  getDistributionListData({
    memberName: query,
    distributionStatus: "PASS",
    pageNumber: 1,
    pageSize: 20,
  })
    .then((res) => {
      if (res.success) {
        distributorOptions.value = (res.result.records || []).filter((item) => item.id !== rebindForm.value.distributionId);
      }
    })
    .finally(() => {
      distributorLoading.value = false;
    });
}
function submitRebind() {
  rebindFormRef.value.validate((valid) => {
    if (!valid) return;
    rebindSubmitting.value = true;
    rebindDistributionCustomer({
      memberId: rebindForm.value.memberId,
      distributionId: rebindForm.value.distributionId,
      remark: rebindForm.value.remark,
    })
      .then((res) => {
        if (res.success) {
          Message.success("换绑成功");
          rebindVisible.value = false;
          getDataList();
        }
      })
      .finally(() => {
        rebindSubmitting.value = false;
      });
  });
}
function viewMemberLog(row) {
  activeTab.value = "log";
  logSearchForm.memberId = row.memberId;
  logSearchForm.memberName = "";
  logSearchForm.pageNumber = 1;
  getLogList();
}

onMounted(() => {
  getDataList();
});
</script>
