<template>
  <div class="mgmt-page traffic-stat-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">流量概况</span>
      </div>
      <div class="metric-grid">
        <div class="metric-item is-primary">
          <div class="metric-label">访客数 UV</div>
          <div class="metric-value mgmt-tabular">{{ formatInteger(uvs || 0) }}</div>
        </div>
        <div class="metric-item">
          <div class="metric-label">浏览量 PV</div>
          <div class="metric-value mgmt-tabular">{{ formatInteger(pvs || 0) }}</div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">流量趋势</span>
      </div>
      <div v-show="data.length > 0" id="orderChart" class="chart-box"></div>
      <el-empty v-if="!loading && !data.length" description="暂无流量趋势数据" :image-size="80" />
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">会员流量报表</span>
      </div>
      <el-table :data="data" border stripe empty-text="暂无流量报表数据" style="width: 100%">
        <el-table-column prop="date" label="日期" min-width="140">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title mgmt-tabular">{{ row.date || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="pvNum" label="浏览量 (PV)" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.pvNum || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="uvNum" label="访客数 (UV)" min-width="140" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.uvNum || 0) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import affixTime from "@/components/affix-time";
import * as API_Member from "@/api/member";
import { Chart } from "@antv/g2";
import { formatInteger } from "@/utils/formatters";

const loading = ref(false);
const uvs = ref(0);
const pvs = ref(0);
// G2 图表实例不做响应式代理包装
const orderChart = shallowRef(null);
let chartObserver = null;
const params = ref({
  searchType: "LAST_SEVEN",
  year: "",
  month: "",
});
const data = ref([]);

watch(
  params,
  () => {
    init();
  },
  { deep: true }
);

function initChart() {
  const uv = [];
  const pv = [];

  data.value.forEach((item) => {
    uv.push({
      date: item.date,
      uvNum: item.uvNum,
      title: "访客数UV",
      pv: item.uvNum,
    });
    pv.push({
      date: item.date,
      pvNum: item.pvNum,
      pv: item.pvNum,
      title: "浏览量PV",
    });
  });

  const chartData = [...uv, ...pv];
  if (!orderChart.value) return;

  orderChart.value.clear();
  orderChart.value.data(chartData);
  orderChart.value.scale({
    pv: {
      nice: true,
      min: 0,
    },
  });
  orderChart.value.tooltip({
    showCrosshairs: true,
    shared: true,
  });

  orderChart.value
    .line()
    .position("date*pv")
    .color("title")
    .shape("smooth");

  orderChart.value
    .point()
    .position("date*pv")
    .color("title")
    .shape("circle")
    .style({
      stroke: "#fff",
      lineWidth: 1,
    });
  orderChart.value.area().position("date*pv").color("title").shape("smooth");

  orderChart.value.render();
  requestAnimationFrame(() => {
    if (orderChart.value) {
      orderChart.value.forceFit();
    }
  });
}

function clickBreadcrumb(item) {
  params.value = JSON.parse(JSON.stringify(item));
}

function init() {
  loading.value = true;
  uvs.value = 0;
  pvs.value = 0;
  API_Member.getStatisticsList(params.value)
    .then((res) => {
      if (res && res.result) {
        data.value = res.result;
        res.result.forEach((item) => {
          uvs.value += Number(item.uvNum) || 0;
          pvs.value += Number(item.pvNum) || 0;
        });

        nextTick(() => {
          const container = document.getElementById("orderChart");
          if (!container || !data.value.length) return;
          if (!orderChart.value) {
            orderChart.value = new Chart({
              container: "orderChart",
              autoFit: true,
              height: 360,
              padding: [40, 40, 64, 56],
            });
            if (typeof ResizeObserver !== "undefined") {
              chartObserver = new ResizeObserver(() => {
                if (orderChart.value && container.clientWidth > 0) {
                  orderChart.value.forceFit();
                }
              });
              chartObserver.observe(container);
            }
          }
          initChart();
        });
      } else {
        data.value = [];
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  init();
});

onBeforeUnmount(() => {
  if (chartObserver) {
    chartObserver.disconnect();
    chartObserver = null;
  }
  if (orderChart.value) {
    orderChart.value.destroy();
    orderChart.value = null;
  }
});
</script>

<style scoped lang="scss">
.traffic-stat-page {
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
  font-size: 13px;
  color: var(--el-text-color-secondary);
  margin-bottom: 10px;
}

.metric-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--el-text-color-primary);
  line-height: 1.3;
}

.chart-box {
  width: 100%;
  overflow: hidden;
}

@media (max-width: 1200px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
