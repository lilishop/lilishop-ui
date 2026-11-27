<template>
  <div class="mgmt-page goods-stat-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">商品概况</span>
      </div>
      <div class="metric-grid">
        <div
          class="metric-item"
          :class="{ 'is-primary': item.key === 'netSalesAmount' }"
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
            <template v-if="item.isCount">
              {{ formatInteger(formatCount(item.metric)) }}
            </template>
            <template v-else>
              {{ $filters.unitPrice(metricCurrent(item.metric), "￥") }}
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
        <span class="section-title">商品排行</span>
      </div>
      <el-row :gutter="16">
        <el-col :xs="24" :md="12">
          <div class="rank-title">退货排行榜 TOP10</div>
          <el-table :data="refundRank" border stripe empty-text="暂无退货排行数据" style="width: 100%">
            <el-table-column prop="rank" label="排名" width="68" align="center">
              <template #default="{ row }">
                <span v-if="row" class="rank-badge mgmt-tabular" :class="{ 'is-top': Number(row.rank) <= 3 }">
                  {{ row.rank }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="skuName" label="商品名称" min-width="180" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row" class="mgmt-cell-title">{{ row.skuName || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column label="退款金额" width="130" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                  {{ $filters.unitPrice(row.amount || 0, "￥") }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col :xs="24" :md="12">
          <div class="rank-title">畅销排行榜 TOP10</div>
          <el-table :data="salesRank" border stripe empty-text="暂无畅销排行数据" style="width: 100%">
            <el-table-column prop="rank" label="排名" width="68" align="center">
              <template #default="{ row }">
                <span v-if="row" class="rank-badge mgmt-tabular" :class="{ 'is-top': Number(row.rank) <= 3 }">
                  {{ row.rank }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="skuName" label="商品" min-width="180" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row" class="mgmt-cell-title">{{ row.skuName || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column label="净销售额" width="130" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                  {{ $filters.unitPrice(row.amount || 0, "￥") }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">分类排行</span>
      </div>
      <el-table :data="categoryRank" border stripe empty-text="暂无分类排行数据" style="width: 100%">
        <el-table-column prop="rank" label="排名" width="68" align="center">
          <template #default="{ row }">
            <span v-if="row" class="rank-badge mgmt-tabular" :class="{ 'is-top': Number(row.rank) <= 3 }">
              {{ row.rank }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="categoryName" label="分类名称" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.categoryName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="num" label="销售数量" width="130" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.num || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="销售金额" width="150" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
              {{ $filters.unitPrice(row.price || 0, "￥") }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import * as API_Statistics from "@/api/statistics";
import affixTime from "@/components/affix-time";
import { QuestionFilled } from "@element-plus/icons-vue";
import { formatInteger } from "@/utils/formatters";

const loading = ref(false);
const params = ref({
  searchType: "LAST_SEVEN",
  year: "",
  month: "",
  storeId: "",
});
const overview = ref({});
const refundRank = ref([]);
const salesRank = ref([]);
const categoryRank = ref([]);
const metricDefs = ref([
  {
    key: "netSalesAmount",
    label: "商品净销售金额",
    isCount: false,
    tip: "商品净销售金额=商品销售金额-商品退款金额（扣除退款，不包含储值充值、商品返现，运费）",
  },
  {
    key: "salePriceAmount",
    label: "商品售价金额",
    isCount: false,
    tip: "商品售价金额=商品净销售金额+商品优惠金额，统计时间范围内销售商品折前金额（扣除退款，不包含储值充值、商品返现，运费）",
  },
  {
    key: "discountAmount",
    label: "商品优惠金额",
    isCount: false,
    tip: "统计时间范围内，商品销售时的优惠金额（扣除退款，不包含储值充值、商品返现，运费）",
  },
  {
    key: "salesAmount",
    label: "商品销售金额",
    isCount: false,
    tip: "统计时间范围内，商品折扣后支付金额（不扣除退款，不包含储值充值、商品返现，运费）",
  },
  {
    key: "refundAmount",
    label: "商品退款金额",
    isCount: false,
    tip: "统计时间范围内，商品成功退款金额（不包含储值充值、商品返现，运费）",
  },
  {
    key: "netSalesNum",
    label: "商品净销售数量",
    isCount: true,
    tip: "商品净销售数量=商品销售数量-商品退货数量（含退款，不包含储值充值、商品返现，运费）",
  },
  {
    key: "salesNum",
    label: "商品销售数量",
    isCount: true,
    tip: "按客户支付完成时间统计的订单商品销售数量（包含商品下单，不包含储值充值）",
  },
  {
    key: "refundNum",
    label: "商品退货数量",
    isCount: true,
    tip: "按商家同意退款时间统计的退款单商品退货数量（不包含储值退款、商品返现，运费）",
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
  { deep: true, immediate: true }
);

function clickBreadcrumb(item) {
  params.value = {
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

async function loadData() {
  loading.value = true;
  try {
    const query = { ...params.value };
    const categoryQuery = { ...query, type: "PRICE" };
    const [overviewRes, refundRes, salesRes, categoryRes] = await Promise.all([
      API_Statistics.getGoodsOverview(query),
      API_Statistics.getGoodsRefundRank(query),
      API_Statistics.getGoodsSalesRank(query),
      API_Statistics.getGoodsCategoryRank(categoryQuery),
    ]);
    if (overviewRes && overviewRes.success) {
      overview.value = overviewRes.result || {};
    }
    if (refundRes && refundRes.success) {
      refundRank.value = refundRes.result || [];
    }
    if (salesRes && salesRes.success) {
      salesRank.value = salesRes.result || [];
    }
    if (categoryRes && categoryRes.success) {
      const list = categoryRes.result || [];
      categoryRank.value = list.map((item, index) => ({
        ...item,
        rank: index + 1,
      }));
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.goods-stat-page {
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
  min-height: 108px;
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

.rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: var(--el-text-color-secondary);
  background: var(--el-fill-color-light);

  &.is-top {
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
  }
}

@media (max-width: 1200px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .rank-title {
    margin-top: 16px;
  }
}
</style>
