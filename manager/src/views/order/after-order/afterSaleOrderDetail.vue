<template>
  <div class="after-sale-detail-page" v-loading="detailLoading">
    <!-- 顶部单行紧凑头栏 -->
    <div class="detail-top-bar">
      <div class="top-bar-left">
        <el-button link class="back-link" @click="goBack">返回</el-button>
        <span class="top-divider" />
        <div class="sn-block">
          <span class="sn-value font-mono">{{ sn }}</span>
          <button v-if="sn" type="button" class="copy-inline-btn" @click="copyText(sn, '售后单号')">
            复制
          </button>
        </div>
        <span :class="['status-indicator', `is-${getStatusTone(afterSaleInfo.serviceStatus)}`]">
          <span class="status-dot" />
          <span>{{ afterSaleInfo.serviceName || "加载中..." }}</span>
        </span>
        <span class="top-meta-text">{{ headerMetaText }}</span>
      </div>

      <div class="top-bar-actions">
        <el-button v-if="afterSaleInfo.orderSn" plain @click="viewOrder(afterSaleInfo.orderSn)">
          查看原订单
        </el-button>
      </div>
    </div>

    <!-- 主内容区：左主右辅 2 栏布局 -->
    <div class="detail-main-grid">
      <!-- 左侧主栏：待办处理(条件置顶) + 售后商品与退款明细 + 申请详情与处理记录 -->
      <div class="detail-primary-col">
        <!-- 1. 待审核操作卡（APPLY 态置顶，运营无需滚动找审核表单） -->
        <section v-if="afterSaleInfo.serviceStatus === 'APPLY'" class="detail-card action-card">
          <div class="detail-card-header">
            <h2 class="section-title">待审核处理</h2>
            <span class="section-meta">{{ afterSaleInfo.storeName || "—" }}</span>
          </div>
          <div class="detail-card-body">
            <el-form label-width="100px" class="action-form">
              <el-form-item label="审核结论" required>
                <el-radio-group v-model="params.serviceStatus">
                  <el-radio-button value="PASS">同意售后申请</el-radio-button>
                  <el-radio-button value="REFUSE">拒绝申请</el-radio-button>
                </el-radio-group>
              </el-form-item>

              <el-form-item v-if="params.serviceStatus === 'PASS'" label="实际退款金额" required>
                <el-input-number
                  v-model="params.actualRefundPrice"
                  :min="0"
                  :max="maxActualRefundPrice"
                  :precision="2"
                  style="width: 200px"
                />
                <span class="form-hint font-mono">申请金额 ¥{{ formatMoney(afterSaleInfo.applyRefundPrice) }}</span>
              </el-form-item>

              <el-form-item label="审核备注" required>
                <el-input
                  v-model="params.remark"
                  type="textarea"
                  :rows="3"
                  maxlength="200"
                  show-word-limit
                  placeholder="请输入审核处理备注信息"
                  style="max-width: 520px"
                />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
                  确认审核结果
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </section>

        <!-- 2. 平台退款操作卡（待平台退款态置顶） -->
        <section
          v-if="afterSaleInfo.afterSaleAllowOperationVO && afterSaleInfo.afterSaleAllowOperationVO.refund"
          class="detail-card action-card"
        >
          <div class="detail-card-header">
            <h2 class="section-title is-danger">待平台退款</h2>
            <span class="section-meta">核对收款账户后确认打款</span>
          </div>
          <div class="detail-card-body">
            <div class="kv-grid mb_16">
              <div class="kv-cell">
                <span class="kv-label">开户行</span>
                <span class="kv-val">{{ afterSaleInfo.bankDepositName || "—" }}</span>
              </div>
              <div class="kv-cell">
                <span class="kv-label">开户名</span>
                <span class="kv-val">{{ afterSaleInfo.bankAccountName || "—" }}</span>
              </div>
              <div class="kv-cell is-full">
                <span class="kv-label">银行卡号</span>
                <span class="kv-val font-mono">
                  {{ formatBankCard(afterSaleInfo.bankAccountNumber) }}
                  <button
                    v-if="afterSaleInfo.bankAccountNumber"
                    type="button"
                    class="copy-inline-btn"
                    @click="copyText(afterSaleInfo.bankAccountNumber, '银行卡号')"
                  >
                    复制
                  </button>
                </span>
              </div>
            </div>

            <el-form label-width="88px" class="action-form">
              <el-form-item label="退款备注" required>
                <el-input
                  v-model="refundPriceForm.remark"
                  type="textarea"
                  :rows="3"
                  maxlength="200"
                  show-word-limit
                  placeholder="请输入平台退款备注信息"
                  style="max-width: 520px"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="danger" :loading="submitLoading" @click="refundPriceSubmit">
                  确认退款到用户
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </section>

        <!-- 3. 售后商品与退款金额（单一数据源，消除重复堆砌） -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">售后商品与退款</h2>
            <span class="section-meta">{{ getServiceTypeName(afterSaleInfo.serviceType) }} · 共 {{ afterSaleInfo.num || 1 }} 件</span>
          </div>
          <div class="detail-card-body no-pad">
            <div class="goods-row">
              <el-image
                v-if="afterSaleInfo.goodsImage"
                :src="afterSaleInfo.goodsImage"
                :preview-src-list="[afterSaleInfo.goodsImage]"
                preview-teleported
                fit="cover"
                class="goods-thumb"
              />
              <div v-else class="goods-thumb goods-thumb-empty">无图</div>

              <div class="goods-info">
                <button
                  type="button"
                  class="goods-title"
                  @click="linkTo(afterSaleInfo.goodsId, afterSaleInfo.skuId)"
                >
                  {{ afterSaleInfo.goodsName || "—" }}
                </button>
                <div v-if="skuSpecsText" class="goods-specs">{{ skuSpecsText }}</div>
              </div>

              <div class="goods-qty font-mono">× {{ afterSaleInfo.num || 1 }}</div>
            </div>

            <div class="refund-ledger">
              <div class="ledger-row">
                <span class="ledger-label">申请退款金额</span>
                <span class="ledger-val font-mono">¥{{ formatMoney(afterSaleInfo.applyRefundPrice) }}</span>
              </div>
              <div v-if="afterSaleInfo.refundPoint" class="ledger-row">
                <span class="ledger-label">退还积分</span>
                <span class="ledger-val font-mono">{{ afterSaleInfo.refundPoint }} 积分</span>
              </div>
              <div class="ledger-divider" />
              <div class="ledger-row is-emphasis">
                <span class="ledger-label">实际退款金额</span>
                <span v-if="hasEffectiveActualRefund" class="ledger-final font-mono is-danger">
                  ¥{{ formatMoney(afterSaleInfo.actualRefundPrice) }}
                </span>
                <span v-else class="ledger-pending">{{ pendingRefundLabel }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. 申请信息与处理记录 -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">申请详情与处理记录</h2>
          </div>
          <div class="detail-card-body">
            <div class="kv-grid">
              <div class="kv-cell">
                <span class="kv-label">申请原因</span>
                <span class="kv-val is-strong">{{ afterSaleInfo.reason || "—" }}</span>
              </div>
              <div class="kv-cell">
                <span class="kv-label">退款方式</span>
                <span class="kv-val">{{ refundWayLabel }}</span>
              </div>
              <div class="kv-cell is-full">
                <span class="kv-label">问题描述</span>
                <span :class="['kv-val', !afterSaleInfo.problemDesc ? 'is-muted' : '']">
                  {{ afterSaleInfo.problemDesc || "买家未填写详细说明" }}
                </span>
              </div>
              <div class="kv-cell is-full">
                <span class="kv-label">凭证图片</span>
                <div v-if="afterSaleImage.length > 0" class="proof-images-list">
                  <el-image
                    v-for="(img, idx) in afterSaleImage"
                    :key="idx"
                    :src="img"
                    :preview-src-list="afterSaleImage"
                    :initial-index="idx"
                    preview-teleported
                    lazy
                    fit="cover"
                    class="proof-img"
                  />
                </div>
                <span v-else class="kv-val is-muted">无</span>
              </div>

              <template v-if="afterSaleInfo.serviceStatus !== 'APPLY'">
                <div class="kv-divider is-full" />
                <div class="kv-cell">
                  <span class="kv-label">处理商家</span>
                  <span class="kv-val">{{ afterSaleInfo.storeName || "—" }}</span>
                </div>
                <div class="kv-cell">
                  <span class="kv-label">退款时间</span>
                  <span :class="['kv-val font-mono', !displayRefundTime ? 'is-muted' : '']">
                    {{ displayRefundTime || "—" }}
                  </span>
                </div>
                <div class="kv-cell is-full">
                  <span class="kv-label">审核备注</span>
                  <span :class="['kv-val', !afterSaleInfo.auditRemark ? 'is-muted' : '']">
                    {{ afterSaleInfo.auditRemark || "无" }}
                  </span>
                </div>
              </template>
            </div>
          </div>
        </section>
      </div>

      <!-- 右侧信息栏：售后进度 + 关联订单 + 退货物流 -->
      <aside class="detail-side-col">
        <!-- 1. 售后进度（紧凑纵向时间轴） -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">售后进度</h2>
          </div>
          <div class="detail-card-body">
            <div class="vertical-stepper">
              <div
                v-for="(step, sIdx) in dynamicSteps"
                :key="sIdx"
                class="v-step-item"
                :class="getStepClass(sIdx)"
              >
                <div class="v-step-axis">
                  <span class="v-step-dot" />
                  <span v-if="sIdx < dynamicSteps.length - 1" class="v-step-line" />
                </div>
                <div class="v-step-content">
                  <div class="v-step-title">{{ step.title }}</div>
                  <div class="v-step-desc">{{ step.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. 关联订单与买家 -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">订单与买家</h2>
          </div>
          <div class="detail-card-body">
            <div class="side-kv-list">
              <div class="side-kv-row">
                <span class="side-kv-label">订单编号</span>
                <span class="side-kv-val font-mono">
                  <button
                    v-if="afterSaleInfo.orderSn"
                    type="button"
                    class="order-link-btn"
                    @click="viewOrder(afterSaleInfo.orderSn)"
                  >
                    {{ afterSaleInfo.orderSn }}
                  </button>
                  <span v-else>—</span>
                  <button
                    v-if="afterSaleInfo.orderSn"
                    type="button"
                    class="copy-inline-btn"
                    @click="copyText(afterSaleInfo.orderSn, '订单编号')"
                  >
                    复制
                  </button>
                </span>
              </div>
              <div class="side-kv-row">
                <span class="side-kv-label">买家账号</span>
                <span class="side-kv-val is-strong">{{ afterSaleInfo.memberName || "—" }}</span>
              </div>
              <div class="side-kv-row">
                <span class="side-kv-label">成交店铺</span>
                <span class="side-kv-val">{{ afterSaleInfo.storeName || "—" }}</span>
              </div>

              <template v-if="afterSaleInfo.bankAccountNumber || afterSaleInfo.bankDepositName">
                <div class="side-divider" />
                <div v-if="afterSaleInfo.bankDepositName" class="side-kv-row">
                  <span class="side-kv-label">开户行</span>
                  <span class="side-kv-val">{{ afterSaleInfo.bankDepositName }}</span>
                </div>
                <div v-if="afterSaleInfo.bankAccountName" class="side-kv-row">
                  <span class="side-kv-label">开户名</span>
                  <span class="side-kv-val">{{ afterSaleInfo.bankAccountName }}</span>
                </div>
                <div v-if="afterSaleInfo.bankAccountNumber" class="side-kv-row">
                  <span class="side-kv-label">银行卡号</span>
                  <span class="side-kv-val font-mono">
                    {{ formatBankCard(afterSaleInfo.bankAccountNumber) }}
                    <button
                      type="button"
                      class="copy-inline-btn"
                      @click="copyText(afterSaleInfo.bankAccountNumber, '银行卡号')"
                    >
                      复制
                    </button>
                  </span>
                </div>
              </template>
            </div>
          </div>
        </section>

        <!-- 3. 退货物流信息 -->
        <section
          v-if="afterSaleInfo.showDelivery && afterSaleInfo.serviceType === 'RETURN_GOODS'"
          class="detail-card"
        >
          <div class="detail-card-header">
            <h2 class="section-title">退货物流</h2>
            <el-button
              v-if="returnLogisticsNo"
              link
              type="primary"
              size="small"
              :loading="logisticsLoading"
              @click="logisticsSeller"
            >
              查看物流
            </el-button>
          </div>
          <div class="detail-card-body">
            <div class="side-kv-list">
              <div class="side-kv-row">
                <span class="side-kv-label">物流公司</span>
                <span class="side-kv-val is-strong">{{ returnLogisticsName || "—" }}</span>
              </div>
              <div class="side-kv-row">
                <span class="side-kv-label">物流单号</span>
                <span class="side-kv-val font-mono">
                  {{ returnLogisticsNo || "—" }}
                  <button
                    v-if="returnLogisticsNo"
                    type="button"
                    class="copy-inline-btn"
                    @click="copyText(returnLogisticsNo, '物流单号')"
                  >
                    复制
                  </button>
                </span>
              </div>
              <div v-if="returnDeliverTime" class="side-kv-row">
                <span class="side-kv-label">回寄时间</span>
                <span class="side-kv-val font-mono">{{ returnDeliverTime }}</span>
              </div>

              <div class="side-divider" />

              <div class="side-kv-row">
                <span class="side-kv-label">收货商家</span>
                <span class="side-kv-val">{{ afterSaleInfo.storeName || "—" }}</span>
              </div>
              <div class="side-kv-row">
                <span class="side-kv-label">联系电话</span>
                <span class="side-kv-val font-mono">{{ storeMsg.salesConsigneeMobile || "—" }}</span>
              </div>
              <div class="side-kv-row">
                <span class="side-kv-label">收货地址</span>
                <span class="side-kv-val">{{ storeReturnAddress || "—" }}</span>
              </div>
            </div>
          </div>
        </section>
      </aside>
    </div>

    <!-- 右侧抽屉：退货物流轨迹 -->
    <el-drawer
      v-model="logisticsDrawer"
      title="退货物流轨迹"
      direction="rtl"
      size="460px"
      append-to-body
    >
      <div class="logistics-drawer-body" v-loading="logisticsLoading">
        <div class="logistics-summary-card">
          <div class="logistics-carrier-row">
            <span class="logistics-carrier-name">{{ returnLogisticsName || "退货物流" }}</span>
            <el-button link type="primary" size="small" @click="logisticsSeller">刷新轨迹</el-button>
          </div>
          <div class="logistics-meta-row">
            <span class="logistics-meta-label">售后单号</span>
            <span class="logistics-meta-value font-mono">{{ sn }}</span>
          </div>
          <div v-if="returnLogisticsNo" class="logistics-meta-row">
            <span class="logistics-meta-label">物流单号</span>
            <span class="logistics-meta-value font-mono">
              {{ returnLogisticsNo }}
              <button
                type="button"
                class="copy-inline-btn"
                @click="copyText(returnLogisticsNo, '物流单号')"
              >
                复制
              </button>
            </span>
          </div>
        </div>

        <div class="logistics-trace-section">
          <div class="logistics-trace-title">物流轨迹</div>
          <el-timeline v-if="logisticsTraces.length > 0" class="logistics-timeline">
            <el-timeline-item
              v-for="(item, index) in logisticsTraces"
              :key="index"
              :timestamp="item.AcceptTime || item.acceptTime"
              :type="index === 0 ? 'primary' : 'info'"
              :hollow="index !== 0"
              placement="top"
            >
              <div class="logistics-trace-text" :class="{ 'is-latest': index === 0 }">
                {{ item.AcceptStation || item.acceptStation }}
              </div>
            </el-timeline-item>
          </el-timeline>
          <el-empty v-else description="暂无物流轨迹信息" :image-size="72" />
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import { formatMoney } from "@/utils/formatters";
import { formatSkuSpecs } from "@/utils/specs";
import { ElMessage, ElMessageBox } from "element-plus";

defineOptions({ name: "afterSaleOrderDetail" });

const route = useRoute();
const router = useRouter();

const sn = ref("");
const detailLoading = ref(false);
const logisticsDrawer = ref(false);
const logisticsLoading = ref(false);
const logisticsInfo = ref({});
const afterSaleInfo = ref({});
const afterSaleImage = ref([]);
const submitLoading = ref(false);
const storeMsg = ref({});

const params = reactive({
  serviceStatus: "PASS",
  actualRefundPrice: 0,
  remark: "",
});

const refundPriceForm = reactive({
  remark: "",
});

const AFTER_SALE_STATUS_LIST = [
  { name: "申请中", status: "APPLY" },
  { name: "通过售后", status: "PASS" },
  { name: "拒绝售后", status: "REFUSE" },
  { name: "待卖家收货", status: "BUYER_RETURN" },
  { name: "卖家确认收货", status: "SELLER_CONFIRM" },
  { name: "卖家终止售后", status: "SELLER_TERMINATION" },
  { name: "买家取消售后", status: "BUYER_CANCEL" },
  { name: "完成售后", status: "COMPLETE" },
  { name: "待平台退款", status: "WAIT_REFUND" },
];

/** 兼容后端 Jackson 驼峰命名（mLogisticsName / mlogisticsName） */
const returnLogisticsName = computed(
  () => afterSaleInfo.value?.mLogisticsName || afterSaleInfo.value?.mlogisticsName || ""
);
const returnLogisticsNo = computed(
  () => afterSaleInfo.value?.mLogisticsNo || afterSaleInfo.value?.mlogisticsNo || ""
);
const returnDeliverTime = computed(
  () => afterSaleInfo.value?.mDeliverTime || afterSaleInfo.value?.mdeliverTime || ""
);

const logisticsTraces = computed(() =>
  Array.isArray(logisticsInfo.value?.traces) ? logisticsInfo.value.traces : []
);

const skuSpecsText = computed(() => {
  const formatted = formatSkuSpecs(afterSaleInfo.value?.specs, afterSaleInfo.value?.simpleSpecs);
  return formatted && formatted !== "-" ? formatted : "";
});

const storeReturnAddress = computed(() => {
  const path = (storeMsg.value?.salesConsigneeAddressPath || "").replaceAll(",", " ").trim();
  const detail = (storeMsg.value?.salesConsigneeDetail || "").trim();
  return [path, detail].filter(Boolean).join(" ");
});

const headerMetaText = computed(() => {
  const parts = [];
  if (afterSaleInfo.value?.serviceType) parts.push(getServiceTypeName(afterSaleInfo.value.serviceType));
  if (afterSaleInfo.value?.createTime) parts.push(afterSaleInfo.value.createTime);
  if (afterSaleInfo.value?.storeName) parts.push(afterSaleInfo.value.storeName);
  return parts.join(" · ");
});

const refundWayLabel = computed(() => {
  const map = {
    ORIGINAL: "原路退回",
    OFFLINE: "线下退款",
  };
  return map[afterSaleInfo.value?.refundWay] || afterSaleInfo.value?.refundWay || "—";
});

const maxActualRefundPrice = computed(() => {
  const apply = Number(afterSaleInfo.value?.applyRefundPrice);
  return Number.isFinite(apply) && apply >= 0 ? apply : 999999;
});

const isTerminalClosed = computed(() =>
  ["REFUSE", "BUYER_CANCEL", "SELLER_TERMINATION"].includes(afterSaleInfo.value?.serviceStatus)
);

const hasEffectiveActualRefund = computed(
  () =>
    !isTerminalClosed.value &&
    afterSaleInfo.value?.serviceStatus !== "APPLY" &&
    afterSaleInfo.value?.actualRefundPrice != null
);

const pendingRefundLabel = computed(() => {
  if (isTerminalClosed.value) return "未退款（售后已终止）";
  return "待审核确认";
});

/** 退款完成时间：优先取 refundTime，历史已完成记录缺失时按统计口径回退取 updateTime */
const displayRefundTime = computed(() => {
  if (afterSaleInfo.value?.refundTime) {
    return afterSaleInfo.value.refundTime;
  }
  if (afterSaleInfo.value?.serviceStatus === "COMPLETE" && afterSaleInfo.value?.updateTime) {
    return afterSaleInfo.value.updateTime;
  }
  return "";
});

/** 售后进度步骤定义 */
const dynamicSteps = computed(() => {
  if (afterSaleInfo.value.serviceType === "RETURN_MONEY") {
    return [
      { title: "买家申请", desc: afterSaleInfo.value.createTime || "提交仅退款" },
      { title: "商家审核", desc: "审核处理" },
      { title: "退款完成", desc: displayRefundTime.value || "退款到账户" },
    ];
  }
  return [
    { title: "买家申请", desc: afterSaleInfo.value.createTime || "提交退货退款" },
    { title: "商家审核", desc: "审核处理" },
    { title: "买家寄件", desc: returnDeliverTime.value || "填写退货物流" },
    { title: "商家收货", desc: "核验并确认收货" },
    { title: "退款完成", desc: displayRefundTime.value || "款项原路退回" },
  ];
});

/** 计算当前已完成步骤数量（0~N） */
const completedStepCount = computed(() => {
  const status = afterSaleInfo.value.serviceStatus;
  const isReturnMoney = afterSaleInfo.value.serviceType === "RETURN_MONEY";

  if (isReturnMoney) {
    if (status === "APPLY") return 1;
    if (status === "PASS" || status === "WAIT_REFUND") return 2;
    if (status === "COMPLETE") return 3;
    return 1;
  }

  if (status === "APPLY") return 1;
  if (status === "PASS") return 2;
  if (status === "BUYER_RETURN") return 3;
  if (status === "SELLER_CONFIRM" || status === "WAIT_REFUND") return 4;
  if (status === "COMPLETE") return 5;
  if (status === "SELLER_TERMINATION") return 3;
  return 1;
});

function getStepClass(sIdx) {
  const count = completedStepCount.value;
  if (isTerminalClosed.value) {
    if (sIdx < count) return "is-done";
    if (sIdx === count) return "is-error";
    return "is-pending";
  }
  if (sIdx < count) return "is-done";
  if (sIdx === count) return "is-active";
  return "is-pending";
}

function getStatusTone(status) {
  const map = {
    APPLY: "primary",
    PASS: "primary",
    REFUSE: "danger",
    BUYER_RETURN: "warning",
    SELLER_CONFIRM: "primary",
    SELLER_TERMINATION: "danger",
    BUYER_CANCEL: "info",
    COMPLETE: "success",
    WAIT_REFUND: "warning",
  };
  return map[status] || "info";
}

function getServiceTypeName(type) {
  const map = {
    RETURN_GOODS: "退货退款",
    EXCHANGE_GOODS: "换货",
    RETURN_MONEY: "仅退款",
  };
  return map[type] || "售后申请";
}

function formatBankCard(card) {
  if (!card) return "—";
  return card.replace(/\s/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
}

function copyText(text, label = "内容") {
  if (!text) return;
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      ElMessage.success(`${label}已复制`);
    });
  } else {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    ElMessage.success(`${label}已复制`);
  }
}

function goBack() {
  router.back();
}

function linkTo(goodsId, skuId) {
  if (!goodsId) return;
  const routeUrl = router.resolve({
    path: "/goods/goods-info/goodsDetail",
    query: { id: goodsId, skuId },
  });
  if (routeUrl?.href) {
    window.open(routeUrl.href, "_blank");
  }
}

function viewOrder(orderSn) {
  if (!orderSn) return;
  router.push({
    name: "order-detail",
    query: { sn: orderSn },
  });
}

function getDetail() {
  if (!sn.value) return;
  detailLoading.value = true;
  API_Order.getAfterSaleOrderDetail(sn.value)
    .then((res) => {
      if (res.success && res.result) {
        afterSaleInfo.value = res.result;
        afterSaleInfo.value.showDelivery = shouldShowDelivery(res.result.serviceStatus);
        afterSaleInfo.value.serviceName = filterOrderStatus(res.result.serviceStatus);

        afterSaleImage.value = (res.result.afterSaleImage || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        params.actualRefundPrice = Number(afterSaleInfo.value.applyRefundPrice || 0);

        if (afterSaleInfo.value.showDelivery) {
          API_Order.storeAddress(sn.value).then((resu) => {
            if (resu?.success && resu.result) {
              storeMsg.value = resu.result;
            }
          });
        } else {
          storeMsg.value = {};
        }
      }
    })
    .finally(() => {
      detailLoading.value = false;
    });
}

function refundPriceSubmit() {
  if (!refundPriceForm.remark.trim()) {
    ElMessage.error("请输入退款备注信息");
    return;
  }
  ElMessageBox.confirm("请确认执行平台退款操作？", "确认退款", {
    type: "warning",
    confirmButtonText: "确定退款",
    cancelButtonText: "取消",
  })
    .then(() => {
      submitLoading.value = true;
      API_Order.refundPrice(sn.value, refundPriceForm)
        .then((res) => {
          if (res.success) {
            ElMessage.success("退款成功");
            refundPriceForm.remark = "";
            getDetail();
          }
        })
        .finally(() => {
          submitLoading.value = false;
        });
    })
    .catch(() => {});
}

/** 打开退货物流抽屉并查询物流轨迹 */
function logisticsSeller() {
  logisticsDrawer.value = true;
  logisticsLoading.value = true;
  API_Order.getAfterSaleTraces(sn.value)
    .then((res) => {
      if (res?.success && res.result != null) {
        logisticsInfo.value = res.result;
      } else {
        logisticsInfo.value = {};
      }
    })
    .catch(() => {
      logisticsInfo.value = {};
    })
    .finally(() => {
      logisticsLoading.value = false;
    });
}

function handleSubmit() {
  if (!params.remark.trim()) {
    ElMessage.error("请输入审核备注信息");
    return;
  }
  if (params.serviceStatus === "PASS" && (params.actualRefundPrice == null || params.actualRefundPrice === "")) {
    ElMessage.error("请输入实际退款金额");
    return;
  }
  submitLoading.value = true;
  API_Order.afterSaleSellerReview(sn.value, params)
    .then((res) => {
      if (res.success) {
        ElMessage.success("审核结果提交成功");
        params.remark = "";
        getDetail();
      }
    })
    .finally(() => {
      submitLoading.value = false;
    });
}

function filterOrderStatus(status) {
  const found = AFTER_SALE_STATUS_LIST.find((e) => e.status === status);
  return found ? found.name : status || "—";
}

function shouldShowDelivery(status) {
  return ["PASS", "BUYER_RETURN", "SELLER_CONFIRM", "SELLER_TERMINATION", "COMPLETE", "WAIT_REFUND"].includes(status);
}

watch(
  () => route.query.sn,
  (newSn) => {
    if (newSn && newSn !== sn.value) {
      sn.value = String(newSn);
      getDetail();
    }
  }
);

onMounted(() => {
  sn.value = String(route.query.sn || "");
  getDetail();
});
</script>

<style lang="scss" scoped>
.after-sale-detail-page {
  padding-bottom: 28px;
  color: #303133;
}

.font-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-variant-numeric: tabular-nums;
}

/* ==================== 顶部单行紧凑头栏 ==================== */
.detail-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 12px 18px;
  margin-bottom: 16px;
  background: #ffffff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  min-width: 0;
}

