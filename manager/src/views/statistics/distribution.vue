<template>
  <div class="mgmt-page dist-stat-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card">
      <el-tabs v-model="activeTab" class="dist-stat-tabs" @tab-change="onTabChange">
        <el-tab-pane label="概览" name="overview">
          <div v-loading="overviewLoading">
            <div class="section-header">
              <span class="section-title">分销概况</span>
            </div>
            <div class="metric-grid">
              <div
                class="metric-item"
                :class="{ 'is-primary': item.key === 'distributionOrderAmount' }"
                v-for="item in metricDefs"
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

            <div class="section-header is-spaced">
              <span class="section-title">今日数据</span>
            </div>
            <div class="metric-grid">
              <div
                class="metric-item"
                :class="{ 'is-primary': item.key === 'todaySalesAmount' }"
                v-for="item in todayMetricDefs"
                :key="item.key"
              >
                <div class="metric-label">{{ item.label }}</div>
                <div class="metric-value mgmt-tabular">
                  <template v-if="item.isMoney">
                    {{ $filters.unitPrice(overviewV2[item.key] || 0, "￥") }}
                  </template>
                  <template v-else>
                    {{ formatInteger(formatNumber(overviewV2[item.key])) }}
                  </template>
                </div>
              </div>
            </div>

            <div class="section-header is-spaced">
              <span class="section-title">累计数据</span>
            </div>
            <div class="metric-grid">
              <div
                class="metric-item"
                :class="{ 'is-primary': item.key === 'totalSalesAmount' }"
                v-for="item in totalMetricDefs"
                :key="item.key"
              >
                <div class="metric-label">{{ item.label }}</div>
                <div class="metric-value mgmt-tabular">
                  <template v-if="item.isMoney">
                    {{ $filters.unitPrice(overviewV2[item.key] || 0, "￥") }}
                  </template>
                  <template v-else>
                    {{ formatInteger(formatNumber(overviewV2[item.key])) }}
                  </template>
                </div>
              </div>
            </div>

            <div class="section-header is-spaced">
              <span class="section-title">分销排行</span>
            </div>
            <el-row :gutter="16">
              <el-col :xs="24" :md="12">
                <div class="rank-title">TOP 分销员</div>
                <el-table :data="distributorRank" border stripe empty-text="暂无分销员排行数据" style="width: 100%">
                  <el-table-column prop="rank" label="排名" width="68" align="center">
                    <template #default="{ row }">
                      <span v-if="row" class="rank-badge mgmt-tabular" :class="{ 'is-top': Number(row.rank) <= 3 }">
                        {{ row.rank }}
                      </span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="name" label="分销员" min-width="140" show-overflow-tooltip>
                    <template #default="{ row }">
                      <span v-if="row" class="mgmt-cell-title">{{ row.name || "—" }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="佣金" width="120" align="right">
                    <template #default="{ row }">
                      <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                        {{ $filters.unitPrice(row.amount || 0, "￥") }}
                      </span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="num" label="订单数" width="90" align="right">
                    <template #default="{ row }">
                      <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.num || 0) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :xs="24" :md="12">
                <div class="rank-title">TOP 分销商品</div>
                <el-table :data="goodsRank" border stripe empty-text="暂无分销商品排行数据" style="width: 100%">
                  <el-table-column prop="rank" label="排名" width="68" align="center">
                    <template #default="{ row }">
                      <span v-if="row" class="rank-badge mgmt-tabular" :class="{ 'is-top': Number(row.rank) <= 3 }">
                        {{ row.rank }}
                      </span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="name" label="商品" min-width="150" show-overflow-tooltip>
                    <template #default="{ row }">
                      <span v-if="row" class="mgmt-cell-title">{{ row.name || "—" }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="佣金" width="120" align="right">
                    <template #default="{ row }">
                      <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                        {{ $filters.unitPrice(row.amount || 0, "￥") }}
                      </span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="num" label="销量" width="90" align="right">
                    <template #default="{ row }">
                      <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.num || 0) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
            </el-row>
          </div>
        </el-tab-pane>

        <el-tab-pane label="行为数据" name="behavior">
          <div class="tab-summary-bar">
            <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ formatInteger(behaviorTotal) }}</span> 位分销员</span>
          </div>
          <el-table
            v-loading="behaviorLoading"
            :data="behaviorData"
            stripe
            border
            empty-text="暂无行为数据"
            style="width: 100%"
          >
            <el-table-column label="分销员" min-width="200">
              <template #default="{ row }">
                <div v-if="row" class="dist-info-stack">
                  <div class="dist-name-row">
                    <span class="mgmt-cell-title text-ellipsis" :title="row.nickname">{{ row.nickname || "—" }}</span>
                    <el-tag v-if="row.gradeName" size="small" effect="plain" type="info">{{ row.gradeName }}</el-tag>
                  </div>
                  <span class="mgmt-cell-sub mgmt-tabular">{{ row.mobile || "—" }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="新增销售额" width="126" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                  {{ $filters.unitPrice(row.newSalesAmount || 0, "￥") }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="新增 / 支付客户" width="160" align="right">
              <template #default="{ row }">
                <div v-if="row" class="dual-metric mgmt-tabular">
                  <span>新增 <strong>{{ formatInteger(row.newCustomerCount || 0) }}</strong></span>
                  <span class="mgmt-cell-sub">支付 {{ formatInteger(row.paidCustomerCount || 0) }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="新增 / 开单邀请" width="160" align="right">
              <template #default="{ row }">
                <div v-if="row" class="dual-metric mgmt-tabular">
                  <span>新增 <strong>{{ formatInteger(row.newInviteCount || 0) }}</strong></span>
                  <span class="mgmt-cell-sub">开单 {{ formatInteger(row.orderInviteCount || 0) }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="分享次数 / 商品" width="160" align="right">
              <template #default="{ row }">
                <div v-if="row" class="dual-metric mgmt-tabular">
                  <span>分享 <strong>{{ formatInteger(row.shareCount || 0) }}</strong> 次</span>
                  <span class="mgmt-cell-sub">{{ formatInteger(row.sharedGoodsCount || 0) }} 件商品</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="分享引流 / 浏览" width="160" align="right">
              <template #default="{ row }">
                <div v-if="row" class="dual-metric mgmt-tabular">
                  <span>引流 <strong>{{ formatInteger(row.shareVisitorCount || 0) }}</strong></span>
                  <span class="mgmt-cell-sub">浏览 {{ formatInteger(row.shareVisitCount || 0) }}</span>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <div class="mgmt-pagination-wrap mt_10">
            <el-pagination
              v-model:current-page="behaviorPage.pageNumber"
              v-model:page-size="behaviorPage.pageSize"
              :page-sizes="[20, 50, 100]"
              :total="behaviorTotal"
              layout="total, sizes, prev, pager, next, jumper"
              size="small"
              @current-change="loadBehavior"
              @size-change="onBehaviorSizeChange"
            />
          </div>
        </el-tab-pane>

        <el-tab-pane label="商品数据" name="goods">
          <div class="tab-summary-bar">
            <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ formatInteger(goodsTotal) }}</span> 件商品</span>
          </div>
          <el-table
            v-loading="goodsLoading"
            :data="goodsData"
            stripe
            border
            empty-text="暂无分销商品数据"
            style="width: 100%"
          >
            <el-table-column prop="goodsName" label="商品名称" min-width="200" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row" class="mgmt-cell-title">{{ row.goodsName || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="shareDistributorCount" label="分享人数" width="100" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.shareDistributorCount || 0) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="shareCount" label="分享次数" width="100" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.shareCount || 0) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="visitVisitorCount" label="访问人数" width="100" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.visitVisitorCount || 0) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="成交金额" width="126" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                  {{ $filters.unitPrice(row.dealAmount || 0, "￥") }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="支出佣金" width="126" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">
                  {{ $filters.unitPrice(row.commissionAmount || 0, "￥") }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="访问转化率" width="110" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ formatRate(row.visitConversionRate) }}</span>
              </template>
            </el-table-column>
          </el-table>
          <div class="mgmt-pagination-wrap mt_10">
            <el-pagination
              v-model:current-page="goodsPage.pageNumber"
              v-model:page-size="goodsPage.pageSize"
              :page-sizes="[20, 50, 100]"
              :total="goodsTotal"
              layout="total, sizes, prev, pager, next, jumper"
              size="small"
              @current-change="loadGoods"
              @size-change="onGoodsSizeChange"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import * as API_Statistics from "@/api/statistics";
import {
  getDistributionOverviewV2,
  getDistributionBehaviorV2,
  getDistributionGoodsV2,
} from "@/api/distribution";
import affixTime from "@/components/affix-time";
import { QuestionFilled } from "@element-plus/icons-vue";
import { formatInteger } from "@/utils/formatters";

const activeTab = ref("overview");
const overviewLoading = ref(false);
const params = ref({
  searchType: "LAST_SEVEN",
  year: "",
  month: "",
  storeId: "",
});
const overview = ref({});
const overviewV2 = ref({});
const distributorRank = ref([]);
const goodsRank = ref([]);
const behaviorData = ref([]);
const behaviorTotal = ref(0);
const behaviorLoading = ref(false);
const behaviorPage = ref({ pageNumber: 1, pageSize: 20 });
const goodsData = ref([]);
const goodsTotal = ref(0);
const goodsLoading = ref(false);
const goodsPage = ref({ pageNumber: 1, pageSize: 20 });
const metricDefs = ref([
  { key: "distributorNum", label: "分销员数", tip: "已通过审核的分销员数量" },
  { key: "applyNum", label: "待审核分销员", tip: "申请中待审核的分销员数量" },
  { key: "distributionOrderNum", label: "分销订单数", tip: "周期内分销订单笔数" },
  { key: "distributionOrderAmount", label: "分销订单金额", isMoney: true, tip: "周期内分销订单佣金合计" },
  { key: "settledCommission", label: "已结算佣金", isMoney: true, tip: "周期内已完成结算的佣金" },
  { key: "pendingCommission", label: "待结算佣金", isMoney: true, tip: "周期内待结算的佣金" },
  { key: "cashAmount", label: "提现金额", isMoney: true, tip: "周期内分销员提现金额" },
]);
const todayMetricDefs = ref([
  { key: "todayNewDistributorCount", label: "今日新增分销员" },
  { key: "todayNewSubDistributorCount", label: "今日新增下级分销员" },
  { key: "todaySalesAmount", label: "今日分销员销售额", isMoney: true },
  { key: "todayPaidCustomerCount", label: "今日成交客户数" },
  { key: "todayCommissionAmount", label: "今日支出佣金", isMoney: true },
]);
const totalMetricDefs = ref([
  { key: "totalDistributorCount", label: "累计分销员数" },
  { key: "totalSubDistributorCount", label: "累计下级分销员数" },
  { key: "totalSalesAmount", label: "累计分销员销售额", isMoney: true },
  { key: "totalPaidCustomerCount", label: "累计成交客户数" },
  { key: "totalShareVisitorCount", label: "商品分享引流" },
  { key: "totalCommissionAmount", label: "累计支出佣金", isMoney: true },
]);

watch(
  params,
  () => {
    loadOverviewData();
    if (activeTab.value === "behavior") {
      loadBehavior();
    } else if (activeTab.value === "goods") {
      loadGoods();
    }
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
function onTabChange(name) {
  if (name === "behavior") {
    loadBehavior();
  } else if (name === "goods") {
    loadGoods();
  }
}
function formatNumber(val) {
  if (val == null || val === "") return 0;
  const num = Number(val);
  return Number.isNaN(num) ? 0 : Math.round(num);
}
function formatRate(val) {
  if (val == null || val === "") return "-";
  return `${(Number(val) * 100).toFixed(2)}%`;
}
async function loadOverviewData() {
  overviewLoading.value = true;
  try {
    const query = { ...params.value };
    const [overviewRes, distributorRes, goodsRes, overviewV2Res] = await Promise.all([
      API_Statistics.getDistributionOverview(query),
      API_Statistics.getDistributionRankDistributor(query),
      API_Statistics.getDistributionRankGoods(query),
      getDistributionOverviewV2(),
    ]);
    if (overviewRes && overviewRes.success) {
      overview.value = overviewRes.result || {};
    }
    if (distributorRes && distributorRes.success) {
      distributorRank.value = distributorRes.result || [];
    }
    if (goodsRes && goodsRes.success) {
      goodsRank.value = goodsRes.result || [];
    }
    if (overviewV2Res && overviewV2Res.success) {
      overviewV2.value = overviewV2Res.result || {};
    }
  } finally {
    overviewLoading.value = false;
  }
}
function loadBehavior() {
  behaviorLoading.value = true;
  getDistributionBehaviorV2({
    pageNumber: behaviorPage.value.pageNumber,
    pageSize: behaviorPage.value.pageSize,
  })
    .then((res) => {
      if (res.success) {
        behaviorData.value = res.result.records || [];
        behaviorTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      behaviorLoading.value = false;
    });
}
function onBehaviorSizeChange() {
  behaviorPage.value.pageNumber = 1;
  loadBehavior();
}
function loadGoods() {
  goodsLoading.value = true;
  getDistributionGoodsV2({
    pageNumber: goodsPage.value.pageNumber,
    pageSize: goodsPage.value.pageSize,
  })
    .then((res) => {
      if (res.success) {
        goodsData.value = res.result.records || [];
        goodsTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      goodsLoading.value = false;
    });
}
function onGoodsSizeChange() {
  goodsPage.value.pageNumber = 1;
  loadGoods();
}
</script>

<style scoped lang="scss">
.dist-stat-page {
  padding-bottom: 24px;
}

.card {
  margin-bottom: 10px;
}

.dist-stat-tabs {
  :deep(.el-tabs__item:focus),
  :deep(.el-tabs__item:focus-visible) {
    outline: none !important;
    box-shadow: none !important;
  }
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;

  &.is-spaced {
    margin-top: 24px;
  }
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  padding-left: 10px;
  border-left: 3px solid var(--el-color-primary);
  line-height: 1.2;
}

.tab-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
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

.dist-info-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dist-name-row {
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

.dual-metric {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-size: 13px;
  line-height: 1.35;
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
