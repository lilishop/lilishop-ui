<template>
  <div class="search after-sale-detail">
    <!-- 顶部摘要条 -->
    <el-card class="as-summary" shadow="never">
      <div class="as-summary-main">
        <span class="as-status" :class="statusClass">{{
          afterSaleInfo.serviceName
        }}</span>
        <div class="as-sn">
          <span class="as-sn-label">{{
            isRefundOnly ? "退款编号" : "退货退款编号"
          }}</span>
          <span class="as-sn-value numeric-value">{{ afterSaleInfo.sn }}</span>
          <button type="button" class="as-copy" @click="copySn">复制</button>
        </div>
        <div class="as-type">{{ sectionTitle }}</div>
      </div>
      <div class="as-amounts">
        <div class="as-amount">
          <span class="as-amount-label">申请退款金额</span>
          <span
            class="as-amount-value numeric-value"
            :class="afterSaleInfo.actualRefundPrice ? 'is-muted' : 'is-primary'"
          >¥{{ fmtPrice(afterSaleInfo.applyRefundPrice) }}</span>
        </div>
        <div class="as-amount" v-if="afterSaleInfo.actualRefundPrice">
          <span class="as-amount-label">实际退款金额</span>
          <span class="as-amount-value is-primary numeric-value"
            >¥{{ fmtPrice(afterSaleInfo.actualRefundPrice) }}</span
          >
        </div>
      </div>
    </el-card>

    <div class="as-body">
      <!-- 左侧主区 -->
      <div class="as-main">
        <!-- 待审核：处理意见置顶首屏 -->
        <el-card
          shadow="never"
          class="as-handle-card as-action-card"
          v-if="afterSaleInfo.serviceStatus == 'APPLY'"
        >
          <div class="as-sec-title">待审核处理</div>
          <div class="as-action-tip">
            买家已发起{{ sectionTitle }}，请核对申请原因与退款金额后及时审核。
          </div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">商家</span>
              <span class="as-row-value">{{ afterSaleInfo.storeName }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">是否同意</span>
              <span class="as-row-value">
                <el-radio-group v-model="params.serviceStatus">
                  <el-radio-button value="PASS">同意</el-radio-button>
                  <el-radio-button value="REFUSE">拒绝</el-radio-button>
                </el-radio-group>
              </span>
            </div>
            <div class="as-row">
              <span class="as-row-label">申请退款金额</span>
              <span class="as-row-value as-money"
                >¥{{ fmtPrice(afterSaleInfo.applyRefundPrice) }}</span
              >
            </div>
            <div class="as-row" v-if="params.serviceStatus === 'PASS'">
              <span class="as-row-label">实际退款金额</span>
              <span class="as-row-value">
                <el-input-number
                  :min="0"
                  :max="maxActualRefundPrice"
                  :precision="2"
                  v-model="params.actualRefundPrice"
                  aria-label="实际退款金额"
                  style="width: 260px"
                />
              </span>
            </div>
            <div class="as-row">
              <span class="as-row-label">备注信息</span>
              <span class="as-row-value">
                <el-input
                  v-model="params.remark"
                  type="textarea"
                  aria-label="审核备注信息"
                  placeholder="请输入审核备注…"
                  maxlength="200"
                  show-word-limit
                  :rows="3"
                  clearable
                  style="width: 360px"
                />
              </span>
            </div>
            <div class="as-row">
              <span class="as-row-label"></span>
              <span class="as-row-value">
                <el-button
                  type="primary"
                  :loading="submitLoading"
                  @click="handleSubmit"
                >
                  确定
                </el-button>
              </span>
            </div>
          </div>
        </el-card>

        <!-- 待收货：商家签收/拒收置顶首屏 -->
        <el-card
          shadow="never"
          class="as-action-card"
          v-if="canConfirmReceipt"
        >
          <div class="as-sec-title">待卖家收货</div>
          <div class="as-action-tip">
            买家已寄回退货商品（{{ buyerLogisticsName }}
            <span class="numeric-value">{{ buyerLogisticsNo }}</span>）
          </div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">收货备注</span>
              <span class="as-row-value">
                <el-input
                  v-model="receiptRemark"
                  type="textarea"
                  aria-label="收货或拒收备注"
                  placeholder="请输入收货或拒收说明（拒收时必填）…"
                  maxlength="200"
                  show-word-limit
                  :rows="2"
                  clearable
                  style="width: 440px; max-width: 100%"
                />
              </span>
            </div>
            <div class="as-row">
              <span class="as-row-label"></span>
              <span class="as-row-value as-action-btns">
                <el-button
                  type="primary"
                  :loading="confirmLoading"
                  @click="sellerConfirmSubmit('PASS')"
                >
                  确认收货
                </el-button>
                <el-button
                  type="danger"
                  plain
                  :loading="confirmLoading"
                  @click="sellerConfirmSubmit('REFUSE')"
                >
                  拒收
                </el-button>
                <el-button @click="logisticsSeller()">
                  查看物流
                </el-button>
              </span>
            </div>
          </div>
        </el-card>

        <el-card shadow="never">
          <div class="as-sec-title">申请信息</div>
          <div class="as-goods">
            <img
              :alt="afterSaleInfo.goodsName ? `${afterSaleInfo.goodsName} 商品图` : '商品图片'"
              class="as-goods-img"
              width="56"
              height="56"
              :src="afterSaleInfo.goodsImage"
            />
            <div class="as-goods-info">
              <button
                type="button"
                class="as-goods-name"
                @click="linkTo(afterSaleInfo.goodsId, afterSaleInfo.skuId)"
                >{{ afterSaleInfo.goodsName }}</button
              >
              <div class="as-goods-num numeric-value">
                {{ isRefundOnly ? "退款数量" : "退货数量" }}：{{
                  afterSaleInfo.num
                }}
              </div>
            </div>
          </div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">售后类型</span>
              <span class="as-row-value">{{
                isRefundOnly ? "仅退款" : "退货退款"
              }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">买家</span>
              <span class="as-row-value">{{ afterSaleInfo.memberName }}</span>
            </div>
            <div class="as-row" v-if="specsText">
              <span class="as-row-label">商品规格</span>
              <span class="as-row-value">{{ specsText }}</span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.flowPrice">
              <span class="as-row-label">成交金额</span>
              <span class="as-row-value"
                >¥{{ fmtPrice(afterSaleInfo.flowPrice) }}</span
              >
            </div>
            <div class="as-row">
              <span class="as-row-label">申请时间</span>
              <span class="as-row-value">{{ afterSaleInfo.createTime }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">{{
                isRefundOnly ? "退款原因" : "退货退款原因"
              }}</span>
              <span class="as-row-value">{{ afterSaleInfo.reason }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">问题描述</span>
              <span class="as-row-value">{{
                afterSaleInfo.problemDesc || "暂无"
              }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">凭证</span>
              <span class="as-row-value" v-if="afterSaleImage == ''"
                >暂无凭证</span
              >
              <span class="as-row-value as-voucher" v-else>
                <img
                  v-for="(item, index) in afterSaleImage"
                  :key="index"
                  :alt="`售后凭证 ${index + 1}`"
                  width="80"
                  height="80"
                  loading="lazy"
                  class="as-voucher-img"
                  :src="item"
                />
              </span>
            </div>
          </div>
        </el-card>

        <!-- 退款信息 -->
        <el-card shadow="never">
          <div class="as-sec-title">退款信息</div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">退款方式</span>
              <span class="as-row-value">{{ refundWayText }}</span>
            </div>
            <div class="as-row" v-if="accountTypeText">
              <span class="as-row-label">退回账户</span>
              <span class="as-row-value">{{ accountTypeText }}</span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.refundPoint">
              <span class="as-row-label">退还积分</span>
              <span class="as-row-value">{{ afterSaleInfo.refundPoint }}</span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.refundTime">
              <span class="as-row-label">退款时间</span>
              <span class="as-row-value">{{ afterSaleInfo.refundTime }}</span>
            </div>
          </div>
        </el-card>

        <!-- 已处理：商家处理结果 -->
        <el-card shadow="never" v-if="afterSaleInfo.serviceStatus != 'APPLY'">
          <div class="as-sec-title">商家处理</div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">商家</span>
              <span class="as-row-value">{{ afterSaleInfo.storeName }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">备注信息</span>
              <span class="as-row-value">{{
                afterSaleInfo.auditRemark || "暂无备注信息"
              }}</span>
            </div>
          </div>
        </el-card>
      </div>

      <!-- 右侧辅栏 -->
      <div class="as-side">
        <el-card shadow="never">
          <div class="as-sec-title">售后进度</div>
          <ul class="as-timeline">
            <li
              v-for="(step, index) in timelineSteps"
              :key="index"
              :class="step.state"
            >
              <span class="as-tl-dot"></span>
              <div class="as-tl-content">
                <div class="as-tl-name">{{ step.name }}</div>
                <div class="as-tl-time" v-if="step.time">{{ step.time }}</div>
              </div>
            </li>
          </ul>
        </el-card>

        <el-card shadow="never">
          <div class="as-sec-title">订单相关信息</div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">订单编号</span>
              <span class="as-row-value numeric-value">
                <router-link
                  v-if="afterSaleInfo.orderSn"
                  class="as-link"
                  :to="{ path: '/order-detail', query: { sn: afterSaleInfo.orderSn } }"
                >{{ afterSaleInfo.orderSn }}</router-link>
                <span v-else>—</span>
              </span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.tradeSn">
              <span class="as-row-label">交易编号</span>
              <span class="as-row-value">{{ afterSaleInfo.tradeSn }}</span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.bankDepositName">
              <span class="as-row-label">银行开户行</span>
              <span class="as-row-value">{{
                afterSaleInfo.bankDepositName
              }}</span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.bankAccountName">
              <span class="as-row-label">银行开户名</span>
              <span class="as-row-value">{{
                afterSaleInfo.bankAccountName
              }}</span>
            </div>
            <div class="as-row" v-if="afterSaleInfo.bankAccountNumber">
              <span class="as-row-label">银行卡号</span>
              <span class="as-row-value">{{
                afterSaleInfo.bankAccountNumber
              }}</span>
            </div>
          </div>
        </el-card>

        <el-card
          shadow="never"
          v-if="
            afterSaleInfo.afterSaleAllowOperationVO &&
            afterSaleInfo.afterSaleAllowOperationVO.refund
          "
        >
          <div class="as-sec-title">平台退款</div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">银行开户行</span>
              <span class="as-row-value">{{
                afterSaleInfo.bankDepositName
              }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">银行开户名</span>
              <span class="as-row-value">{{
                afterSaleInfo.bankAccountName
              }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">银行卡号</span>
              <span class="as-row-value">{{
                afterSaleInfo.bankAccountNumber
              }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">备注信息</span>
              <span class="as-row-value">
                <el-input
                  v-model="refundPriceForm.remark"
                  type="textarea"
                  maxlength="200"
                  :rows="3"
                  clearable
                  style="width: 260px"
                />
              </span>
            </div>
            <div class="as-row">
              <span class="as-row-label"></span>
              <span class="as-row-value">
                <el-button
                  type="primary"
                  :loading="submitLoading"
                  @click="refundPriceSubmit"
                >
                  退款
                </el-button>
              </span>
            </div>
          </div>
        </el-card>

        <el-card
          shadow="never"
          v-if="
            afterSaleInfo.showDelivery &&
            afterSaleInfo.serviceType === 'RETURN_GOODS'
          "
        >
          <div class="as-sec-title">物流信息</div>
          <div class="as-rows">
            <div class="as-row">
              <span class="as-row-label">收货商家</span>
              <span class="as-row-value">{{ afterSaleInfo.storeName }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">商家手机</span>
              <span class="as-row-value">{{
                storeMsg.salesConsigneeMobile
              }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">收货地址</span>
              <span class="as-row-value">
                {{ storeMsg.salesConsigneeAddressPath }}
                {{ storeMsg.salesConsigneeDetail }}
              </span>
            </div>
            <div class="as-row">
              <span class="as-row-label">物流公司</span>
              <span class="as-row-value">{{ buyerLogisticsName }}</span>
            </div>
            <div class="as-row">
              <span class="as-row-label">物流单号</span>
              <span class="as-row-value">{{ buyerLogisticsNo }}</span>
            </div>
            <div class="as-side-actions">
              <el-button @click="logisticsSeller()">
                查询物流
              </el-button>
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 查询物流右抽屉 -->
    <el-drawer
      v-model="logisticsModal"
      title="退货物流详情"
      direction="rtl"
      size="460px"
      append-to-body
      class="logistics-drawer"
    >
      <div class="logistics-drawer-body" v-loading="logisticsLoading">
        <div class="logistics-summary-card">
          <div class="logistics-carrier-row">
            <span class="logistics-carrier-name">{{ buyerLogisticsName }}</span>
            <el-button link type="primary" size="small" @click="logisticsSeller()">刷新轨迹</el-button>
          </div>
          <div class="logistics-meta-row">
            <span class="logistics-meta-label">物流单号</span>
            <span class="logistics-meta-value numeric-value">
              {{ buyerLogisticsNo }}
              <button
                v-if="buyerLogisticsNo && buyerLogisticsNo !== '-'"
                type="button"
                class="logistics-copy-btn"
                @click="copyLogisticsNo"
              >复制</button>
            </span>
          </div>
          <div class="logistics-meta-row">
            <span class="logistics-meta-label">售后单号</span>
            <span class="logistics-meta-value numeric-value">{{ sn }}</span>
          </div>
          <div class="logistics-meta-row" v-if="afterSaleInfo.mDeliverTime">
            <span class="logistics-meta-label">发货时间</span>
            <span class="logistics-meta-value numeric-value">{{ afterSaleInfo.mDeliverTime }}</span>
          </div>
          <div class="logistics-meta-row" v-if="storeMsg.salesConsigneeAddressPath">
            <span class="logistics-meta-label">收货地址</span>
            <span class="logistics-meta-value">
              {{ storeMsg.salesConsigneeAddressPath }} {{ storeMsg.salesConsigneeDetail }}
            </span>
          </div>
        </div>

        <div class="logistics-trace-section">
          <div class="logistics-trace-title">物流轨迹</div>
          <el-timeline v-if="logisticsTraces.length > 0" class="logistics-timeline">
            <el-timeline-item
              v-for="(item, index) in logisticsTraces"
              :key="index"
              :type="index === 0 ? 'primary' : 'info'"
              :hollow="index !== 0"
              :timestamp="item.AcceptTime || item.acceptTime"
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
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "returnGoodsOrderDetail" });

const route = useRoute();
const router = useRouter();

const sn = ref(""); // 订单号
const logisticsModal = ref(false); // 查询物流抽屉开关
const logisticsLoading = ref(false); // 物流轨迹加载态

const logisticsInfo = ref({}); // 物流信息
const logisticsTraces = computed(() =>
  Array.isArray(logisticsInfo.value?.traces) ? logisticsInfo.value.traces : []
);
const afterSaleInfo = ref({}); // 售后信息
const afterSaleImage = ref([]); //会员申诉图片
const submitLoading = ref(false); // 添加或编辑提交状态
const confirmLoading = ref(false); // 确认收货提交状态
const receiptRemark = ref(""); // 商家收货/拒收备注
const storeMsg = ref({}); // 商家地址信息
//商家处理意见
const params = reactive({
  serviceStatus: "PASS",
  remark: "",
});
//平台退款
const refundPriceForm = reactive({
  remark: "",
});
const afterSaleRefundStatusList = ref([
  {
    name: "退款申请",
    status: "APPLY",
  },
  {
    name: "通过售后",
    status: "PASS",
  },
  {
    name: "拒绝售后",
    status: "REFUSE",
  },
  {
    name: "卖家终止售后",
    status: "SELLER_TERMINATION",
  },
  {
    name: "买家取消售后",
    status: "BUYER_CANCEL",
  },
  {
    name: "完成售后",
    status: "COMPLETE",
  },
  {
    name: "待平台退款",
    status: "WAIT_REFUND",
  },
]);
const afterSaleStatusList = ref([
  // 售后状态列表
  {
    name: "申请中",
    status: "APPLY",
  },
  {
    name: "通过售后",
    status: "PASS",
  },
  {
    name: "拒绝售后",
    status: "REFUSE",
  },
  {
    name: "买家退货，待卖家收货",
    status: "BUYER_RETURN",
  },
  {
    name: "卖家确认收货",
    status: "SELLER_CONFIRM",
  },
  {
    name: "卖家终止售后",
    status: "SELLER_TERMINATION",
  },
  {
    name: "买家取消售后",
    status: "BUYER_CANCEL",
  },
  {
    name: "完成售后",
    status: "COMPLETE",
  },
  {
    name: "待平台退款",
    status: "WAIT_REFUND",
  },
]);

const isRefundOnly = computed(() => {
  return afterSaleInfo.value.serviceType === "RETURN_MONEY";
});
const maxActualRefundPrice = computed(() => {
  const raw = Number(afterSaleInfo.value.applyRefundPrice);
  return Number.isFinite(raw) && raw >= 0 ? raw : undefined;
});
const sectionTitle = computed(() => {
  return isRefundOnly.value ? "退款申请" : "退货申请";
});
const buyerLogisticsName = computed(() => {
  const info = afterSaleInfo.value;
  return (
    info.mLogisticsName ||
    info.mlogisticsName ||
    logisticsInfo.value.shipper ||
    "-"
  );
});
const buyerLogisticsNo = computed(() => {
  const info = afterSaleInfo.value;
  return (
    info.mLogisticsNo ||
    info.mlogisticsNo ||
    logisticsInfo.value.logisticCode ||
    "-"
  );
});
const canConfirmReceipt = computed(() => {
  const vo = afterSaleInfo.value.afterSaleAllowOperationVO;
  if (vo && vo.rog) return true;
  return afterSaleInfo.value.serviceStatus === "BUYER_RETURN";
});

// 摘要条状态颜色
const statusClass = computed(() => {
  const s = afterSaleInfo.value.serviceStatus;
  if (s === "COMPLETE") return "is-success";
  if (["REFUSE", "SELLER_TERMINATION", "BUYER_CANCEL"].includes(s))
    return "is-danger";
  if (s === "APPLY") return "is-warning";
  return "is-primary";
});

// 售后进度时间线（仅有 createTime / mDeliverTime / refundTime 三个时间戳可用，
// 其余节点只展示状态，不展示时间）
const timelineSteps = computed(() => {
  const info = afterSaleInfo.value;
  if (!info.serviceStatus) return [];
  const abnormalNames = {
    REFUSE: "商家拒绝",
    BUYER_CANCEL: "买家取消售后",
    SELLER_TERMINATION: "商家终止售后",
  };
  const s = info.serviceStatus;
  if (abnormalNames[s]) {
    return [
      { name: "提交申请", state: "done", time: info.createTime },
      { name: abnormalNames[s], state: "abnormal" },
    ];
  }
  const steps = isRefundOnly.value
    ? [
        { name: "提交申请", time: info.createTime },
        { name: "商家审核" },
        { name: "退款完成", time: info.refundTime },
      ]
    : [
        { name: "提交申请", time: info.createTime },
        { name: "商家审核" },
        { name: "买家退货", time: info.mDeliverTime },
        { name: "商家收货" },
        { name: "退款完成", time: info.refundTime },
      ];
  const activeIdx = isRefundOnly.value
    ? { APPLY: 0, PASS: 1, WAIT_REFUND: 1, COMPLETE: 2 }[s]
    : {
        APPLY: 0,
        PASS: 1,
        BUYER_RETURN: 2,
        SELLER_CONFIRM: 3,
        WAIT_REFUND: 3,
        COMPLETE: 4,
      }[s];
  if (activeIdx === undefined) return [];
  const lastIdx = steps.length - 1;
  return steps.map((step, i) => ({
    ...step,
    state:
      i < activeIdx || activeIdx === lastIdx && s === "COMPLETE"
        ? "done"
        : i === activeIdx
        ? "active"
        : "todo",
  }));
});

function fmtPrice(v) {
  return v === null || v === undefined || v === "" ? "0.00" : Number(v).toFixed(2);
}

// 商品规格（后端存的是 JSON 字符串，兼容解析失败时原样展示）
const specsText = computed(() => {
  const s = afterSaleInfo.value.specs;
  if (!s) return "";
  try {
    const arr = JSON.parse(s);
    if (Array.isArray(arr)) {
      const text = arr
        .filter((it) => (it.name || it.key) && it.value)
        .map((it) => `${it.name || it.key}: ${it.value}`)
        .join("，");
      return text || "";
    }
    return "";
  } catch (e) {
    // 非 JSON 时原样展示
    return s;
  }
});

const refundWayText = computed(() => {
  const map = { ORIGINAL: "原路退回", OFFLINE: "线下退款" };
  return map[afterSaleInfo.value.refundWay] || afterSaleInfo.value.refundWay || "-";
});

const accountTypeText = computed(() => {
  const map = {
    ALIPAY: "支付宝",
    WECHATPAY: "微信支付",
    MEMBERWALLET: "余额",
    BANKTRANSFER: "银行卡",
  };
  return map[afterSaleInfo.value.accountType] || "";
});

function goOrderDetail() {
  router.push({ path: "/order-detail", query: { sn: afterSaleInfo.value.orderSn } });
}

async function copySn() {
  try {
    await navigator.clipboard.writeText(afterSaleInfo.value.sn || "");
    Message.success("已复制");
  } catch (e) {
    Message.error("复制失败");
  }
}

// 获取售后详情
function getDetail() {
  API_Order.getAfterSaleOrderDetail(sn.value).then((res) => {
    if (res.success) {
      afterSaleInfo.value = res.result;
      afterSaleInfo.value.showDelivery = showDelivery(
        afterSaleInfo.value.serviceStatus
      );
      afterSaleInfo.value.serviceName = filterOrderStatus(
        afterSaleInfo.value.serviceStatus
      );
      afterSaleImage.value = (res.result.afterSaleImage || "").split(",");
      //退货地址去掉逗号
      if (afterSaleInfo.value.mconsigneeAddressPath)
        afterSaleInfo.value.mconsigneeAddressPath = afterSaleInfo.value.mconsigneeAddressPath.replaceAll(
          ",",
          " "
        );

      params.actualRefundPrice = afterSaleInfo.value.applyRefundPrice;
      // 如果显示物流信息，展示商家地址
      if (afterSaleInfo.value.showDelivery) {
        API_Order.storeAddress(sn.value).then((resu) => {
          if (resu.success) {
            const obj = resu.result;
            obj.salesConsigneeAddressPath = obj.salesConsigneeAddressPath.replaceAll(
              ",",
              ""
            );
            storeMsg.value = obj;
          }
        });
      }
    }
  });
}
//平台退款
function refundPriceSubmit() {
  if (refundPriceForm.remark == "") {
    Message.error("请输入退款备注");
    return;
  }
  Modal.confirm({
    title: "确认退款",
    content: "请确认退款？",
    loading: true,
    onOk: () => {
      API_Order.refundPrice(sn.value, refundPriceForm)
        .then((res) => {
          Modal.remove();
          if (res.success) {
            Message.success("退款成功");
            getDetail();
          }
        })
        .catch(() => {
          Modal.remove();
        });
    },
  });
}
/** 打开右侧物流抽屉并拉取最新轨迹 */
function logisticsSeller() {
  logisticsModal.value = true;
  logisticsLoading.value = true;
  logisticsInfo.value = {};
  API_Order.getAfterSaleTraces(sn.value)
    .then((res) => {
      if (res.success && res.result != null) {
        logisticsInfo.value = res.result;
      }
    })
    .finally(() => {
      logisticsLoading.value = false;
    });
}

/** 复制退货物流单号 */
function copyLogisticsNo() {
  const no = buyerLogisticsNo.value;
  if (!no || no === "-") return;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(no).then(() => {
      Message.success("物流单号已复制");
    });
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = no;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
  Message.success("物流单号已复制");
}
/** 商家确认收货或拒收；拒收时校验必填原因并防止重复提交 */
function sellerConfirmSubmit(type) {
  if (confirmLoading.value) return;
  const isPass = type === "PASS";
  const remark = String(receiptRemark.value || "").trim();
  if (!isPass && !remark) {
    Message.error("拒收时请填写拒收说明");
    return;
  }
  Modal.confirm({
    title: isPass ? "确认收货" : "确认拒收",
    content: isPass ? "请确认已经收到退货货物？" : "确认拒收此退货货物？",
    loading: true,
    onOk: () => {
      confirmLoading.value = true;
      API_Order.afterSaleSellerConfirm(sn.value, {
        serviceStatus: type,
        remark,
      })
        .then((res) => {
          Modal.remove();
          confirmLoading.value = false;
          if (res.success) {
            receiptRemark.value = "";
            Message.success(isPass ? "收货成功" : "拒收成功");
            getDetail();
          }
        })
        .catch(() => {
          Modal.remove();
          confirmLoading.value = false;
        });
    },
  });
}
//关闭物流弹出框
function logisticsClose() {
  logisticsModal.value = false;
}
/** 提交商家售后审核意见，带防连点锁与退款金额边界校验 */
function handleSubmit() {
  if (submitLoading.value) return;
  const trimmedRemark = String(params.remark || "").trim();
  if (!trimmedRemark) {
    Message.error("请输入备注信息");
    return;
  }
  if (params.serviceStatus === "PASS") {
    const amount = params.actualRefundPrice;
    if (amount === null || amount === undefined || amount === "" || Number.isNaN(Number(amount))) {
      Message.error("请输入退款金额");
      return;
    }
    if (maxActualRefundPrice.value !== undefined && Number(amount) > maxActualRefundPrice.value) {
      Message.error(`实际退款金额不能超过申请退款金额 ¥${fmtPrice(maxActualRefundPrice.value)}`);
      return;
    }
  }
  submitLoading.value = true;
  API_Order.afterSaleSellerReview(sn.value, {
    ...params,
    remark: trimmedRemark,
  })
    .then((res) => {
      if (res.success) {
        Message.success("审核成功");
        params.remark = "";
        getDetail();
      }
    })
    .finally(() => {
      submitLoading.value = false;
    });
}
function filterOrderStatus(status) {
  const list =
    afterSaleInfo.value.serviceType === "RETURN_MONEY"
      ? afterSaleRefundStatusList.value
      : afterSaleStatusList.value;
  const ob = list.filter((e) => e.status === status);
  return ob.length > 0 ? ob[0].name : status;
}
// 根据订单状态判断是否显示物流信息
function showDelivery(status) {
  let flag = false;
  afterSaleStatusList.value.forEach((e, index) => {
    // 订单为买家退货，待卖家收货之后的状态，并且不是买家取消售后，展示物流信息
    if (e.status === status && index >= 3 && index !== 6) {
      flag = true;
    }
  });
  return flag;
}

onMounted(() => {
  sn.value = route.query.sn;
  getDetail();
});
</script>
<style lang="scss">
.after-sale-detail {
  .el-card {
    border: none;
    border-radius: 8px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  }

  // 顶部摘要条
  .as-summary {
    margin-bottom: 12px;
  }

  .as-summary .el-card__body {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .as-summary-main {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .as-status {
    font-size: 18px;
    font-weight: 700;

    &.is-success {
      color: #529b2e;
    }

    &.is-danger {
      color: #f56c6c;
    }

    &.is-warning {
      color: #d48806;
    }

    &.is-primary {
      color: var(--el-color-primary);
    }
  }

  .as-sn {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 13px;

    .as-sn-label {
      color: #909399;
    }

    .as-sn-value {
      color: #303133;
      font-weight: 500;
    }

    .as-copy {
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--el-color-primary);
      font: inherit;
      font-size: 12px;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }

      &:focus-visible {
        outline: 2px solid #315efb;
        outline-offset: 2px;
        border-radius: 3px;
      }
    }
  }

  .as-type {
    font-size: 12px;
    color: #909399;
  }

  .as-amounts {
    display: flex;
    align-items: flex-end;
    gap: 28px;
  }

  .as-amount {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;

    .as-amount-label {
      font-size: 12px;
      line-height: 16px;
      color: #909399;
    }

    .as-amount-value {
      font-size: 20px;
      line-height: 26px;
      font-weight: 700;
      color: #303133;

      &.is-primary {
        color: #f56c6c;
      }

      &.is-muted {
        color: #303133;
        font-weight: 600;
      }
    }
  }

  .as-side-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    padding-top: 14px;
    border-top: 1px solid #f0f2f5;

    .el-button + .el-button {
      margin-left: 0;
    }
  }

  .as-action-card {
    border-color: #d9ecff;
    background-color: #fafcff;
  }

  .as-action-tip {
    margin: -4px 0 14px;
    padding: 10px 14px;
    border-radius: 6px;
    background-color: #ecf5ff;
    color: #409eff;
    font-size: 13px;
    line-height: 1.5;
  }

  .as-action-btns {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;

    .el-button + .el-button {
      margin-left: 0;
    }
  }

  // 左右分栏
  .as-body {
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  .as-main {
    flex: 1;
    min-width: 0;

    .el-card + .el-card {
      margin-top: 12px;
    }
  }

  .as-side {
    flex: 0 0 320px;

    .el-card + .el-card {
      margin-top: 12px;
    }
  }

  // 分组标题
  .as-sec-title {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    display: flex;
    align-items: center;
    margin-bottom: 12px;

    &::before {
      content: "";
      display: inline-block;
      width: 3px;
      height: 13px;
      border-radius: 2px;
      background: var(--el-color-primary);
      margin-right: 6px;
    }
  }

  // 商品
  .as-goods {
    display: flex;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
    margin-bottom: 4px;

    .as-goods-img {
      width: 56px;
      height: 56px;
      border-radius: 6px;
      border: 1px solid #f0f0f0;
      margin-right: 12px;
      object-fit: cover;
    }

    .as-goods-name {
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--el-color-primary);
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      line-height: 1.5;
      text-align: left;

      &:hover {
        text-decoration: underline;
      }

      &:focus-visible {
        outline: 2px solid #315efb;
        outline-offset: 2px;
        border-radius: 3px;
      }
    }

    .as-goods-num {
      font-size: 12px;
      color: #909399;
      margin-top: 4px;
    }
  }

  // 通用行
  .as-row {
    display: flex;
    padding: 8px 0;
    font-size: 13px;
    line-height: 1.6;

    .as-row-label {
      flex: 0 0 84px;
      text-align: right;
      color: #909399;
      margin-right: 12px;
    }

    .as-row-value {
      flex: 1;
      color: #303133;
      word-break: break-all;
    }

    .as-money {
      color: #f56c6c;
      font-weight: 600;
    }

    .as-link {
      color: var(--el-color-primary);
      cursor: pointer;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &:focus-visible {
        outline: 2px solid #315efb;
        outline-offset: 2px;
        border-radius: 3px;
      }
    }
  }

  .numeric-value,
  .as-money,
  .as-tl-time {
    font-variant-numeric: tabular-nums;
  }

  .as-voucher {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    .as-voucher-img {
      width: 80px;
      height: 80px;
      border-radius: 6px;
      border: 1px solid #f0f0f0;
      object-fit: cover;
    }
  }

  // 待审核表单卡片淡底色
  .as-handle-card {
    background: #fbfcff;
  }

  // 售后进度时间线
  .as-timeline {
    list-style: none;
    margin: 0;
    padding: 0;

    li {
      position: relative;
      padding: 0 0 18px 20px;

      &::before {
        content: "";
        position: absolute;
        left: 4px;
        top: 14px;
        bottom: -2px;
        width: 1px;
        background: #e4e7ed;
      }

      &:last-child::before {
        display: none;
      }

      .as-tl-dot {
        position: absolute;
        left: 0;
        top: 4px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #c0c4cc;
      }

      .as-tl-name {
        font-size: 13px;
        color: #909399;
      }

      .as-tl-time {
        font-size: 12px;
        color: #c0c4cc;
        margin-top: 2px;
      }

      &.done {
        .as-tl-dot {
          background: #67c23a;
        }

        .as-tl-name {
          color: #303133;
        }
      }

      &.active {
        .as-tl-dot {
          background: var(--el-color-primary);
          box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.18);
        }

        .as-tl-name {
          color: var(--el-color-primary);
          font-weight: 600;
        }
      }

      &.abnormal {
        .as-tl-dot {
          background: #f56c6c;
        }

        .as-tl-name {
          color: #f56c6c;
          font-weight: 600;
        }
      }
    }
  }
}

// 退货物流右抽屉样式
.logistics-drawer-body {
  min-height: 240px;
}

.logistics-summary-card {
  padding: 16px;
  border-radius: 8px;
  background-color: #f7f9fc;
  border: 1px solid #ebeef5;
}

.logistics-carrier-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  margin-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}

.logistics-carrier-name {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.logistics-meta-row {
  display: flex;
  align-items: flex-start;
  padding: 5px 0;
  font-size: 13px;
  line-height: 1.6;
}

.logistics-meta-label {
  flex: 0 0 68px;
  color: #909399;
}

.logistics-meta-value {
  flex: 1;
  min-width: 0;
  color: #303133;
  word-break: break-all;
}

.logistics-copy-btn {
  margin-left: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--el-color-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.logistics-trace-section {
  margin-top: 20px;
}

.logistics-trace-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
  padding-left: 10px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 3px;
    width: 3px;
    height: 14px;
    border-radius: 2px;
    background-color: var(--el-color-primary);
  }
}

.logistics-timeline {
  padding-left: 4px;
}

.logistics-trace-text {
  font-size: 13px;
  line-height: 1.6;
  color: #606266;

  &.is-latest {
    color: #303133;
    font-weight: 500;
  }
}
</style>