.back-link {
  padding: 0;
  color: #606266;
  font-size: 13px;

  &:hover {
    color: #409eff;
  }
}

.top-divider {
  width: 1px;
  height: 14px;
  background: #dcdfe6;
}

.sn-block {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.sn-value {
  font-size: 16px;
  font-weight: 700;
  color: #1f2329;
  letter-spacing: 0.2px;
}

.copy-inline-btn {
  border: 0;
  padding: 0;
  margin-left: 4px;
  background: transparent;
  color: #409eff;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #303133;

  &.is-success .status-dot {
    background: #67c23a;
  }

  &.is-primary .status-dot {
    background: #409eff;
  }

  &.is-warning .status-dot {
    background: #e6a23c;
  }

  &.is-danger {
    color: #f56c6c;
    .status-dot {
      background: #f56c6c;
    }
  }

  &.is-info {
    color: #606266;
    .status-dot {
      background: #909399;
    }
  }
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex: none;
  background: #909399;
}

.top-meta-text {
  font-size: 12px;
  color: #909399;
}

.top-bar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ==================== 2 栏非对称主布局 ==================== */
.detail-main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 16px;
  align-items: start;
}

.detail-primary-col,
.detail-side-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.detail-card {
  background: #ffffff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  overflow: hidden;

  &.action-card {
    border-color: #d9ecff;
  }
}

