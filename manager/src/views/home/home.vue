<template>
  <div class="home-container">
    <!-- 统计 -->
    <div class="card">
      <h4>基本信息</h4>
      <div class="count-list flex">
        <button type="button" class="count-item" @click="navigateTo('managerGoods')">
          <div aria-hidden="true">
            <el-icon class="icon" :size="31"><Picture /></el-icon>
          </div>
          <div>
            <div class="counts">{{ homeMetric("goodsNum") }}</div>
            <div>商品数量</div>
          </div>
        </button>
        <button type="button" class="count-item" @click="navigateTo('memberList')">
          <div aria-hidden="true">
            <el-icon class="icon" :size="31"><User /></el-icon>
          </div>
          <div>
            <div class="counts">{{ homeMetric("memberNum") }}</div>
            <div>会员数量</div>
          </div>
        </button>
        <button type="button" class="count-item" @click="navigateTo('orderList')">
          <div aria-hidden="true">
            <el-icon class="icon" :size="31"><List /></el-icon>
          </div>
          <div>
            <div class="counts">{{ homeMetric("orderNum") }}</div>
            <div>订单数量</div>
          </div>
        </button>
        <button type="button" class="count-item" @click="navigateTo('shopList')">
          <div aria-hidden="true">
            <el-icon class="icon" :size="31"><DataLine /></el-icon>
          </div>
          <div>
            <div class="counts">{{ homeMetric("storeNum") }}</div>
            <div>店铺数量</div>
          </div>
        </button>
      </div>
    </div>

    <!-- 今日待办 -->
    <div class="card">
      <h4>今日待办</h4>
      <div class="todo-list flex">
        <button type="button" class="todo-item" @click="navigateTo('applyGoods')">
          <div class="counts">{{ notices.goods || 0 }}</div>
          <div>待审核商品</div>
        </button>
        <button type="button" class="todo-item" @click="navigateTo('shopAuth')">
          <div class="counts">{{ notices.store || 0 }}</div>
          <div>待审核店铺</div>
        </button>
        <button type="button" class="todo-item" @click="navigateTo('orderComplaint')">
          <div class="counts">{{ notices.complain || 0 }}</div>
          <div>待审核投诉</div>
        </button>
        <button type="button" class="todo-item" @click="navigateTo('afterSaleOrder')">
          <div class="counts">{{ notices.refund || 0 }}</div>
          <div>待审核售后</div>
        </button>
        <button type="button" class="todo-item" @click="goDistributionCash">
          <div class="counts">
            {{ notices.distributionCash || 0 }}
          </div>
          <div>待审核分销提现</div>
        </button>
        <button type="button" class="todo-item" @click="navigateTo('accountStatementBill')">
          <div class="counts">{{ notices.waitPayBill || 0 }}</div>
          <div>待审核分账</div>
        </button>
        <button type="button" class="todo-item" @click="goAppointmentWorkOrders">
          <div class="counts">{{ notices.appointmentWorkOrder || 0 }}</div>
          <div>未完成预约工单</div>
        </button>
        <button type="button" class="todo-item" @click="goMemberWithdrawApply">
          <div class="counts">{{ notices.balanceCash || 0 }}</div>
          <div>待审核会员提现</div>
        </button>
      </div>
    </div>

    <!-- 今日，流量概括 -->
    <div class="card flow">
      <div class="flow-list flex">
        <div class="flow-item">
          <div class="flow-member">
            <div>当前在线人数</div>
            <span>
              {{ homeMetric("currentNumberPeopleOnline") }}</span>
          </div>
          <div class="flow-wrapper">
            <h4>流量概括</h4>
            <div class="flow-box flex">
              <div class="flow-box-item">
                <div>今日访客数</div>
                <div class="counts">
                  {{ homeMetric("todayUV") }}
                </div>
              </div>
              <div class="flow-box-item">
                <div>昨日访客数</div>
                <div class="counts">
                  {{ homeMetric("yesterdayUV") }}
                </div>
              </div>
            </div>

            <div class="flow-splice flex">
              <div class="flow-box-splice">
                <div>前七日访客数</div>
                <div class="counts">
                  {{ homeMetric("lastSevenUV") }}
                </div>
              </div>
              <div class="flow-box-splice">
                <div>前三十日访客数</div>
                <div class="counts">
                  {{ homeMetric("lastThirtyUV") }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="today-box">
          <h4>今日概括</h4>
          <div class="today-list flex">
            <div class="today-item">
              <div>今日订单数</div>
              <span>{{ homeMetric("todayOrderNum") }}</span>
            </div>
            <div class="today-item">
              <div>今日交易额</div>
              <span>{{ homeData ? $filters.unitPrice(homeData.todayOrderPrice, "￥") : "-" }}</span>
            </div>
            <div class="today-item">
              <div>今日新增店铺</div>
              <span>{{ homeMetric("todayStoreNum") }}</span>
            </div>
            <div class="today-item">
              <div>今日新增会员数</div>
              <span>{{ homeMetric("todayMemberNum") }}</span>
            </div>
            <div class="today-item">
              <div>今日上架商品数量</div>
              <span>{{ homeMetric("todayGoodsNum") }}</span>
            </div>
            <div class="today-item">
              <div>今日新增评论</div>
              <span>{{ homeMetric("todayMemberEvaluation") }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- chart -->
    <div class="card transform">
      <div>
        <h4>最近48小时在线人数（整点为准）</h4>
        <div id="historyMemberChart"></div>
      </div>
    </div>
    <div class="card range-card">
      <div class="range-bar">
        <h4>统计范围</h4>
        <div class="range-options" role="group" aria-label="快捷时间范围">
          <button
            v-for="item in rangeOptions"
            :key="item.searchType"
            type="button"
            class="range-option-btn"
            :class="{ active: !rangeMonth && rangeKey === item.searchType }"
            :aria-pressed="!rangeMonth && rangeKey === item.searchType"
            @click="changeRange(item)"
          >{{ item.title }}</button>
          <el-select
            v-model="rangeMonth"
            clearable
            aria-label="按月筛选统计范围"
            placeholder="按月"
            style="width: 140px"
            @change="changeMonth"
          >
            <el-option
              v-for="item in recentMonths"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </div>
      <p class="range-tip">流量走势、交易趋势和热卖 TOP10 使用同一时间范围，当前为{{ rangeTitle }}。</p>
    </div>
    <!-- chart -->
    <div class="charts flex">
      <div class="chart-item">
        <h4>流量走势</h4>
        <div id="pvChart"></div>
      </div>
      <div class="chart-item">
        <h4>交易趋势</h4>
        <div id="orderChart"></div>
      </div>
    </div>

    <!-- top10商品 -->
    <div class="card transform">
      <h4>热卖商品TOP10 · {{ rangeTitle }}</h4>
      <el-table stripe :data="topHotGoodsData" style="width: 100%">
        <el-table-column type="index" label="排名" width="100" align="center" />
        <el-table-column prop="goodsName" label="商品名称" />
        <el-table-column prop="price" label="价格" width="140" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular" :style="{ color: $mainColor }">{{ $filters.unitPrice(row.price, '￥') }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="num" label="销量" width="100" align="right" sortable>
          <template #default="{ row }">
            <span class="mgmt-tabular">{{ row.num ?? 0 }}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- top10店铺 -->
    <div class="card transform">
      <h4>热卖店铺TOP10 · {{ rangeTitle }}</h4>
      <el-table stripe :data="topHotShopsData" style="width: 100%">
        <el-table-column type="index" label="排名" width="100" align="center" />
        <el-table-column prop="storeName" label="店铺名称" />
        <el-table-column prop="price" label="销售额" width="140" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular" :style="{ color: $mainColor }">{{ $filters.unitPrice(row.price, '￥') }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="num" label="销量" width="100" align="right" sortable>
          <template #default="{ row }">
            <span class="mgmt-tabular">{{ row.num ?? 0 }}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Picture, User, List, DataLine } from "@element-plus/icons-vue";
import { homeStatistics, hotGoods, hotShops, getNoticePage } from "@/api/index";
import * as API_Goods from "@/api/goods";
import { Chart } from "@antv/g2";
import * as API_Member from "@/api/member";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "home" });

