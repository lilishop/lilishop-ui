<template>
  <div class="mgmt-page member-stat-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">会员概况</span>
      </div>
      <div class="metric-grid">
        <div
          class="metric-item"
          :class="{ 'is-primary': item.key === 'totalMemberNum' }"
          v-for="item in metricList"
          :key="item.key"
        >
          <div class="metric-label">
            <span>{{ item.label }}</span>
            <el-tooltip v-if="item.tip" :content="item.tip" placement="top">
              <el-icon class="metric-tip"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="metric-value mgmt-tabular">
            <template v-if="item.isMoney">
              {{ $filters.unitPrice(metricCurrent(item.metric), "￥") }}
            </template>
            <template v-else>
              {{ formatInteger(formatCount(item.metric)) }}
            </template>
          </div>
          <div class="metric-rate mgmt-tabular" :class="rateClass(item.metric)">
            <span class="rate-prefix">环比</span>
            <span>{{ ratePrefixSymbol(item.metric) }}{{ rateText(item.metric) }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">会员人数趋势图</span>
      </div>
      <div id="memberTrendChart"></div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">客户分析</span>
      </div>
      <div class="analysis-grid">
        <div class="analysis-item is-primary">
          <div class="metric-label">活跃客户数</div>
          <div class="metric-value mgmt-tabular">{{ formatInteger(analysis.activeMemberNum || 0) }}</div>
        </div>
        <div class="analysis-item">
          <div class="metric-label">复购率</div>
          <div class="metric-value mgmt-tabular">{{ formatPercent(analysis.repurchaseRate) }}</div>
        </div>
        <div class="analysis-item">
          <div class="metric-label">新客占比</div>
          <div class="metric-value mgmt-tabular">{{ formatPercent(analysis.newCustomerRatio) }}</div>
        </div>
        <div class="analysis-item">
          <div class="metric-label">老客占比</div>
          <div class="metric-value mgmt-tabular">{{ formatPercent(analysis.oldCustomerRatio) }}</div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">客户分布</span>
      </div>
      <el-row :gutter="16">
        <el-col :xs="24" :md="12">
          <div class="rank-title">性别分布</div>
          <el-table :data="genderList" border stripe empty-text="暂无数据" style="width: 100%">
            <el-table-column label="性别" min-width="100">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-cell-title">{{ sexText(row.sex) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="num" label="客户数" width="120" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.num || 0) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="占比" width="120" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatPercent(row.proportion) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col :xs="24" :md="12">
          <div class="rank-title">地域分布</div>
          <el-table :data="regionList" border stripe empty-text="暂无数据" style="width: 100%" max-height="360">
            <el-table-column prop="region" label="地域" min-width="140" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row" class="mgmt-cell-title">{{ row.region || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="num" label="客户数" width="120" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.num || 0) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="占比" width="120" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatPercent(row.proportion) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import * as API_Statistics from "@/api/statistics";
import affixTime from "@/components/affix-time";
import { QuestionFilled } from "@element-plus/icons-vue";
import { Chart } from "@antv/g2";
import { formatInteger } from "@/utils/formatters";

const loading = ref(false);
const params = ref({
  searchType: "LAST_SEVEN",
  year: "",
  month: "",
  storeId: "",
});
const overview = ref({});
const analysis = ref({});
const genderList = ref([]);
const regionList = ref([]);
const trendChart = shallowRef(null);
const metricDefs = ref([
  {
    key: "totalMemberNum",
    label: "累积会员数",
    isMoney: false,
    tip: "累积会员数：合计会员数量",
  },
  {
    key: "newMemberNum",
    label: "新增会员数",
    isMoney: false,
    tip: "新增会员数：周期内新增的会员数量",
  },
  {
    key: "payMemberNum",
    label: "支付会员数",
    isMoney: false,
    tip: "支付会员数：周期内支付的会员数量",
  },
  {
    key: "rechargeMemberNum",
    label: "储值会员数",
    isMoney: false,
    tip: "储值会员数：周期内充值的会员数量",
  },
  {
    key: "payAmount",
    label: "会员支付金额",
    isMoney: true,
    tip: "会员支付金额：周期内会员支付的金额，四舍五入保留2位小数",
  },
  {
    key: "payOrderNum",
    label: "会员支付订单数",
    isMoney: false,
    tip: "会员支付订单数：周期内会员支付的订单数量",
  },
  {
    key: "customerPrice",
    label: "会员客单价",
    isMoney: true,
    tip: "会员客单价：周期内支付金额/支付人数，四舍五入保留2位小数",
  },
]);

const metricList = computed(() =>
  metricDefs.value.map((def) => ({
    ...def,
    metric: overview.value[def.key] || {},
  }))
);

watch(
  params,
  () => {
    loadData();
  },
  { deep: true }
);

onMounted(() => {
  loadData();
});

onBeforeUnmount(() => {
  if (trendChart.value) {
    trendChart.value.destroy();
    trendChart.value = null;
  }
});

function clickBreadcrumb(item) {
  params.value = {
    ...params.value,
    searchType: item.searchType || "",
    year: item.year || "",
    month: item.month || "",
    storeId: item.storeId || "",
    startTime: item.startTime || "",
    endTime: item.endTime || "",
  };
}

function metricCurrent(metric) {
  if (!metric || metric.current == null) return 0;
  return Number(metric.current) || 0;
}

function formatCount(metric) {
  return Math.round(metricCurrent(metric));
}

function rateText(metric) {
  if (!metric || !metric.rate) return "0%";
  return metric.rate;
}

function rateClass(metric) {
  const trend = metric && metric.trend;
  if (trend === "UP") return "up";
  if (trend === "DOWN") return "down";
  return "flat";
}

function ratePrefixSymbol(metric) {
  const trend = metric && metric.trend;
  if (trend === "UP") return "↑ ";
  if (trend === "DOWN") return "↓ ";
  return "";
}

function formatPercent(val) {
  if (val == null || val === "") return "0%";
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  return `${num}%`;
}

function sexText(sex) {
  if (sex === 1 || sex === "1") return "男";
  if (sex === 0 || sex === "0") return "女";
  return "未知";
}

function formatTrendDate(val) {
  if (!val) return "";
  if (typeof val === "string") return val.slice(0, 10);
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function renderTrendChart(list) {
  const chartData = (list || []).map((item) => ({
    date: formatTrendDate(item.date),
    newlyAdded: Number(item.newlyAdded) || 0,
    title: "新增会员数",
  }));
  if (trendChart.value) {
    trendChart.value.destroy();
    trendChart.value = null;
  }
  nextTick(() => {
    const container = document.getElementById("memberTrendChart");
    if (!container) return;
    trendChart.value = new Chart({
      container: "memberTrendChart",
      autoFit: true,
      height: 360,
      padding: [40, 40, 50, 50],
    });
    trendChart.value.data(chartData);
    trendChart.value.scale({
      newlyAdded: {
        nice: true,
        min: 0,
      },
    });
    trendChart.value.tooltip({
      showCrosshairs: true,
      shared: true,
    });
    trendChart.value
      .line()
      .position("date*newlyAdded")
      .color("title")
      .shape("smooth");
    trendChart.value
      .point()
      .position("date*newlyAdded")
      .color("title")
      .shape("circle")
      .style({
        stroke: "#fff",
        lineWidth: 1,
      });
    trendChart.value.render();
  });
}

async function loadData() {
  loading.value = true;
  try {
    const query = { ...params.value };
    const [overviewRes, analysisRes, genderRes, regionRes, trendRes] = (
      await Promise.allSettled([
        API_Statistics.getMemberOverview(query),
        API_Statistics.getMemberAnalysis(query),
        API_Statistics.getMemberGenderDistribution(),
        API_Statistics.getMemberRegionDistribution(),
        API_Statistics.getMemberNewTrend(query),
      ])
    ).map((r) => (r.status === "fulfilled" ? r.value : null));
    if (overviewRes && overviewRes.success) {
      overview.value = overviewRes.result || {};
    }
    if (analysisRes && analysisRes.success) {
      analysis.value = analysisRes.result || {};
    }
    if (genderRes && genderRes.success) {
      genderList.value = genderRes.result || [];
    }
    if (regionRes && regionRes.success) {
      regionList.value = regionRes.result || [];
    }
    if (trendRes && trendRes.success) {
      renderTrendChart(trendRes.result || []);
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.member-stat-page {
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

.metric-grid,
.analysis-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.metric-item,
.analysis-item {
  background: #f8fafc;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  padding: 18px 16px;
  min-height: 100px;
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
  margin-bottom: 8px;
}

.analysis-item .metric-value {
  margin-bottom: 0;
}

.metric-rate {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
}

.rate-prefix {
  font-weight: 400;
  color: var(--el-text-color-secondary);
}

.metric-rate.up {
  color: #f56c6c;
}

.metric-rate.down {
  color: #67c23a;
}

.metric-rate.flat {
  color: var(--el-text-color-secondary);
}

.rank-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin-bottom: 10px;
}

@media (max-width: 1200px) {
  .metric-grid,
  .analysis-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .rank-title {
    margin-top: 16px;
  }
}
</style>