.detail-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid #f0f2f5;
}

.section-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  line-height: 20px;

  &.is-danger {
    color: #f56c6c;
  }
}

.section-meta {
  font-size: 12px;
  color: #909399;
}

.detail-card-body {
  padding: 16px 18px;

  &.no-pad {
    padding: 0;
  }
}

.form-hint {
  margin-left: 12px;
  font-size: 12px;
  color: #909399;
}

.mb_16 {
  margin-bottom: 16px;
}

/* ==================== 售后商品与退款账单 ==================== */
.goods-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-bottom: 1px solid #f0f2f5;
}

.goods-thumb {
  width: 56px;
  height: 56px;
  border-radius: 6px;
  border: 1px solid #f0f2f5;
  background: #f5f7fa;
  flex: none;
}

.goods-thumb-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c0c4cc;
  font-size: 12px;
}

.goods-info {
  flex: 1;
  min-width: 0;
}

.goods-title {
  border: 0;
  padding: 0;
  background: transparent;
  color: #1f2329;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  text-align: left;
  cursor: pointer;

  &:hover {
    color: #409eff;
  }
}

.goods-specs {
  margin-top: 4px;
  font-size: 12px;
  color: #909399;
  line-height: 17px;
}

.goods-qty {
  font-size: 13px;
  color: #606266;
  flex: none;
}

