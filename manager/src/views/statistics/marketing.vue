<template>
  <div class="mgmt-page marketing-stat-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">营销活动</span>
      </div>
      <div class="metric-grid">
        <div class="metric-item" v-for="item in activityMetrics" :key="item.key">
          <div class="metric-label">{{ item.label }}</div>
          <div class="metric-value mgmt-tabular">{{ formatInteger(formatNumber(overview[item.key])) }}</div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="loading">
      <div class="section-header">
        <span class="section-title">优惠券与优惠</span>
      </div>
      <div class="metric-grid">
        <div
          class="metric-item"
          :class="{ 'is-primary': item.isMoney }"
          v-for="item in couponMetrics"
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
              {{ $filters.unitPrice(overview[item.key] || 0, "￥") }}
            </template>
            <template v-else>
              {{ formatInteger(formatNumber(overview[item.key])) }}
            </template>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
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
const activityMetrics = ref([
  { key: "couponActiveNum", label: "进行中优惠券" },
  { key: "seckillActiveNum", label: "进行中秒杀" },
  { key: "pintuanActiveNum", label: "进行中拼团" },
  { key: "fullMinusActiveNum", label: "进行中满减" },
  { key: "fullRateActiveNum", label: "进行中满折" },
  { key: "fullGiftActiveNum", label: "进行中满赠" },
  { key: "kanjiaActiveNum", label: "进行中砍价商品" },
  { key: "pointsGoodsActiveNum", label: "进行中积分商品" },
]);
const couponMetrics = ref([
  {
    key: "couponPublishNum",
    label: "优惠券发放量",
    tip: "优惠券配置的累计发放数量",
  },
  {
    key: "couponReceivedNum",
    label: "优惠券领取量",
    tip: "客户已领取的优惠券数量",
  },
  {
    key: "couponUsedNum",
    label: "优惠券核销量",
    tip: "客户已使用的优惠券数量",
  },
  {
    key: "discountAmount",
    label: "活动优惠总额",
    isMoney: true,
    tip: "统计周期内订单产生的优惠金额合计",
  },
]);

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
function formatNumber(val) {
  if (val == null || val === "") return 0;
  const num = Number(val);
  return Number.isNaN(num) ? 0 : Math.round(num);
}
async function loadData() {
  loading.value = true;
  try {
    const res = await API_Statistics.getMarketingOverview({ ...params.value });
    if (res && res.success) {
      overview.value = res.result || {};
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.marketing-stat-page {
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
}

@media (max-width: 1200px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
