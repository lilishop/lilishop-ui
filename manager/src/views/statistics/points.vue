<template>
  <div class="mgmt-page points-stat-page">
    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">积分分析</span>
      </div>
      <div class="metric-grid">
        <div
          class="metric-item"
          :class="{ 'is-primary': item.key === 'totalIssued' }"
          v-for="item in metricList"
          :key="item.key"
        >
          <div class="metric-label">
            <span>{{ item.label }}</span>
            <el-tooltip v-if="item.tip" :content="item.tip" placement="top">
              <el-icon class="metric-tip"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div
            class="metric-value mgmt-tabular"
            :class="{ 'is-compact': metricDisplayText(item).length > 14 }"
            :title="metricDisplayText(item)"
          >
            {{ metricDisplayText(item) }}
          </div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">客户可用积分分布</span>
      </div>
      <el-table :data="distributionList" border stripe empty-text="暂无积分分布数据" style="width: 100%">
        <el-table-column prop="pointRange" label="积分值区间" min-width="160">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title mgmt-tabular">{{ row.pointRange || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="memberNum" label="客户数" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.memberNum || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="占比" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatPercent(row.proportion) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">积分累计分发分布</span>
      </div>
      <el-table :data="sourceList" border stripe empty-text="暂无积分分发数据" style="width: 100%">
        <el-table-column prop="sourceName" label="发放途径" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.sourceName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="point" label="发送积分值" min-width="150" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatNumber(row.point) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="发送占比" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatPercent(row.proportion) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">客户身份积分累计统计</span>
      </div>
      <el-table :data="identityList" border stripe empty-text="暂无身份积分统计数据" style="width: 100%">
        <el-table-column prop="identity" label="客户身份" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.identity || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="totalIssued" label="累计发送积分" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatNumber(row.totalIssued) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="usedPoint" label="累计消耗积分" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatNumber(row.usedPoint) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="available" label="可用积分" min-width="130" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-amount-strong mgmt-tabular">{{ formatNumber(row.available) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="可用积分占比" min-width="130" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatPercent(row.proportion) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="人均可用积分" min-width="130" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatNumber(row.avgAvailable) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import * as API_Statistics from "@/api/statistics";
import { QuestionFilled } from "@element-plus/icons-vue";
import { formatInteger } from "@/utils/formatters";

const loading = ref(false);
const overview = ref({});
const distributionList = ref([]);
const sourceList = ref([]);
const identityList = ref([]);
const metricDefs = ref([
  {
    key: "totalIssued",
    label: "累积发放积分",
    isRate: false,
    tip: "累积发放积分：历史累计发放给客户的积分总数",
  },
  {
    key: "availablePoint",
    label: "可用积分",
    isRate: false,
    tip: "可用积分：当前客户账户中尚未消耗的积分总和",
  },
  {
    key: "usedPoint",
    label: "累积消耗积分",
    isRate: false,
    tip: "累积消耗积分：历史累计已消耗的积分",
  },
  {
    key: "usedRate",
    label: "积分消耗率",
    isRate: true,
    tip: "积分消耗率：累积消耗积分 / 累积发放积分",
  },
]);

const metricList = computed(() => {
  return metricDefs.value;
});

onMounted(() => {
  loadData();
});

function formatNumber(val) {
  if (val == null || val === "") return "0";
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  const rounded = Math.round(num * 100) / 100;
  return rounded.toLocaleString("zh-CN");
}

function formatPercent(val) {
  if (val == null || val === "") return "0%";
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  return `${num}%`;
}

function metricDisplayText(item) {
  return item.isRate ? formatPercent(overview.value[item.key]) : String(formatNumber(overview.value[item.key]));
}

async function loadData() {
  loading.value = true;
  try {
    const [overviewRes, distributionRes, sourceRes, identityRes] = await Promise.all([
      API_Statistics.getPointsOverview(),
      API_Statistics.getPointsDistribution(),
      API_Statistics.getPointsSourceDistribution(),
      API_Statistics.getPointsIdentityStat(),
    ]);
    if (overviewRes && overviewRes.success) {
      overview.value = overviewRes.result || {};
    }
    if (distributionRes && distributionRes.success) {
      distributionList.value = distributionRes.result || [];
    }
    if (sourceRes && sourceRes.success) {
      sourceList.value = sourceRes.result || [];
    }
    if (identityRes && identityRes.success) {
      identityList.value = identityRes.result || [];
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.points-stat-page {
  padding-bottom: 24px;
}

.card {
  margin-bottom: 10px;
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  padding-left: 10px;
  border-left: 3px solid var(--el-color-primary);
  line-height: 1.2;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.metric-item {
  background: #f8fafc;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  padding: 18px 16px;
  min-width: 0;
  min-height: 92px;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--el-border-color);
  }

  &.is-primary {
    .metric-value {
      color: $theme_color;
    }
  }
}

.metric-label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--el-text-color-secondary);
  margin-bottom: 10px;
}

.metric-tip {
  font-size: 14px;
  color: var(--el-text-color-placeholder);
  cursor: pointer;
}

.metric-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--el-text-color-primary);
  line-height: 1.3;
  overflow-wrap: anywhere;
  word-break: break-word;

  &.is-compact {
    font-size: 16px;
    line-height: 1.4;
  }
}

@media (max-width: 1200px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