.refund-ledger {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ledger-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 13px;
  line-height: 20px;

  &.is-emphasis .ledger-label {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
  }
}

.ledger-label {
  color: #606266;
}

.ledger-val {
  color: #303133;
  font-weight: 500;
}

.ledger-divider {
  height: 1px;
  background: #f0f2f5;
  margin: 2px 0;
}

.ledger-final {
  font-size: 20px;
  font-weight: 700;
  color: #1f2329;

  &.is-danger {
    color: #f56c6c;
  }
}

.ledger-pending {
  font-size: 13px;
  color: #909399;
}

/* ==================== 申请信息两列 KV ==================== */
.kv-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 24px;
}

.kv-cell {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 13px;
  line-height: 20px;

  &.is-full {
    grid-column: 1 / -1;
  }
}

.kv-label {
  width: 70px;
  flex: none;
  color: #909399;
}

.kv-val {
  flex: 1;
  min-width: 0;
  color: #303133;
  word-break: break-word;

  &.is-strong {
    font-weight: 600;
    color: #1f2329;
  }

  &.is-muted {
    color: #c0c4cc;
  }
}

.kv-divider {
  grid-column: 1 / -1;
  height: 1px;
  background: #f2f3f5;
  margin: 4px 0;
}

.proof-images-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.proof-img {
  width: 72px;
  height: 72px;
  border-radius: 6px;
  border: 1px solid #ebeef5;
  cursor: zoom-in;
}

