<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="96px"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="分销员昵称" prop="memberName">
              <el-input v-model="searchForm.memberName" placeholder="请输入分销员昵称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="5">
            <el-form-item label="分销员手机" prop="distributionMobile">
              <el-input v-model="searchForm.distributionMobile" placeholder="请输入分销员手机号" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="5" :xl="4">
            <el-form-item label="变更后等级" prop="gradeId">
              <el-select v-model="searchForm.gradeId" clearable placeholder="全部等级">
                <el-option
                  v-for="item in gradeOptions"
                  :key="item.value"
                  :value="item.value"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="7" :xl="6">
            <el-form-item label="升级时间">
              <el-date-picker
                v-model="upgradeTimeRange"
                type="daterange"
                range-separator="至"
                value-format="YYYY-MM-DD"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :lg="24" :xl="4">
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

      <el-table ref="table" v-loading="loading" border stripe :data="data" empty-text="暂无分销等级变更记录" style="width: 100%">
        <el-table-column label="分销员" min-width="175" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span class="mgmt-cell-primary">{{ row.memberName || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">{{ row.distributionMobile || "-" }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="变更前等级" min-width="125">
          <template #default="{ row }">
            <el-tag size="small" type="info">{{ formatGrade(row.beforeGradeName, row.beforeGradeId) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="变更后等级" min-width="125">
          <template #default="{ row }">
            <el-tag size="small" type="success">{{ formatGrade(row.afterGradeName, row.afterGradeId) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="佣金比例" width="115" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatRate(row.commissionRate) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="upgradeRuleDesc" label="升级原因" min-width="210" show-overflow-tooltip />
        <el-table-column label="升级时间" width="175" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row.upgradeTime || "-" }}</span>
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
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useTable } from "@/utils/useTable";
import { getDistributionGradeHistoryPage, getDistributionGrades } from "@/api/distribution";
import { formatInteger } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "distributionGradeHistory" });

const searchFormRef = ref(null);
const upgradeTimeRange = ref([]);
const gradeOptions = ref([]);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getDistributionGradeHistoryPage,
  {
    pageSize: 20,
    form: {
      memberName: "",
      distributionMobile: "",
      gradeId: "",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      if (upgradeTimeRange.value && upgradeTimeRange.value.length === 2) {
        params.upgradeTimeStart = `${upgradeTimeRange.value[0]} 00:00:00`;
        params.upgradeTimeEnd = `${upgradeTimeRange.value[1]} 23:59:59`;
      } else {
        delete params.upgradeTimeStart;
        delete params.upgradeTimeEnd;
      }
      return params;
    },
  }
);

function handleReset() {
  upgradeTimeRange.value = [];
  resetSearch();
}

function loadGradeOptions() {
  getDistributionGrades().then((res) => {
    if (!res.success) {
      return;
    }
    gradeOptions.value = (res.result || [])
      .slice()
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
      .map((item) => ({
        value: String(item.sortOrder),
        label: item.gradeName || `等级值${item.sortOrder}`,
      }));
  });
}

function formatGrade(name, gradeId) {
  if (name) {
    return name;
  }
  if (gradeId) {
    return `等级值${gradeId}`;
  }
  return "-";
}

function formatRate(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return "-";
  }
  return `${(num * 100).toFixed(2).replace(/\.?0+$/, "") || "0"}%`;
}

onMounted(() => {
  loadGradeOptions();
});
</script>