const router = useRouter();
const appStore = useAppStore();

const topHotGoodsData = ref([]); //热卖商品集合
const topHotShopsData = ref([]); //热卖店铺集合
const awaitTodoData = ref(""); //今日待办集合
const homeData = ref(null); // 首页统计；未取得有效响应时为 null，不能将失败显示为业务零值
const pvChart = ref(""); // 流量统计
const orderChart = ref(""); // 订单统计
const historyMemberChart = ref(""); // 最近会员流量统计
const rangeKey = ref("LAST_SEVEN");
const rangeMonth = ref("");
const rangeOptions = ref([
  { title: "今天", searchType: "TODAY" },
  { title: "昨天", searchType: "YESTERDAY" },
  { title: "过去7天", searchType: "LAST_SEVEN" },
  { title: "过去30天", searchType: "LAST_THIRTY" },
]);

// 原代码未在 data 声明、直接挂 this 的字段，补声明为普通变量
let orderChartData = []; // 订单图表数据
let data = []; // 浏览量图表数据
let chartList = []; // 历史在线人数图表数据

const notices = computed(() => appStore.notices || {});

const recentMonths = computed(() => {
  const list = [];
  const now = new Date();
  for (let i = 0; i < 12; i += 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    list.push({
      value: `${year}-${month}`,
      label: `${year}年${month}月`,
    });
  }
  return list;
});