/* ==================== 右侧纵向进度条 ==================== */
.vertical-stepper {
  display: flex;
  flex-direction: column;
}

.v-step-item {
  display: flex;
  align-items: stretch;
  gap: 12px;

  &.is-done {
    .v-step-dot {
      background: #67c23a;
      box-shadow: 0 0 0 3px rgba(103, 194, 58, 0.16);
    }

    .v-step-line {
      background: #c2e7b0;
    }

    .v-step-title {
      color: #1f2329;
      font-weight: 500;
    }
  }

  &.is-active {
    .v-step-dot {
      background: #409eff;
      box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.18);
    }

    .v-step-title {
      color: #409eff;
      font-weight: 600;
    }
  }

  &.is-error {
    .v-step-dot {
      background: #f56c6c;
      box-shadow: 0 0 0 3px rgba(245, 108, 108, 0.18);
    }

    .v-step-title {
      color: #f56c6c;
      font-weight: 600;
    }
  }

  &.is-pending {
    .v-step-dot {
      background: #dcdfe6;
    }

    .v-step-title {
      color: #909399;
    }
  }
}

.v-step-axis {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 14px;
  flex: none;
  padding-top: 5px;
}

.v-step-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
}

.v-step-line {
  width: 1.5px;
  flex: 1;
  min-height: 22px;
  margin-top: 5px;
  background: #ebeef5;
}

