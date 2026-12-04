<template>
  <div class="mgmt-page order-stat-page">
    <el-affix :offset="100">
      <el-card shadow="never" class="card filter-affix-card">
        <affixTime @selected="clickBreadcrumb" />
      </el-card>
    </el-affix>

    <el-card shadow="never" class="card" v-loading="overviewLoading">
      <div class="section-header">
        <span class="section-title">交易概况</span>
      </div>
      <div class="overview-layout">
        <div class="transactionList">
          <!-- 转换 -->
          <div class="metric-group">
            <div class="group-badge is-blue">转换</div>
            <div class="group-cells cols-4">
              <div class="cell-item">
                <div class="cell-label">访客数 UV</div>
                <div class="cell-value mgmt-tabular">{{ formatInteger(overViewList.uvNum || 0) }}</div>
              </div>
              <div class="cell-item">
                <div class="cell-label">下单转化率</div>
                <div class="cell-value mgmt-tabular">{{ overViewList.orderConversionRate || "0%" }}</div>
              </div>
              <div class="cell-item">
                <div class="cell-label">付款转化率</div>
                <div class="cell-value mgmt-tabular">{{ overViewList.paymentsConversionRate || "0%" }}</div>
              </div>
              <div class="cell-item is-primary">
                <div class="cell-label">全店转化率</div>
                <div class="cell-value mgmt-tabular">{{ overViewList.overallConversionRate || "0%" }}</div>
              </div>
            </div>
          </div>

          <!-- 订单 -->
          <div class="metric-group">
            <div class="group-badge is-orange">订单</div>
            <div class="group-rows">
              <div class="group-cells cols-3">
                <div class="cell-item">
                  <div class="cell-label">下单笔数</div>
                  <div class="cell-value mgmt-tabular">{{ formatInteger(overViewList.orderNum || 0) }}</div>
                </div>
                <div class="cell-item">
                  <div class="cell-label">下单人数</div>
                  <div class="cell-value mgmt-tabular">{{ formatInteger(overViewList.orderMemberNum || 0) }}</div>
                </div>
                <div class="cell-item">
                  <div class="cell-label">下单金额</div>
                  <div class="cell-value mgmt-tabular">
                    {{ $filters.unitPrice(overViewList.orderAmount || 0, "￥") }}
                  </div>
                </div>
              </div>
              <div class="group-cells cols-3 is-second-row">
                <div class="cell-item">
                  <div class="cell-label">付款笔数</div>
                  <div class="cell-value mgmt-tabular">{{ formatInteger(overViewList.paymentOrderNum || 0) }}</div>
                </div>
                <div class="cell-item">
                  <div class="cell-label">付款人数</div>
                  <div class="cell-value mgmt-tabular">{{ formatInteger(overViewList.paymentsNum || 0) }}</div>
                </div>
                <div class="cell-item is-primary">
                  <div class="cell-label">付款金额</div>
                  <div class="cell-value mgmt-tabular">
                    {{ $filters.unitPrice(overViewList.paymentAmount || 0, "￥") }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 退单 -->
          <div class="metric-group">
            <div class="group-badge is-gray">退单</div>
            <div class="group-cells cols-2">
              <div class="cell-item">
                <div class="cell-label">退单笔数</div>
                <div class="cell-value mgmt-tabular">{{ formatInteger(overViewList.refundOrderNum || 0) }}</div>
              </div>
              <div class="cell-item">
                <div class="cell-label">退单金额</div>
                <div class="cell-value mgmt-tabular">
                  {{ $filters.unitPrice(overViewList.refundOrderPrice || 0, "￥") }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="shap">
          <div class="funnel-card">
            <div class="funnel-header">
              <span class="funnel-title">交易转化漏斗</span>
              <span class="funnel-sub">全链路转化分析</span>
            </div>
            <div class="funnel-body">
              <svg
                class="funnel-svg"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 460 236"
                width="460"
                height="236"
              >
                <defs>
                  <linearGradient id="gradTier1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#FF5C58" />
                    <stop offset="100%" stop-color="#E83D39" />
                  </linearGradient>
                  <linearGradient id="gradTier2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#FF8259" />
                    <stop offset="100%" stop-color="#F25B30" />
                  </linearGradient>
                  <linearGradient id="gradTier3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#FFA454" />
                    <stop offset="100%" stop-color="#F28528" />
                  </linearGradient>

                  <filter id="funnelShadow" x="-10%" y="-10%" width="120%" height="130%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-opacity="0.12" />
                  </filter>
                  <filter id="badgeShadow" x="-10%" y="-10%" width="120%" height="130%">
                    <feDropShadow dx="0" dy="1" stdDeviation="2" flood-opacity="0.06" />
                  </filter>
                </defs>

                <!-- 连线：左侧 访客 -> 下单 -->
                <path
                  class="bracket-line"
                  d="M 138 42 L 98 42 Q 90 42 90 50 L 90 102 Q 90 110 98 110 L 161 110"
                />

                <!-- 连线：左侧 下单 -> 付款 -->
                <path
                  class="bracket-line"
                  d="M 161 110 L 98 110 Q 90 110 90 118 L 90 170 Q 90 178 98 178 L 182 178"
                />

                <!-- 连线：右侧 全店转化率 -->
                <path
                  class="bracket-line"
                  d="M 322 42 L 362 42 Q 370 42 370 50 L 370 170 Q 370 178 362 178 L 278 178"
                />

                <!-- 漏斗层级 1：访客数 -->
                <g class="funnel-tier">
                  <polygon
                    points="128,14 332,14 312,70 148,70"
                    fill="url(#gradTier1)"
                    stroke="url(#gradTier1)"
                    stroke-width="6"
                    stroke-linejoin="round"
                    filter="url(#funnelShadow)"
                  />
                  <text x="230" y="37" text-anchor="middle" class="funnel-label">访客数 UV</text>
                  <text x="230" y="59" text-anchor="middle" class="funnel-value">
                    {{ formatInteger(overViewList.uvNum || 0) }}
                  </text>
                </g>

                <!-- 漏斗层级 2：下单笔数 -->
                <g class="funnel-tier">
                  <polygon
                    points="152,82 308,82 290,138 170,138"
                    fill="url(#gradTier2)"
                    stroke="url(#gradTier2)"
                    stroke-width="6"
                    stroke-linejoin="round"
                    filter="url(#funnelShadow)"
                  />
                  <text x="230" y="105" text-anchor="middle" class="funnel-label">下单笔数</text>
                  <text x="230" y="127" text-anchor="middle" class="funnel-value">
                    {{ formatInteger(overViewList.orderNum || 0) }}
                  </text>
                </g>

                <!-- 漏斗层级 3：付款笔数 -->
                <g class="funnel-tier">
                  <polygon
                    points="174,150 286,150 270,206 190,206"
                    fill="url(#gradTier3)"
                    stroke="url(#gradTier3)"
                    stroke-width="6"
                    stroke-linejoin="round"
                    filter="url(#funnelShadow)"
                  />
                  <text x="230" y="173" text-anchor="middle" class="funnel-label">付款笔数</text>
                  <text x="230" y="195" text-anchor="middle" class="funnel-value">
                    {{ formatInteger(overViewList.paymentOrderNum || 0) }}
                  </text>
                </g>

                <!-- 左侧卡片 1：下单转化率 -->
                <g transform="translate(6, 57)" filter="url(#badgeShadow)">
                  <rect width="80" height="38" class="badge-bg" />
                  <text x="40" y="16" text-anchor="middle" class="badge-title">下单转化率</text>
                  <text x="40" y="31" text-anchor="middle" class="badge-value">
                    {{ overViewList.orderConversionRate || "0%" }}
                  </text>
                </g>

                <!-- 左侧卡片 2：付款转化率 -->
                <g transform="translate(6, 125)" filter="url(#badgeShadow)">
                  <rect width="80" height="38" class="badge-bg" />
                  <text x="40" y="16" text-anchor="middle" class="badge-title">付款转化率</text>
                  <text x="40" y="31" text-anchor="middle" class="badge-value">
                    {{ overViewList.paymentsConversionRate || "0%" }}
                  </text>
                </g>

                <!-- 右侧卡片：全店转化率 -->
                <g transform="translate(374, 91)" filter="url(#badgeShadow)">
                  <rect width="80" height="38" class="badge-bg-highlight" />
                  <text x="40" y="16" text-anchor="middle" class="badge-title">全店转化率</text>
                  <text x="40" y="31" text-anchor="middle" class="badge-value-highlight">
                    {{ overViewList.overallConversionRate || "0%" }}
                  </text>
                </g>
              </svg>
            </div>
            <div class="funnel-summary">
              <div class="summary-col">
                <div class="dot dot-tier1"></div>
                <div class="summary-text">
                  <span class="label">访客 UV</span>
                  <span class="val mgmt-tabular">{{ formatInteger(overViewList.uvNum || 0) }}</span>
                </div>
              </div>
              <div class="summary-arrow">➔</div>
              <div class="summary-col">
                <div class="dot dot-tier2"></div>
                <div class="summary-text">
                  <span class="label">下单笔数</span>
                  <span class="val mgmt-tabular">{{ formatInteger(overViewList.orderNum || 0) }}</span>
                </div>
              </div>
              <div class="summary-arrow">➔</div>
              <div class="summary-col">
                <div class="dot dot-tier3"></div>
                <div class="summary-text">
                  <span class="label">付款笔数</span>
                  <span class="val mgmt-tabular">{{ formatInteger(overViewList.paymentOrderNum || 0) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="card" v-loading="chartLoading">
      <div class="section-header">
        <span class="section-title">交易趋势</span>
      </div>
      <div v-show="chartList.length > 0" id="orderChart" class="chart-box"></div>
      <el-empty v-if="!chartLoading && !chartList.length" description="暂无交易趋势数据" :image-size="80" />
    </el-card>

    <el-card shadow="never" class="card">
      <div class="order-tab-bar">
        <el-tabs v-model="orderOrRefund" class="order-stat-tabs">
          <el-tab-pane label="订单" name="order" />
          <el-tab-pane label="退单" name="refund" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条{{ orderOrRefund === "order" ? "订单" : "退单" }}
        </span>
      </div>

      <el-table
        v-if="orderOrRefund === 'order'"
        v-loading="tableLoading"
        border
        stripe
        empty-text="暂无订单统计数据"
        :data="data"
        style="width: 100%"
      >
        <el-table-column type="expand" width="48">
          <template #default="{ row }">
            <orderRow v-if="row" :res="row" />
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="商家名称" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.storeName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="memberName" label="用户名" min-width="130" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.memberName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="orderStatusTagType(row.orderStatus)">
              {{ orderStatusList[row.orderStatus] || row.orderStatus || "—" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="166" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="支付时间" width="166" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.paymentTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="价格" width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
              {{ $filters.unitPrice(row.flowPrice, "￥") }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="goDetail(row)">查看</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        v-else
        v-loading="tableLoading"
        border
        stripe
        empty-text="暂无退单统计数据"
        :data="data"
        style="width: 100%"
      >
        <el-table-column type="expand" width="48">
          <template #default="{ row }">
            <refundRow v-if="row" :res="row" />
          </template>
        </el-table-column>
        <el-table-column label="商品信息" min-width="190">
          <template #default="{ row }">
            <div v-if="row" class="refund-goods-cell">
              <el-image
                v-if="row.goodsImage"
                :src="row.goodsImage"
                class="refund-goods-thumb"
                fit="cover"
              >
                <template #error>
                  <div class="refund-goods-empty">无图</div>
                </template>
              </el-image>
              <div v-else class="refund-goods-empty">无图</div>
              <div class="refund-goods-text">
                <div class="mgmt-cell-title text-ellipsis" :title="row.goodsName">{{ row.goodsName || "—" }}</div>
                <div class="mgmt-cell-sub text-ellipsis" :title="row.storeName">{{ row.storeName || "—" }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="售后类型" width="90" align="center">
          <template #default="{ row }">
            <span v-if="row">{{ serviceTypeList[row.serviceType] || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="售后状态" width="130" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="serviceStatusTagType(row.serviceStatus)">
              {{ serviceStatusList[row.serviceStatus] || row.serviceStatus || "—" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="退款时间" width="166" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.refundTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="申请原因" min-width="110" show-overflow-tooltip>
          <template #default="{ row }">{{ row.reason || "—" }}</template>
        </el-table-column>
        <el-table-column label="申请 / 实际金额" width="136" align="right">
          <template #default="{ row }">
            <div v-if="row" class="dual-money mgmt-tabular">
              <span class="mgmt-amount-strong">{{ $filters.unitPrice(row.applyRefundPrice || 0, "￥") }}</span>
              <span class="mgmt-cell-sub">实退 {{ $filters.unitPrice(row.flowPrice || 0, "￥") }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="goDetail(row)">查看</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div v-if="showRecords" class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="refundParams.pageNumber"
          v-model:page-size="refundParams.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
        />
      </div>
    </el-card>
  </div>
</template>
<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import { useRouter } from "vue-router";
import * as API_Goods from "@/api/goods";
import { Chart } from "@antv/g2";
import orderRow from "./order/orderDetail";
import refundRow from "./order/refundOrder";
import affixTime from "@/components/affix-time";
import { formatInteger } from "@/utils/formatters";

const router = useRouter();

const overviewLoading = ref(false);
const chartLoading = ref(false);
const tableLoading = ref(false);
const orderOrRefund = ref("order"); // order | refund
const total = ref(0); // 总数
// 订单状态
const orderStatusList = ref({
  UNDELIVERED: "待发货",
  UNPAID: "未付款",
  PAID: "已付款",
  DELIVERED: "已发货",
  CANCELLED: "已关闭",
  COMPLETED: "已完成",
  TAKE: "已完成",
});

const serviceTypeList = ref({
  // 服务类型
  CANCEL: "取消",
  RETURN_GOODS: "退货",
  EXCHANGE_GOODS: "换货",
  RETURN_MONEY: "退款",
});
const serviceStatusList = ref({
  // 服务状态
  APPLY: "申请售后",
  PASS: "通过售后",
  REFUSE: "拒绝售后",
  BUYER_RETURN: "买家退货，待卖家收货",
  SELLER_RE_DELIVERY: "商家换货/补发",
  SELLER_CONFIRM: "卖家确认收货",
  SELLER_TERMINATION: "卖家终止售后",
  BUYER_CONFIRM: "买家确认收货",
  BUYER_CANCEL: "买家取消售后",
  WAIT_REFUND: "等待平台退款",
  COMPLETE: "完成售后",
});
//

const data = ref([]);

// 交易概况
const transactionList = ref([
  {
    label: "转换",
    value: "",
  },
  {
    label: "订单",
    value: "",
  },
  {
    label: "退单",
    value: "",
  },
]);

const chartList = ref([]); // 绘制订单图表数据
const orderChart = shallowRef(null); // G2 图表实例不做 Proxy 包装
let chartObserver = null;

const overViewList = ref({}); // 绘制订单统计概览

// 时间
const dateList = ref([
  {
    title: "今天",
    selected: false,
    value: "TODAY",
  },
  {
    title: "昨天",
    selected: false,
    value: "YESTERDAY",
  },
  {
    title: "过去7天",
    selected: true,
    value: "LAST_SEVEN",
  },
  {
    title: "过去30天",
    selected: false,
    value: "LAST_THIRTY",
  },
]);
// 订单传参
const orderParams = ref({
  searchType: "LAST_SEVEN", // TODAY ,  YESTERDAY , LAST_SEVEN , LAST_THIRTY
  year: "",
  shopId: "",
  memberId: "",
});
// 订单概念
const overViewParams = ref({
  month: "",
  searchType: "LAST_SEVEN", // TODAY ,  YESTERDAY , LAST_SEVEN , LAST_THIRTY
  storeId: "",
  year: "",
});
const defaultParams = ref({
  month: "",
  searchType: "LAST_SEVEN", // TODAY ,  YESTERDAY , LAST_SEVEN , LAST_THIRTY
  storeId: "",
  year: "",
});
// 退单订单
const refundParams = ref({
  pageNumber: 1,
  pageSize: 20,
  searchType: "LAST_SEVEN",
  storeId: "",
  year: "",
});
const showRecords = ref(false);

//
//

watch(
  refundParams,
  (val) => {
    getOrderList();
  },
  { deep: true, immediate: true }
);
watch(orderOrRefund, () => {
  showRecords.value = false;
  refundParams.value.pageNumber = 1;
  getOrderList();
});
watch(
  orderParams,
  () => {
    initOrderChartList();
  },
  { deep: true }
);
watch(
  overViewParams,
  () => {
    initOrderOverViewList();
  },
  { deep: true }
);

function orderStatusTagType(status) {
  if (status === "COMPLETED" || status === "TAKE" || status === "PAID") return "success";
  if (status === "UNPAID" || status === "UNDELIVERED") return "warning";
  if (status === "DELIVERED") return "primary";
  return "info";
}

function serviceStatusTagType(status) {
  if (status === "COMPLETE") return "success";
  if (status === "REFUSE" || status === "BUYER_CANCEL" || status === "SELLER_TERMINATION") return "danger";
  if (status === "APPLY" || status === "WAIT_REFUND") return "warning";
  return "info";
}

function goDetail(row) {
  const sn = row.sn;
  const path = orderOrRefund.value === "order" ? "order-detail" : "after-order-detail";
  router.push({ path, query: { sn } });
}
// 订单图
function initOrderChart() {
  if (!orderChart.value) return;
  const rows = (chartList.value || []).map((item) => ({
    ...item,
    createTime: item.createTime ? String(item.createTime).split(" ")[0] : "",
    title: "交易额",
  }));

  const maxPrice = rows.reduce((max, item) => Math.max(max, Number(item.price) || 0), 0);

  orderChart.value.clear();
  orderChart.value.data(rows);
  orderChart.value.scale({
    createTime: {
      tickCount: 8,
    },
    price:
      maxPrice <= 0
        ? { min: 0, max: 100, tickCount: 5, nice: true }
        : { min: 0, tickCount: 5, nice: true },
  });
  orderChart.value.axis("createTime", {
    label: { autoHide: true, autoRotate: false },
  });
  orderChart.value.tooltip({
    showCrosshairs: true,
    shared: true,
  });

  orderChart.value
    .line()
    .position("createTime*price")
    .color("title")
    .shape("smooth");

  orderChart.value
    .point()
    .position("createTime*price")
    .color("title")
    .shape("circle")
    .style({
      stroke: "#fff",
      lineWidth: 1,
    });
  orderChart.value.area().position("createTime*price").color("title").shape("smooth");

  orderChart.value.render();
  requestAnimationFrame(() => {
    if (orderChart.value) {
      orderChart.value.forceFit();
    }
  });
}

function clickBreadcrumb(item, index) {
  let callback = JSON.parse(JSON.stringify(item));
  orderParams.value = callback;

  overViewParams.value = callback;
  refundParams.value = callback;
  refundParams.value.pageNumber = 1;
  refundParams.value.pageSize = 20;
}

// 实例化订单概览
async function initOrderOverViewList() {
  overviewLoading.value = true;
  try {
    const res = await API_Goods.getOrderOverView(overViewParams.value);
    if (res.success) {
      overViewList.value = res.result || {};
    }
  } finally {
    overviewLoading.value = false;
  }
}
// 实例化订单图表
async function initOrderChartList(name) {
  chartLoading.value = true;
  try {
    const res = await API_Goods.getOrderChart(orderParams.value);
    if (res.success) {
      chartList.value = res.result || [];
      if (!chartList.value.length) return;
      nextTick(() => {
        const container = document.getElementById("orderChart");
        if (!container) return;
        if (!orderChart.value) {
          orderChart.value = new Chart({
            container: "orderChart",
            autoFit: true,
            height: 360,
            padding: [40, 40, 64, 60],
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
        initOrderChart();
      });
    }
  } finally {
    chartLoading.value = false;
  }
}
// 统计相关订单统计
async function getOrderList() {
  tableLoading.value = true;
  try {
    let res;
    if (orderOrRefund.value === "order") {
      // 订单
      res = await API_Goods.statisticsOrderList(refundParams.value);
    } else {
      // 退单
      res = await API_Goods.statisticsOrderRefundList(refundParams.value);
    }
    if (res && res.success) {
      showRecords.value = true;
      data.value = res.result.records || [];
      total.value = res.result.total || 0;
    }
  } finally {
    tableLoading.value = false;
  }
}

// 实例化初始值
function initBaseParams() {
  let now = new Date();
  getOrderList();
  orderParams.value.year = now.getFullYear();
  overViewParams.value.year = now.getFullYear();
}

onMounted(() => {
  initBaseParams();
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
.order-stat-page {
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

.overview-layout {
  display: flex;
  align-items: stretch;
  gap: 16px;
}

.transactionList {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.metric-group {
  display: flex;
  align-items: stretch;
  background: #f8fafc;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  overflow: hidden;
}

.group-badge {
  width: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  border-right: 1px solid var(--el-border-color-lighter);

  &.is-blue {
    color: #2563eb;
    background: #eff6ff;
  }

  &.is-orange {
    color: #ea580c;
    background: #fff7ed;
  }

  &.is-gray {
    color: #64748b;
    background: #f1f5f9;
  }
}

.group-rows {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.group-cells {
  flex: 1;
  min-width: 0;
  display: grid;

  &.cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  &.cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  &.cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  &.is-second-row {
    border-top: 1px dashed var(--el-border-color-lighter);
  }
}

.cell-item {
  padding: 16px 18px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  position: relative;

  &:not(:last-child)::after {
    content: "";
    position: absolute;
    right: 0;
    top: 22%;
    height: 56%;
    width: 1px;
    background: var(--el-border-color-extra-light);
  }

  &.is-primary .cell-value {
    color: $theme_color;
  }
}

.cell-label {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.cell-value {
  font-size: 19px;
  font-weight: 700;
  color: var(--el-text-color-primary);
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.shap {
  width: 440px;
  flex-shrink: 0;
  display: flex;
}

.funnel-card {
  width: 100%;
  background: #f8fafc;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  padding: 16px 14px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.funnel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
  padding: 0 6px;

  .funnel-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .funnel-sub {
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }
}

.funnel-body {
  width: 100%;
  display: flex;
  justify-content: center;
}

.funnel-svg {
  display: block;
  max-width: 100%;
  height: auto;

  .funnel-label {
    font-size: 13px;
    fill: rgba(255, 255, 255, 0.94);
    font-weight: 500;
  }

  .funnel-value {
    font-size: 17px;
    font-weight: 700;
    fill: #ffffff;
    letter-spacing: 0.5px;
  }

  .bracket-line {
    fill: none;
    stroke: #cbd5e1;
    stroke-width: 1.5;
    stroke-dasharray: 4, 3;
  }

  .badge-bg {
    fill: #ffffff;
    stroke: #e2e8f0;
    stroke-width: 1;
    rx: 6px;
  }

  .badge-bg-highlight {
    fill: #fff7f6;
    stroke: #ffccc7;
    stroke-width: 1;
    rx: 6px;
  }

  .badge-title {
    font-size: 12px;
    fill: #64748b;
    font-weight: 400;
  }

  .badge-value {
    font-size: 13px;
    font-weight: 700;
    fill: #1e293b;
  }

  .badge-value-highlight {
    font-size: 13px;
    font-weight: 700;
    fill: #e83d39;
  }
}

.funnel-tier {
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(1.04);
  }
}

.funnel-summary {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 12px;
  padding: 10px 14px;
  background: #ffffff;
  border-radius: 6px;
  border: 1px solid var(--el-border-color-extra-light);

  .summary-col {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;

    &.dot-tier1 {
      background: #ff5c58;
    }
    &.dot-tier2 {
      background: #ff8259;
    }
    &.dot-tier3 {
      background: #ffa454;
    }
  }

  .summary-text {
    display: flex;
    flex-direction: column;

    .label {
      font-size: 11px;
      color: var(--el-text-color-secondary);
      line-height: 1.2;
    }

    .val {
      font-size: 13px;
      font-weight: 600;
      color: var(--el-text-color-primary);
      line-height: 1.3;
    }
  }

  .summary-arrow {
    color: var(--el-border-color);
    font-size: 12px;
  }
}

.chart-box {
  width: 100%;
  overflow: hidden;
}

.order-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.order-stat-tabs {
  flex: 1;
  min-width: 0;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item:focus),
  :deep(.el-tabs__item:focus-visible) {
    outline: none !important;
    box-shadow: none !important;
  }
}

.refund-goods-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.refund-goods-thumb {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid var(--el-border-color-lighter);
}

.refund-goods-empty {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  flex-shrink: 0;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-placeholder);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.refund-goods-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dual-money {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  line-height: 1.35;
}

@media (max-width: 1200px) {
  .overview-layout {
    flex-direction: column;
  }

  .shap {
    width: 100%;
  }
}
</style>