const rangeTitle = computed(() => {
  if (rangeMonth.value) {
    const found = recentMonths.value.find((item) => item.value === rangeMonth.value);
    return found ? found.label : rangeMonth.value;
  }
  const found = rangeOptions.value.find((item) => item.searchType === rangeKey.value);
  return found ? found.title : "过去7天";
});

// 路由跳转
function navigateTo(name) {
  if (name === "applyGoods") {
    router.push({ name: "manager-goods", query: { goodsStatus: "TOBEAUDITED" } });
    return;
  }
  router.push({
    name,
  });
}

// 跳转到分销提现，并打开待处理标签页
function goDistributionCash() {
  router.push({
    name: 'distributionCash',
    query: { tabStatus: 'APPLY' }
  });
}

function goAppointmentWorkOrders() {
  router.push({
    name: "manager-appointment-work-orders",
    query: { serviceStatus: "OPEN" },
  });
}

function goMemberWithdrawApply() {
  router.push({
    name: "withdrawApply",
    query: { applyStatus: "APPLY" },
  });
}

function rangeQuery() {
  if (rangeMonth.value) {
    const [year, month] = rangeMonth.value.split("-");
    return { year, month };
  }
  return { searchType: rangeKey.value || "LAST_SEVEN" };
}

function changeRange(item) {
  rangeMonth.value = "";
  rangeKey.value = item.searchType;
  reloadRange();
}

function changeMonth(value) {
  rangeMonth.value = value || "";
  if (!rangeMonth.value) {
    rangeKey.value = "LAST_SEVEN";
  }
  reloadRange();
}

function reloadRange() {
  toHotGoods();
  topHotShops();
  getPvChart();
  initOrderChartList();
}

// top10热卖商品
async function toHotGoods() {
  let res = await hotGoods(rangeQuery());
  topHotGoodsData.value = res.success ? res.result || [] : [];
}

// top10热卖店铺
async function topHotShops() {
  let res = await hotShops(rangeQuery());
  topHotShopsData.value = res.success ? res.result || [] : [];
}

// 今日待办
async function awaitTodo() {
  let res = await getNoticePage();
  res.success ? (awaitTodoData.value = res.result) : "";
}

/**
 * 展示首页计数；未取得有效统计时显示占位符，成功响应中的零值沿用原显示口径。
 * @param {string} field 首页统计字段名
 * @returns {number|string} 统计值或未取得数据的占位符
 */
function homeMetric(field) {
  return homeData.value ? homeData.value[field] || 0 : "-";
}

/** 获取首页统计；网络或业务失败均清空统计，错误提示由公共请求层负责。 */
async function getHomeData() {
  homeData.value = null;
  try {
    const res = await homeStatistics();
    if (res.success && res.result) {
      const price = res.result.todayOrderPrice;
      const amount = price === null || price === undefined || price === "" || price === "null"
        ? 0
        : Number(price);
      homeData.value = {
        ...res.result,
        todayOrderPrice: Number.isNaN(amount) ? 0 : amount,
      };
    }
  } catch {
    // 请求层统一提示网络错误；此处保留占位符，避免显示旧统计或未处理的 Promise 拒绝。
    homeData.value = null;
  }
}

/** 生成整数指标 Y 轴刻度配置，避免人数/浏览量出现 0.5 等小数刻度 */
function buildIntegerAxisScale(values) {
  const maxVal = values.reduce((max, val) => Math.max(max, Number(val) || 0), 0);
  if (maxVal <= 0) {
    return { min: 0, max: 4, tickInterval: 1 };
  }
  if (maxVal <= 4) {
    return { min: 0, max: Math.max(4, Math.ceil(maxVal)), tickInterval: 1 };
  }
  return {
    min: 0,
    nice: true,
    tickCount: 5,
    formatter: (v) => String(Math.round(Number(v) || 0)),
  };
}

/** 生成金额指标 Y 轴刻度配置，避免全 0 数据仅渲染单一 0 刻度 */
function buildAmountAxisScale(values) {
  const maxVal = values.reduce((max, val) => Math.max(max, Number(val) || 0), 0);
  if (maxVal <= 0) {
    return { min: 0, max: 100, tickCount: 5, nice: true };
  }
  return { min: 0, nice: true, tickCount: 5 };
}

// 实例化订单图表
async function initOrderChartList() {
  orderChart.value ? orderChart.value.clear() : ''
  const res = await API_Goods.getOrderChart(rangeQuery());
  if (res.success) {
    orderChartData = res.result || [];

    if (!orderChart.value) {
      orderChart.value = new Chart({
        container: "orderChart",
        autoFit: true,
        height: 340,
        padding: [32, 36, 64, 56],
      });
    }

    initOrderChart(); //订单表
  }
}

