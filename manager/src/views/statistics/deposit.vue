<template>
  <div class="mgmt-page deposit-stat-page">
    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">储值余额分布</span>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ formatInteger(totals.balance) }}</span> 位客户</span>
      </div>
      <div v-show="hasData.balance" id="depositBalanceChart" class="chart-box"></div>
      <el-empty v-if="!loading && !hasData.balance" description="暂无储值余额分布数据" :image-size="80" />
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">充值次数分布</span>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ formatInteger(totals.times) }}</span> 位客户</span>
      </div>
      <div v-show="hasData.times" id="depositTimesChart" class="chart-box"></div>
      <el-empty v-if="!loading && !hasData.times" description="暂无充值次数分布数据" :image-size="80" />
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">充值金额分布</span>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ formatInteger(totals.amount) }}</span> 位客户</span>
      </div>
      <div v-show="hasData.amount" id="depositAmountChart" class="chart-box"></div>
      <el-empty v-if="!loading && !hasData.amount" description="暂无充值金额分布数据" :image-size="80" />
    </el-card>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import * as API_Statistics from "@/api/statistics";
import { Chart } from "@antv/g2";
import { formatInteger } from "@/utils/formatters";

const loading = ref(false);
const hasData = reactive({
  balance: true,
  times: true,
  amount: true,
});
const totals = reactive({
  balance: 0,
  times: 0,
  amount: 0,
});

// G2 Chart 实例与 ResizeObserver 不做响应式代理包装
const charts = {
  balanceChart: null,
  timesChart: null,
  amountChart: null,
};
const observers = {
  balanceChart: null,
  timesChart: null,
  amountChart: null,
};

onMounted(() => {
  loadData();
});

onBeforeUnmount(() => {
  destroyCharts();
});

function destroyCharts() {
  ["balanceChart", "timesChart", "amountChart"].forEach((key) => {
    if (observers[key]) {
      observers[key].disconnect();
      observers[key] = null;
    }
    if (charts[key]) {
      charts[key].destroy();
      charts[key] = null;
    }
  });
}
function withProportion(list) {
  const rows = list || [];
  const total = rows.reduce((sum, item) => sum + (Number(item.memberNum) || 0), 0);
  return {
    total,
    rows: rows.map((item) => {
      const num = Number(item.memberNum) || 0;
      const proportion = total > 0 ? Math.round((num / total) * 10000) / 100 : 0;
      return {
        label: item.label,
        memberNum: num,
        proportion,
      };
    }),
  };
}
function renderBarChart(chartKey, containerId, data, xTitle) {
  if (observers[chartKey]) {
    observers[chartKey].disconnect();
    observers[chartKey] = null;
  }
  if (charts[chartKey]) {
    charts[chartKey].destroy();
    charts[chartKey] = null;
  }
  if (!data || !data.length) return;
  nextTick(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const chart = new Chart({
      container: containerId,
      autoFit: true,
      height: 320,
      padding: [36, 40, 52, 56],
    });
    chart.data(data);
    chart.scale("label", {
      range: [0.06, 0.94],
    });
    chart.scale("memberNum", {
      nice: true,
      min: 0,
      alias: "客户数",
    });
    chart.axis("label", {
      title: {
        text: xTitle,
      },
    });
    chart.tooltip({
      showMarkers: false,
      shared: true,
    });
    chart
      .interval()
      .position("label*memberNum")
      .color("#409EFF")
      .label("memberNum", {
        offset: 8,
      })
      .tooltip("label*memberNum*proportion", (label, memberNum, proportion) => ({
        name: label,
        value: `${memberNum}人（${proportion}%）`,
      }));
    chart.interaction("active-region");
    chart.render();
    charts[chartKey] = chart;

    requestAnimationFrame(() => {
      if (charts[chartKey]) {
        charts[chartKey].forceFit();
      }
    });
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (charts[chartKey] && container.clientWidth > 0) {
          charts[chartKey].forceFit();
        }
      });
      ro.observe(container);
      observers[chartKey] = ro;
    }
  });
}
async function loadData() {
  loading.value = true;
  try {
    const [balanceRes, timesRes, amountRes] = await Promise.all([
      API_Statistics.getDepositBalanceDistribution(),
      API_Statistics.getDepositRechargeTimesDistribution(),
      API_Statistics.getDepositRechargeAmountDistribution(),
    ]);
    if (balanceRes && balanceRes.success) {
      const parsed = withProportion(balanceRes.result || []);
      totals.balance = parsed.total;
      hasData.balance = parsed.rows.length > 0;
      renderBarChart("balanceChart", "depositBalanceChart", parsed.rows, "余额区间(元)");
    }
    if (timesRes && timesRes.success) {
      const parsed = withProportion(timesRes.result || []);
      totals.times = parsed.total;
      hasData.times = parsed.rows.length > 0;
      renderBarChart("timesChart", "depositTimesChart", parsed.rows, "充值次数区间");
    }
    if (amountRes && amountRes.success) {
      const parsed = withProportion(amountRes.result || []);
      totals.amount = parsed.total;
      hasData.amount = parsed.rows.length > 0;
      renderBarChart("amountChart", "depositAmountChart", parsed.rows, "累计充值金额区间(元)");
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.deposit-stat-page {
  padding-bottom: 24px;
}

.card {
  margin-bottom: 10px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.chart-box {
  width: 100%;
  overflow: hidden;
}
</style>
