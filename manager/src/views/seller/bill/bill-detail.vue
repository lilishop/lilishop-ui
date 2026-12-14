<template>
  <div v-loading="detailLoading" class="bill-detail-page">
    <!-- 顶部标题与流程步骤卡片 -->
    <el-card shadow="never" class="header-card">
      <div class="page-header-row">
        <div class="header-left">
          <h1 class="page-header-title">结算单详情</h1>
          <el-tag
            v-if="bill.billStatus"
            size="small"
            effect="light"
            :type="billStatusTagType(bill.billStatus)"
          >
            {{ filters.unixSellerBillStatus(bill.billStatus) }}
          </el-tag>
          <span v-if="bill.sn" class="header-sn mgmt-tabular">单号：{{ bill.sn }}</span>
        </div>
        <div class="header-actions">
          <el-button v-if="bill.billStatus == 'CHECK'" type="success" @click="pass()">
            确认付款
          </el-button>
          <el-button type="primary" :loading="downloadLoading" @click="download()">下载账单</el-button>
          <el-button @click="back">返回</el-button>
        </div>
      </div>

      <ol class="procedure-bar" aria-label="结算流程">
        <li
          v-for="(item, index) in billStatusStep"
          :key="item.status || index"
          class="procedure-item"
          :aria-current="item.className === 'current' ? 'step' : undefined"
        >
          <div class="procedure-icon" :class="item.className" aria-hidden="true">
            <span v-if="item.className === '' || bill.billStatus === 'COMPLETE'">✓</span>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <span class="procedure-text" :class="item.className">{{ item.title }}</span>
          <span v-if="index < billStatusStep.length - 1" class="procedure-line" aria-hidden="true"></span>
        </li>
      </ol>
    </el-card>

    <!-- 账单基本信息与结算汇总 -->
    <el-card shadow="never" class="mt_10">
      <div class="section-header">
        <span class="section-indicator" aria-hidden="true"></span>
        <h2 class="section-title">账单基本信息</h2>
      </div>

      <div class="info-panels">
        <div class="info-panel">
          <h3 class="info-panel-title">账单信息</h3>
          <div class="info-kv-list">
            <div class="info-kv-row">
              <span class="info-kv-label">结算单号</span>
              <span class="info-kv-value is-strong mgmt-tabular">{{ bill.sn || "—" }}</span>
            </div>
            <div class="info-kv-row">
              <span class="info-kv-label">店铺名称</span>
              <span class="info-kv-value is-strong">{{ bill.storeName || "—" }}</span>
            </div>
            <div class="info-kv-row">
              <span class="info-kv-label">起止日期</span>
              <span v-if="bill.startTime || bill.endTime" class="info-kv-value mgmt-tabular">
                {{ bill.startTime || "—" }} 至 {{ bill.endTime || "—" }}
              </span>
              <span v-else class="info-kv-value is-muted">—</span>
            </div>
            <div class="info-kv-row">
              <span class="info-kv-label">支付时间</span>
              <span
                class="info-kv-value mgmt-tabular"
                :class="bill.payTime == null ? 'is-muted' : ''"
              >
                {{ bill.payTime == null ? "未付款" : bill.payTime }}
              </span>
            </div>
          </div>
        </div>

        <div class="info-panel">
          <h3 class="info-panel-title">收款银行账户</h3>
          <div class="info-kv-list">
            <div class="info-kv-row">
              <span class="info-kv-label">银行开户名</span>
              <span class="info-kv-value">{{ bill.bankAccountName || "—" }}</span>
            </div>
            <div class="info-kv-row">
              <span class="info-kv-label">银行账号</span>
              <span class="info-kv-value mgmt-tabular">{{ bill.bankAccountNumber || "—" }}</span>
            </div>
            <div class="info-kv-row">
              <span class="info-kv-label">开户行支行</span>
              <span class="info-kv-value">{{ bill.bankName || "—" }}</span>
            </div>
            <div class="info-kv-row">
              <span class="info-kv-label">支行联行号</span>
              <span class="info-kv-value mgmt-tabular">{{ bill.bankCode || "—" }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section-header section-header-spaced">
        <span class="section-indicator" aria-hidden="true"></span>
        <h2 class="section-title">结算汇总明细</h2>
      </div>

      <!-- 净结算金额总览条 -->
      <div class="settlement-hero-bar">
        <div class="settlement-hero-main">
          <span class="settlement-hero-label">本期结算金额</span>
          <span class="settlement-hero-amount mgmt-tabular">
            {{ formatSignedPrice(summary.billPrice) }}
          </span>
        </div>
        <div class="settlement-hero-highlights">
          <div class="highlight-item">
            <span class="highlight-label">用户实付</span>
            <span class="highlight-val mgmt-tabular">{{ formatPrice(summary.orderPrice) }}</span>
          </div>
          <div class="highlight-divider" aria-hidden="true"></div>
          <div class="highlight-item">
            <span class="highlight-label">平台服务费</span>
            <span
              class="highlight-val mgmt-tabular"
              :class="Number(summary.commissionPrice) > 0 ? 'is-deduct' : 'is-zero'"
            >
              {{ formatDeductPrice(summary.commissionPrice) }}
            </span>
          </div>
          <div class="highlight-divider" aria-hidden="true"></div>
          <div class="highlight-item">
            <span class="highlight-label">退款金额</span>
            <span
              class="highlight-val mgmt-tabular"
              :class="Number(summary.refundPrice) > 0 ? 'is-deduct' : 'is-zero'"
            >
              {{ formatDeductPrice(summary.refundPrice) }}
            </span>
          </div>
        </div>
      </div>

      <!-- 双栏收支对照明细（消除 16 列横向滚动，一屏全览） -->
      <div class="settlement-panels">
        <div class="settlement-panel">
          <div class="panel-header">
            <h3 class="panel-title">收入与扣费</h3>
            <span class="panel-subtitle">订单收入、平台活动补贴及服务/分销扣费</span>
          </div>
          <div class="ledger-list">
            <div v-for="item in incomeItems" :key="item.key" class="ledger-row">
              <span class="ledger-label">{{ item.label }}</span>
              <span
                class="ledger-amount mgmt-tabular"
                :class="ledgerAmountClass(item.value, item.deduct)"
              >
                {{ item.deduct ? formatDeductPrice(item.value) : formatPrice(item.value) }}
              </span>
            </div>
          </div>
        </div>

        <div class="settlement-panel">
          <div class="panel-header">
            <h3 class="panel-title">退款与返还</h3>
            <span class="panel-subtitle">退单扣减金额、补贴返还及退单服务费返还</span>
          </div>
          <div class="ledger-list">
            <div v-for="item in refundItems" :key="item.key" class="ledger-row">
              <span class="ledger-label">{{ item.label }}</span>
              <span
                class="ledger-amount mgmt-tabular"
                :class="ledgerAmountClass(item.value, item.deduct)"
              >
                {{ item.deduct ? formatDeductPrice(item.value) : formatPrice(item.value) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 结算单流水 -->
    <el-card shadow="never" class="mt_10">
      <div class="section-header-row">
        <div class="section-header">
          <span class="section-indicator" aria-hidden="true"></span>
          <h2 class="section-title">结算单流水</h2>
        </div>
        <span class="mgmt-total-count" aria-live="polite">
          共 <span class="mgmt-total-num">{{ formatInteger(orderTotal) }}</span> 条流水
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="orderData"
        empty-text="暂无结算流水"
        style="width: 100%"
      >
        <el-table-column label="结算信息" align="center">
          <el-table-column label="时间" prop="createTime" width="166">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular">{{ row.createTime || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="业务单号" prop="orderSn" width="210" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular">{{ row.orderSn || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="业务来源" width="96" align="center">
            <template #default="{ row }">
              {{ row.orderPromotionType === "LOTTERY" ? "抽奖商品" : "订单" }}
            </template>
          </el-table-column>
          <el-table-column label="活动结算类型" width="116" align="center">
            <template #default="{ row }">
              {{ { NONE: "—", POINTS: "积分商品", KANJIA: "砍价商品", LOTTERY: "抽奖商品" }[row.activitySettlementType] || "—" }}
            </template>
          </el-table-column>
          <el-table-column label="子订单号" prop="orderItemSn" width="210" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular">{{ row.orderItemSn || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="类型" prop="flowType" width="80" align="center">
            <template #default="{ row }">
              <template v-if="row">
                <el-tag v-if="isPayFlow(row)" size="small" effect="light" type="primary">收款</el-tag>
                <el-tag v-else size="small" effect="light" type="danger">退款</el-tag>
              </template>
            </template>
          </el-table-column>
          <el-table-column label="结算金额" prop="billPrice" width="116" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="isPayFlow(row)" class="mgmt-amount-strong mgmt-tabular">
                  {{ formatPrice(row.billPrice) }}
                </span>
                <priceColorScheme v-else :value="negate(row.billPrice)" :color="$mainColor" />
              </template>
            </template>
          </el-table-column>
        </el-table-column>

        <el-table-column label="收入" align="center">
          <el-table-column label="补贴" width="110" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="orderSubsidyDisplay(row) === '-'" class="mgmt-empty-dash">—</span>
                <span v-else-if="isPayFlow(row)" class="mgmt-tabular">
                  {{ formatPrice(orderSubsidyDisplay(row)) }}
                </span>
                <priceColorScheme v-else :value="negate(orderSubsidyDisplay(row))" />
              </template>
            </template>
          </el-table-column>
          <el-table-column label="用户实付" prop="finalPrice" width="110" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="isPayFlow(row)" class="mgmt-tabular">{{ formatPrice(row.finalPrice) }}</span>
                <priceColorScheme v-else :value="negate(row.finalPrice)" />
              </template>
            </template>
          </el-table-column>
          <el-table-column label="合计" width="110" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="isPayFlow(row)" class="mgmt-tabular">{{ formatPrice(orderIncomeTotal(row)) }}</span>
                <priceColorScheme v-else :value="negate(orderIncomeTotal(row))" />
              </template>
            </template>
          </el-table-column>
        </el-table-column>

        <el-table-column label="支出" align="center">
          <el-table-column label="佣金来源" prop="commissionMode" width="96" align="center">
            <template #default="{ row }">
              <template v-if="row">
                <el-tag
                  v-if="row.commissionMode === 'STORE'"
                  size="small"
                  effect="light"
                  type="warning"
                >
                  按店铺
                </el-tag>
                <el-tag
                  v-else-if="row.commissionMode === 'CATEGORY'"
                  size="small"
                  effect="light"
                  type="info"
                >
                  按分类
                </el-tag>
                <span v-else class="mgmt-empty-dash">—</span>
              </template>
            </template>
          </el-table-column>
          <el-table-column label="佣金比例" prop="commissionRate" width="90" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="formatCommissionRate(row.commissionRate) === '-'" class="mgmt-empty-dash">—</span>
                <span v-else class="mgmt-tabular">{{ formatCommissionRate(row.commissionRate) }}</span>
              </template>
            </template>
          </el-table-column>
          <el-table-column label="平台服务费" prop="commissionPrice" width="110" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="orderCommissionDisplay(row) === '-'" class="mgmt-empty-dash">—</span>
                <priceColorScheme
                  v-else-if="isPayFlow(row)"
                  :value="negate(row.commissionPrice)"
                />
                <span v-else class="mgmt-tabular">{{ formatPrice(row.commissionPrice) }}</span>
              </template>
            </template>
          </el-table-column>
          <el-table-column label="分销佣金" prop="distributionRebate" width="110" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <span v-if="orderDistributionRebateDisplay(row) === '-'" class="mgmt-empty-dash">—</span>
                <priceColorScheme
                  v-else-if="isPayFlow(row)"
                  :value="negate(row.distributionRebate)"
                />
                <span v-else class="mgmt-tabular">{{ formatPrice(row.distributionRebate) }}</span>
              </template>
            </template>
          </el-table-column>
          <el-table-column label="合计" width="110" align="right">
            <template #default="{ row }">
              <template v-if="row">
                <priceColorScheme
                  v-if="isPayFlow(row)"
                  :value="negate(orderExpenseTotal(row))"
                />
                <span v-else class="mgmt-tabular">{{ formatPrice(orderExpenseTotal(row)) }}</span>
              </template>
            </template>
          </el-table-column>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="orderParam.pageNumber"
          v-model:page-size="orderParam.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="orderTotal"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="orderChangePage"
          @size-change="orderChangePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as filters from "@/utils/filters";
import * as API_Shop from "@/api/shops";
import { Message, Modal } from "@/utils/message";
import { useAppStore } from "@/stores/app";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "bill-detail" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const detailLoading = ref(false);
const loading = ref(false);
const downloadLoading = ref(false);
const billData = ref([
  {
    billPrice: 0,
    orderPrice: 0,
    siteCouponCommission: 0,
    pointSettlementPrice: 0,
    kanjiaSettlementPrice: 0,
    giftCardSubsidy: 0,
    lotterySettlementPrice: 0,
    distributionCommission: 0,
    commissionPrice: 0,
    refundPrice: 0,
    siteCouponRefundCommission: 0,
    pointRefundSettlementPrice: 0,
    kanjiaRefundSettlementPrice: 0,
    giftCardRefundSubsidy: 0,
    distributionRefundCommission: 0,
    refundCommissionPrice: 0,
  },
]);
const id = ref("");
const bill = ref({});
const orderData = ref([]);
const orderParam = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "id",
  order: "desc",
  startDate: null,
  endDate: null,
});
const orderTotal = ref(0);
const billStatusList = ref([
  { status: "OUT", value: "已出账", title: "生成账单" },
  { status: "CHECK", value: "已对账", title: "商家对账" },
  { status: "PAY", value: "已付款", title: "平台付款" },
  { status: "COMPLETE", value: "已完成", title: "结算完成" },
]);
const billStatusStep = ref([]);

function billStatusTagType(status) {
  if (status === "OUT") return "primary";
  if (status === "CHECK") return "warning";
  if (status === "COMPLETE") return "success";
  return "info";
}

function back() {
  appStore.removeTag("bill-detail");
  if (window.history.length > 1) {
    router.go(-1);
  } else {
    router.push({ path: "/billList" });
  }
}

const summary = computed(() => billData.value[0] || {});

const incomeItems = computed(() => {
  const s = summary.value;
  return [
    { key: "orderPrice", label: "用户实付", value: s.orderPrice, deduct: false },
    { key: "siteCouponCommission", label: "平台优惠券补贴", value: s.siteCouponCommission, deduct: false },
    { key: "pointSettlementPrice", label: "积分商品补贴", value: s.pointSettlementPrice, deduct: false },
    { key: "kanjiaSettlementPrice", label: "砍价商品补贴", value: s.kanjiaSettlementPrice, deduct: false },
    { key: "lotterySettlementPrice", label: "抽奖商品结算", value: s.lotterySettlementPrice, deduct: false },
    { key: "giftCardSubsidy", label: "礼品卡补贴", value: s.giftCardSubsidy, deduct: false },
    { key: "distributionCommission", label: "分销佣金", value: s.distributionCommission, deduct: true },
    { key: "commissionPrice", label: "平台服务费", value: s.commissionPrice, deduct: true },
  ];
});

const refundItems = computed(() => {
  const s = summary.value;
  return [
    { key: "refundPrice", label: "退款金额", value: s.refundPrice, deduct: true },
    { key: "siteCouponRefundCommission", label: "退单返还平台优惠券补贴", value: s.siteCouponRefundCommission, deduct: true },
    { key: "pointRefundSettlementPrice", label: "退单返还积分商品补贴", value: s.pointRefundSettlementPrice, deduct: true },
    { key: "kanjiaRefundSettlementPrice", label: "退单返还砍价商品补贴", value: s.kanjiaRefundSettlementPrice, deduct: true },
    { key: "giftCardRefundSubsidy", label: "礼品卡返还", value: s.giftCardRefundSubsidy, deduct: true },
    { key: "distributionRefundCommission", label: "退单返还分销佣金", value: s.distributionRefundCommission, deduct: false },
    { key: "refundCommissionPrice", label: "退单返还平台服务费", value: s.refundCommissionPrice, deduct: false },
  ];
});

function formatPrice(value) {
  return filters.unitPrice(value, "￥");
}
function formatSignedPrice(value) {
  const num = Number(value || 0);
  if (num < 0) {
    return `-${filters.unitPrice(Math.abs(num), "￥")}`;
  }
  return filters.unitPrice(num, "￥");
}
function formatDeductPrice(value) {
  const num = Number(value || 0);
  if (num === 0) return filters.unitPrice(0, "￥");
  return `-${filters.unitPrice(Math.abs(num), "￥")}`;
}
function ledgerAmountClass(value, isDeduct) {
  const num = Number(value || 0);
  if (num === 0) return "is-zero";
  return isDeduct ? "is-deduct" : "is-active";
}
function negate(value) {
  return 0 - value;
}
function isPayFlow(row) {
  return row.flowType === "PAY";
}
/** 流水明细统一读取活动金额，账单上方仍按活动类型展示分类汇总。 */
function orderSubsidyTotal(row) {
  return Number(row.activitySettlementPrice || 0) + Number(row.siteCouponCommission || 0);
}
function orderSubsidyDisplay(row) {
  const total = orderSubsidyTotal(row);
  return total === 0 ? "-" : total;
}
function orderIncomeTotal(row) {
  return Number(row.finalPrice || 0) + orderSubsidyTotal(row);
}
function orderCommissionDisplay(row) {
  return row.commissionPrice == 0 ? "-" : row.commissionPrice;
}
function formatCommissionRate(rate) {
  if (rate === null || rate === undefined || rate === "") return "-";
  const num = Number(rate);
  if (Number.isNaN(num)) return "-";
  const text = Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, "");
  return `${text}%`;
}
function orderDistributionRebateDisplay(row) {
  return row.distributionRebate == 0 ? "-" : row.distributionRebate;
}
function orderExpenseTotal(row) {
  return Number(row.commissionPrice || 0) + Number(row.distributionRebate || 0);
}
function getBillStatusStep() {
  billStatusStep.value = [];
  let current = "";
  let myCur = false;
  let myIdx = 0;
  billStatusList.value.map((item, index) => {
    if (item.status === bill.value.billStatus) {
      myCur = true;
      myIdx = index;
      current = "";
    } else if (!myCur) {
      current = "";
    } else if (myIdx + 1 === index) {
      current = "current";
    } else {
      current = "future";
    }
    billStatusStep.value.push({ ...item, className: current });
  });
  if (bill.value.billStatus === "COMPLETE") {
    billStatusStep.value[billStatusStep.value.length - 1].className = "current";
  }
}
function orderChangePage(v) {
  orderParam.pageNumber = v;
  getOrder();
}
function orderChangePageSize(v) {
  orderParam.pageNumber = 1;
  orderParam.pageSize = v;
  getOrder();
}
function pass() {
  const snText = bill.value.sn ? `（单号：${bill.value.sn}，结算金额：${formatSignedPrice(summary.value.billPrice)}）` : "";
  Modal.confirm({
    title: "结算单付款",
    content: `确定结算单${snText}已付款？`,
    loading: true,
    onOk: () => {
      API_Shop.pay(id.value)
        .then((res) => {
          if (res && res.success) {
            Message.success(res.message || "付款确认成功");
            init();
          }
        })
        .catch(() => {})
        .finally(() => {
          Modal.remove();
        });
    },
  });
}
function download() {
  if (downloadLoading.value) return;
  downloadLoading.value = true;
  API_Shop.downloadBill(id.value)
    .then((res) => {
      const blob = new Blob([res], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      if ("download" in document.createElement("a")) {
        const link = document.createElement("a");
        link.download = "结算单-" + id.value + ".xlsx";
        link.style.display = "none";
        link.href = URL.createObjectURL(blob);
        document.body.appendChild(link);
        link.click();
        URL.revokeObjectURL(link.href);
        document.body.removeChild(link);
      } else {
        navigator.msSaveBlob(blob, "结算单-" + id.value + ".xlsx");
      }
    })
    .catch(() => {
      Message.error("下载账单失败，请稍后重试");
    })
    .finally(() => {
      downloadLoading.value = false;
    });
}
function init() {
  id.value = route.query.id;
  getDetail();
}
function getDetail() {
  detailLoading.value = true;
  API_Shop.getBuyBillDetail(id.value)
    .then((res) => {
      if (res && res.success) {
        bill.value = res.result || {};
        initTable();
        orderParam.startDate = bill.value.startTime;
        orderParam.endDate = bill.value.endTime;
        getOrder();
        getBillStatusStep();
      }
    })
    .finally(() => {
      detailLoading.value = false;
    });
}
function initTable() {
  const billValue = bill.value;
  const money = (val) => (val === null || val === undefined || val === "" ? 0 : val);

  billData.value[0].billPrice = money(billValue.billPrice);
  billData.value[0].orderPrice = money(billValue.orderPrice);
  billData.value[0].siteCouponCommission = money(billValue.siteCouponCommission);
  billData.value[0].pointSettlementPrice = money(billValue.pointSettlementPrice);
  billData.value[0].kanjiaSettlementPrice = money(billValue.kanjiaSettlementPrice);
  billData.value[0].giftCardSubsidy = money(billValue.giftCardSubsidy);
  billData.value[0].lotterySettlementPrice = money(billValue.lotterySettlementPrice);
  billData.value[0].distributionCommission = money(billValue.distributionCommission);
  billData.value[0].commissionPrice = money(billValue.commissionPrice);
  billData.value[0].refundPrice = money(billValue.refundPrice);
  billData.value[0].siteCouponRefundCommission = money(billValue.siteCouponRefundCommission);
  billData.value[0].pointRefundSettlementPrice = money(billValue.pointRefundSettlementPrice);
  billData.value[0].kanjiaRefundSettlementPrice = money(billValue.kanjiaRefundSettlementPrice);
  billData.value[0].giftCardRefundSubsidy = money(billValue.giftCardRefundSubsidy);
  billData.value[0].distributionRefundCommission = money(billValue.distributionRefundCommission);
  billData.value[0].refundCommissionPrice = money(billValue.refundCommissionPrice);
}
function getOrder() {
  loading.value = true;
  API_Shop.getStoreFlow(id.value, orderParam)
    .then((res) => {
      if (res && res.result) {
        orderData.value = res.result.records || [];
        orderTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  init();
});
</script>

<style scoped lang="scss">
.bill-detail-page {
  padding-bottom: 20px;
}

.page-header-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.page-header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.header-sn {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.procedure-bar {
  margin: 16px 0 0;
  padding: 16px 0 0;
  list-style: none;
  border-top: 1px solid var(--el-border-color-lighter);
  display: flex;
  align-items: center;
  gap: 12px;
  overflow-x: auto;
}

.procedure-item {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;

  &:last-child {
    flex: 0 0 auto;
  }
}

.procedure-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  background-color: var(--el-color-primary-light-9);
  color: var(--el-color-primary);

  &.current {
    background-color: var(--el-color-primary);
    color: #fff;
  }

  &.future {
    background-color: #f4f4f5;
    color: var(--el-text-color-secondary);
  }
}

.procedure-text {
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);
  white-space: nowrap;

  &.future {
    color: var(--el-text-color-secondary);
    font-weight: 400;
  }
}

.procedure-line {
  flex: 1;
  height: 1px;
  background-color: var(--el-border-color-lighter);
  margin: 0 8px;
}

.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  .section-header {
    margin-bottom: 0;
  }
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;

  .section-indicator {
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background-color: var(--el-color-primary);
  }

  .section-title {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.section-header-spaced {
  margin-top: 20px;
}

.info-panels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.info-panel {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  padding: 12px 16px 6px;
  background: #fff;
  min-width: 0;
}

.info-panel-title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  padding-bottom: 10px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.info-kv-list {
  padding: 4px 0;
}

.info-kv-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  border-bottom: 1px dashed var(--el-border-color-lighter);

  &:last-child {
    border-bottom: none;
  }
}

.info-kv-label {
  font-size: 13px;
  color: var(--el-text-color-secondary);
  flex-shrink: 0;
}

.info-kv-value {
  font-size: 13px;
  color: var(--el-text-color-primary);
  text-align: right;
  word-break: break-all;

  &.is-strong {
    font-weight: 600;
  }

  &.is-muted {
    color: var(--el-text-color-secondary);
  }
}

.settlement-hero-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 16px 20px;
  background: #f8fafc;
  border: 1px solid #eef2f7;
  border-radius: 8px;
  margin-bottom: 14px;
}

.settlement-hero-main {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.settlement-hero-label {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.settlement-hero-amount {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--el-color-primary);
}

.settlement-hero-highlights {
  display: flex;
  align-items: center;
  gap: 24px;
}

.highlight-item {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.highlight-label {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.highlight-val {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);

  &.is-deduct {
    color: var(--el-color-danger);
  }

  &.is-zero {
    color: var(--el-text-color-secondary);
    font-weight: 400;
  }
}

.highlight-divider {
  width: 1px;
  height: 28px;
  background: #e5eaf3;
}

.settlement-panels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.settlement-panel {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.panel-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 16px;
  background: #fafafa;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.panel-title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.panel-subtitle {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.ledger-list {
  padding: 4px 16px;
}

.ledger-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px dashed var(--el-border-color-lighter);

  &:last-child {
    border-bottom: none;
  }
}

.ledger-label {
  font-size: 13px;
  color: var(--el-text-color-regular);
}

.ledger-amount {
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);

  &.is-active {
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  &.is-deduct {
    font-weight: 600;
    color: var(--el-color-danger);
  }

  &.is-zero {
    font-weight: 400;
    color: var(--el-text-color-secondary);
  }
}

@media (max-width: 768px) {
  .info-panels,
  .settlement-panels {
    grid-template-columns: 1fr;
  }

  .settlement-hero-highlights {
    flex-wrap: wrap;
    gap: 14px;
  }
}
</style>