// 订单表
function initOrderChart() {
  let chartData = orderChartData || [];

  chartData.forEach((item) => {
    const time = item.createTime ? String(item.createTime) : "";
    item.createTime = time.includes(" ") ? time.split(" ")[0] : time;
    item.price = Number(item.price) || 0;
    item.title = "交易额";
  });
  orderChart.value.data(chartData);
  orderChart.value.scale({
    createTime: { tickCount: 7 },
    price: buildAmountAxisScale(chartData.map((item) => item.price)),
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
}

// 浏览量统计图
function initPvChart() {
  let uv = [];
  let pv = [];
  const rows = Array.isArray(data) ? data : [];
  rows.forEach((item) => {
    uv.push({
      date: item.date,
      uvNum: Number(item.uvNum) || 0,
      title: "访客数UV",
      pv: Number(item.uvNum) || 0,
    });

    pv.push({
      date: item.date,
      pvNum: Number(item.pvNum) || 0,
      pv: Number(item.pvNum) || 0,
      title: "浏览量PV",
    });
  });

  let chartData = [...uv, ...pv];

  pvChart.value.data(chartData);
  pvChart.value.scale({
    date: { tickCount: 7 },
    pv: buildIntegerAxisScale(chartData.map((item) => item.pv)),
  });
  pvChart.value.axis("date", {
    label: { autoHide: true, autoRotate: false },
  });

  pvChart.value.tooltip({
    showCrosshairs: true,
    shared: true,
  });

  pvChart.value
    .line()
    .position("date*pv")
    .color("title")
    .shape("smooth");

  pvChart.value
    .point()
    .position("date*pv")
    .color("title")
    .shape("circle")
    .style({
      stroke: "#fff",
      lineWidth: 1,
    });
  pvChart.value.area().position("date*pv").color("title").shape("smooth");

  pvChart.value.render();
}

// 浏览量
async function getPvChart() {
  pvChart.value ? pvChart.value.clear() : ''
  API_Member.getStatisticsList(rangeQuery()).then((res) => {
    if (res.result) {
      data = res.result || [];

      if (!pvChart.value) {
        pvChart.value = new Chart({
          container: "pvChart",
          autoFit: true,
          height: 340,
          padding: [32, 36, 64, 56],
        });
      }
      initPvChart();
    }
  });
}

// 实例化会员流量图表
async function initHistoryMemberChartList() {
  historyMemberChart.value ? historyMemberChart.value.clear() : ''
  const res = await API_Member.historyMemberChartList();
  if (res.success) {
    chartList = res.result;

    if (!historyMemberChart.value) {
      historyMemberChart.value = new Chart({
        container: "historyMemberChart",
        autoFit: true,
        height: 320,
        padding: [32, 36, 64, 56],
      });
    }

    initHistoryMemberChart();
  }
}

// 历史在线人数
function initHistoryMemberChart() {
  // 默认已经加载 legend-filter 交互
  let chartData = chartList || [];
  let num = [];
  let lastNum = [];
  chartData.forEach((item) => {
    num.push({
      date: item.date.substring(5),
      title: "最近48小时",
      num: Number(item.num) || 0,
      res: Number(item.num) || 0,
    });

    lastNum.push({
      date: item.date.substring(5),
      title: "上一周期",
      lastNum: Number(item.lastNum) || 0,
      res: Number(item.lastNum) || 0,
    });
  });
  let params = [...num, ...lastNum];
  historyMemberChart.value.data(params);
  historyMemberChart.value.scale({
    date: { tickCount: 8 },
    res: buildIntegerAxisScale(params.map((item) => item.res)),
  });
  historyMemberChart.value.axis("date", {
    label: { autoHide: true, autoRotate: false },
  });

  historyMemberChart.value.tooltip({
    showCrosshairs: true,
    shared: true,
  });

  historyMemberChart.value
    .line()
    .position("date*res")
    .color("title")
    .shape("smooth");
  historyMemberChart.value
    .point()
    .position("date*res")
    .color("title")
    .shape("circle")
    .size(3);

  historyMemberChart.value
    .area()
    .position("date*res")
    .color("title")
    .shape("smooth");

  historyMemberChart.value.render();
}

// 初始化信息
function init() {
  toHotGoods();
  topHotShops();
  awaitTodo();
  getHomeData();
  getPvChart();
  initOrderChartList();
  initHistoryMemberChartList();
}

function destroyCharts() {
  if (pvChart.value) {
    pvChart.value.destroy();
    pvChart.value = null;
  }
  if (orderChart.value) {
    orderChart.value.destroy();
    orderChart.value = null;
  }
  if (historyMemberChart.value) {
    historyMemberChart.value.destroy();
    historyMemberChart.value = null;
  }
}

onBeforeUnmount(() => {
  destroyCharts();
});

onMounted(() => {
  init();
});
</script>
<style lang="scss" scoped>
@import "./home.scss";
</style>