.v-step-content {
  flex: 1;
  padding-bottom: 14px;
}

.v-step-item:last-child .v-step-content {
  padding-bottom: 0;
}

.v-step-title {
  font-size: 13px;
  line-height: 19px;
}

.v-step-desc {
  margin-top: 2px;
  font-size: 12px;
  color: #909399;
  line-height: 17px;
}

/* ==================== 右侧信息 KV 列表 ==================== */
.side-kv-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.side-kv-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 13px;
  line-height: 20px;
}

.side-kv-label {
  width: 64px;
  flex: none;
  color: #909399;
}

.side-kv-val {
  flex: 1;
  min-width: 0;
  color: #303133;
  word-break: break-word;

  &.is-strong {
    font-weight: 600;
    color: #1f2329;
  }
}

.side-divider {
  height: 1px;
  background: #f2f3f5;
  margin: 2px 0;
}

.order-link-btn {
  border: 0;
  padding: 0;
  background: transparent;
  color: #409eff;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

/* ==================== 物流抽屉 ==================== */
.logistics-drawer-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.logistics-summary-card {
  background: #f8fafc;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.logistics-carrier-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid #ebeef5;
}

.logistics-carrier-name {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
}

.logistics-meta-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  line-height: 1.5;
}

.logistics-meta-label {
  width: 64px;
  flex: none;
  color: #909399;
}

.logistics-meta-value {
  flex: 1;
  color: #303133;
  word-break: break-all;
}

.logistics-trace-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 14px;
}

.logistics-timeline {
  padding-left: 4px;
}

.logistics-trace-text {
  font-size: 13px;
  line-height: 1.6;
  color: #606266;

  &.is-latest {
    color: #1f2329;
    font-weight: 600;
  }
}

@media (max-width: 1080px) {
  .detail-main-grid {
    grid-template-columns: 1fr;
  }
}
</style>
