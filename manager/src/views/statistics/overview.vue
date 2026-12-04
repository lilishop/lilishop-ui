<template>
  <div class="mgmt-page overview-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">营业概况</span>
      </div>
      <div class="metric-grid">
        <div
          class="metric-item"
          :class="{ 'is-primary': item.key === 'income' }"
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
        <span class="section-title">收款构成</span>
      </div>
      <el-table :data="sourceList" border stripe empty-text="暂无收款数据" style="width: 100%">
        <el-table-column prop="payType" label="支付方式" min-width="140">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.payType || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="收款合计" min-width="150" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
              {{ $filters.unitPrice(row.total || 0, "￥") }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="营业收入" min-width="150" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">
              {{ $filters.unitPrice(row.income || 0, "￥") }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="新增储值金额" min-width="150" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">
              {{ $filters.unitPrice(row.recharge || 0, "￥") }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">营业构成</span>
      </div>
      <div class="composition-sections">
        <div class="composition-block">
          <div class="block-title">订单分类构成</div>
          <div class="block-row">
            <span class="row-label">到店自提</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.storeSelf || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">快递发货</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.express || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">线上无需配送</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.online || 0, "￥") }}</span>
          </div>
        </div>
        <div class="composition-block">
          <div class="block-title">营业收入明细</div>
          <div class="block-row">
            <span class="row-label">商品销售</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.income || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">运费</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.freight || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">商品返现（分销返佣）</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.incomeBack || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">商品销售+费用构成</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.incomeComposition || 0, "￥") }}</span>
          </div>
        </div>
        <div class="composition-block">
          <div class="block-title">退款统计</div>
          <div class="block-row">
            <span class="row-label">退款订单笔数</span>
            <span class="row-value mgmt-tabular">{{ formatInteger(composition.refundOrderNum || 0) }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">退款金额</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.refund || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">退款率</span>
            <span class="row-value mgmt-tabular">{{ formatPercent(composition.refundRate) }}</span>
          </div>
        </div>
        <div class="composition-block">
          <div class="block-title">消费指标</div>
          <div class="block-row">
            <span class="row-label">支付金额</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.pay || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">折后笔单价</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.price || 0, "￥") }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">支付人数</span>
            <span class="row-value mgmt-tabular">{{ formatInteger(composition.payNum || 0) }}</span>
          </div>
          <div class="block-row">
            <span class="row-label">折后客单价</span>
            <span class="row-value mgmt-tabular">{{ $filters.unitPrice(composition.priceNum || 0, "￥") }}</span>
          </div>
        </div>
      </div>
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
const sourceList = ref([]);
const composition = ref({});
const metricDefs = ref([
  {
    key: "income",
    label: "营业收入",
    isCount: false,
    tip: "营业收入：订单扣除退款折扣后金额（不含储值充值）",
  },
  {
    key: "turnover",
    label: "营业额",
    isCount: false,
    tip: "营业额：营业额=营业收入+优惠金额，订单扣除退款折扣前金额（不含储值充值）",
  },
  {
    key: "discount",
    label: "优惠金额",
    isCount: false,
    tip: "优惠金额：订单的优惠金额（扣除退款，不含储值充值）",
  },
  {
    key: "incomeNoStoreValue",
    label: "营业收入不含充值",
    isCount: false,
    tip: "营业收入不含储值金额：订单扣除退款折扣后金额（不含储值充值）",
  },
  {
    key: "payOrderNum",
    label: "支付订单数",
    isCount: true,
    tip: "支付订单数：按客户支付完成时间统计的成功付款的订单数（不含退款、储值充值）",
  },
  {
    key: "recharge",
    label: "新增充值金额",
    isCount: false,
    tip: "新增充值金额：按客户支付完成时间统计的客户储值充值本金金额",
  },
  {
    key: "rechargeUse",
    label: "使用充值金额",
    isCount: false,
    tip: "使用储值支付本金金额：统计时间范围内，支付和退款成功的订单中，使用储值支付且扣除退款的金额",
  },
]);

const metricList = computed(() => {
  return metricDefs.value.map((def) => ({
    ...def,
    metric: overview.value[def.key] || {},
  }));
});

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

async function loadData() {
  loading.value = true;
  try {
    const query = { ...params.value };
    const [overviewRes, sourceRes, compositionRes] = await Promise.all([
      API_Statistics.getBusinessOverview(query),
      API_Statistics.getBusinessSource(query),
      API_Statistics.getBusinessComposition(query),
    ]);
    if (overviewRes && overviewRes.success) {
      overview.value = overviewRes.result || {};
    }
    if (sourceRes && sourceRes.success) {
      sourceList.value = sourceRes.result || [];
    }
    if (compositionRes && compositionRes.success) {
      composition.value = compositionRes.result || {};
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.overview-page {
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
    grid-column: span 2;
    background: #f2f8ff;
    border-color: #d9ecff;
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

.composition-sections {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.composition-block {
  background: #f8fafc;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  padding: 16px;
}

.block-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  padding-bottom: 10px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.block-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 13px;
  border-bottom: 1px dashed var(--el-border-color-lighter);
}

.block-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.row-label {
  color: var(--el-text-color-secondary);
}

.row-value {
  font-weight: 600;
  color: var(--el-text-color-primary);
}

@media (max-width: 1200px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .composition-sections {
    grid-template-columns: 1fr;
  }
}
</style>
