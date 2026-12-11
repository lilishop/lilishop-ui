<template>
  <div class="aftersale-detail" v-if="afterSale.sn">
    <!-- 顶部状态与横向进度 -->
    <section class="status-section">
      <div class="status-top">
        <div class="status-main">
          <button type="button" class="back-link" @click="goBackList">‹ 返回售后订单</button>
          <div class="status-headline">
            <h1 class="status-title" :class="statusToneClass">{{ afterSale.serviceName }}</h1>
            <button
              v-if="logList.length"
              type="button"
              class="log-trigger"
              @click="logDrawerVisible = true"
            >
              处理记录 ({{ logList.length }}) ›
            </button>
          </div>
          <div class="status-meta">
            <span>售后单号 {{ afterSale.sn }}</span>
            <button type="button" class="inline-action" @click="copyText(afterSale.sn)">复制</button>
            <span class="meta-dot" aria-hidden="true">·</span>
            <span>
              原订单
              <button type="button" class="inline-action" @click="goOrderDetail(afterSale.orderSn)">
                {{ afterSale.orderSn }}
              </button>
            </span>
            <span class="meta-dot" aria-hidden="true">·</span>
            <span>申请时间 {{ afterSale.createTime }}</span>
          </div>
        </div>

        <div v-if="canSubmitLogistics || canCancel || canComplain" class="status-actions">
          <el-button
            v-if="canComplain"
            type="primary"
            size="small"
            :loading="complaintLoading"
            @click="openComplaint"
          >
            {{ complaintError ? "重试查询投诉" : activeComplaintId ? "查看投诉" : "申请平台介入" }}
          </el-button>
          <el-button
            v-if="canSubmitLogistics"
            type="primary"
            size="small"
            @click="openModal"
          >
            提交物流
          </el-button>
          <el-button v-if="canCancel" size="small" @click="cancel(afterSale.sn)">
            取消售后
          </el-button>
        </div>
      </div>

      <ol
        v-if="timelineSteps.length"
        class="aftersale-timeline"
        :style="{ gridTemplateColumns: `repeat(${timelineSteps.length}, minmax(0, 1fr))` }"
      >
        <li
          v-for="(step, idx) in timelineSteps"
          :key="step.key"
          class="timeline-step"
          :class="`is-${step.state}`"
        >
          <div class="timeline-track">
            <span class="timeline-dot" aria-hidden="true">{{ idx + 1 }}</span>
            <span v-if="idx < timelineSteps.length - 1" class="timeline-line" aria-hidden="true"></span>
          </div>
          <div class="timeline-label">{{ step.label }}</div>
          <div class="timeline-time">{{ step.time || "—" }}</div>
        </li>
      </ol>
    </section>

    <!-- 退款信息 + 物流与处理 两列汇总 -->
    <section class="info-summary">
      <div class="info-col">
        <h2 class="info-col-title">服务单信息</h2>
        <dl class="info-dl">
          <div class="info-item">
            <dt>售后类型</dt>
            <dd>{{ afterSale.serviceType === "RETURN_MONEY" ? "仅退款" : "退货退款" }}</dd>
          </div>
          <div class="info-item">
            <dt>退款方式</dt>
            <dd>{{ afterSale.refundWay === "ORIGINAL" ? "原路退回" : "账号退款" }}</dd>
          </div>
          <div class="info-item">
            <dt>申请金额</dt>
            <dd class="amount-text">¥{{ $filters.unitPrice(afterSale.applyRefundPrice) }}</dd>
          </div>
          <div v-if="hasActualRefundPrice" class="info-item">
            <dt>实退金额</dt>
            <dd class="amount-text is-actual">¥{{ $filters.unitPrice(afterSale.actualRefundPrice) }}</dd>
          </div>
          <div v-if="displayRefundTime" class="info-item">
            <dt>退款时间</dt>
            <dd>{{ displayRefundTime }}</dd>
          </div>
          <template v-if="afterSale.refundWay === 'OFFLINE'">
            <div v-if="afterSale.bankDepositName" class="info-item">
              <dt>开户银行</dt>
              <dd>{{ afterSale.bankDepositName }}</dd>
            </div>
            <div v-if="afterSale.bankAccountName" class="info-item">
              <dt>开户姓名</dt>
              <dd>{{ afterSale.bankAccountName }}</dd>
            </div>
            <div v-if="afterSale.bankAccountNumber" class="info-item">
              <dt>退款卡号</dt>
              <dd>{{ afterSale.bankAccountNumber }}</dd>
            </div>
          </template>
          <div class="info-item">
            <dt>售后原因</dt>
            <dd>{{ afterSale.reasonName || afterSale.reason || "-" }}</dd>
          </div>
          <div v-if="afterSale.problemDesc" class="info-item">
            <dt>问题描述</dt>
            <dd>{{ afterSale.problemDesc }}</dd>
          </div>
        </dl>
      </div>

      <div class="info-col">
        <h2 class="info-col-title">处理与物流信息</h2>
        <dl class="info-dl">
          <div class="info-item">
            <dt>受理店铺</dt>
            <dd>
              <button type="button" class="store-link-btn" @click="shopPage(afterSale.storeId)">
                {{ afterSale.storeName }} ›
              </button>
            </dd>
          </div>
          <div v-if="afterSale.auditRemark" class="info-item">
            <dt>商家备注</dt>
            <dd>{{ afterSale.auditRemark }}</dd>
          </div>
          <template v-if="afterSale.serviceType !== 'RETURN_MONEY'">
            <div class="info-item">
              <dt>退货物流</dt>
              <dd>
                <template v-if="returnLogisticsName">{{ returnLogisticsName }}</template>
                <template v-else-if="canSubmitLogistics">
                  <span class="muted-value">待填写</span>
                  <button type="button" class="inline-action" @click="openModal">去填写 ›</button>
                </template>
                <span v-else class="muted-value">暂未填写</span>
              </dd>
            </div>
            <div v-if="returnLogisticsNo" class="info-item">
              <dt>快递单号</dt>
              <dd>
                <span>{{ returnLogisticsNo }}</span>
                <button type="button" class="inline-action" @click="copyText(returnLogisticsNo)">复制</button>
              </dd>
            </div>
            <div v-if="returnDeliverTime" class="info-item">
              <dt>寄回时间</dt>
              <dd>{{ returnDeliverTime }}</dd>
            </div>
          </template>
          <div v-else class="info-item">
            <dt>退货说明</dt>
            <dd class="muted-value">仅退款无需寄回商品，审核通过后款项将按原路径退回</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- 售后商品 -->
    <section class="detail-section">
      <div class="section-head">
        <h2 class="section-title">售后商品</h2>
        <span class="section-note">退换数量 {{ afterSale.num }} 件</span>
      </div>
      <div class="goods-row">
        <button
          type="button"
          class="goods-thumb-btn"
          :aria-label="afterSale.goodsName ? `查看 ${afterSale.goodsName} 详情` : '查看商品详情'"
          @click="goodsDetail(afterSale.skuId, afterSale.goodsId)"
        >
          <img
            class="goods-thumb"
            :src="afterSale.goodsImage"
            width="64"
            height="64"
            loading="lazy"
            decoding="async"
            alt=""
            @error="$event.target.style.visibility = 'hidden'"
          />
        </button>
        <div class="goods-info">
          <button
            type="button"
            class="goods-name"
            @click="goodsDetail(afterSale.skuId, afterSale.goodsId)"
          >
            {{ afterSale.goodsName }}
          </button>
          <p v-if="formatSpecs(afterSale.specs)" class="goods-specs">
            {{ formatSpecs(afterSale.specs) }}
          </p>
        </div>
        <div class="goods-side">
          <div class="goods-amount">¥{{ $filters.unitPrice(afterSale.applyRefundPrice) }}</div>
          <div class="goods-qty">× {{ afterSale.num }}</div>
        </div>
      </div>
    </section>

    <!-- 凭证图片 -->
    <section v-if="evidenceImages.length" class="detail-section">
      <div class="section-head">
        <h2 class="section-title">凭证图片</h2>
        <span class="section-note">点击图片查看大图</span>
      </div>
      <div class="image-list">
        <el-image
          v-for="(img, index) in evidenceImages"
          :key="img + index"
          :src="img"
          :preview-src-list="evidenceImages"
          :initial-index="index"
          preview-teleported
          fit="cover"
          class="evidence-img"
        />
      </div>
    </section>

    <!-- 提交退货物流弹窗 -->
    <el-dialog v-model="logisticsShow" title="提交退货物流" width="520px">
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="left"
        label-width="88px"
      >
        <el-form-item label="物流公司" prop="logisticsId">
          <el-select v-model="form.logisticsId" filterable placeholder="请选择物流公司" style="width: 100%">
            <el-option
              v-for="item in companyList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号" prop="logisticsNo">
          <el-input v-model="form.logisticsNo" placeholder="请填写快递单号" />
        </el-form-item>
        <el-form-item label="发货时间" prop="mDeliverTime">
          <el-date-picker
            v-model="form.mDeliverTime"
            type="date"
            style="width: 100%"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            placeholder="选择发货日期"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button size="small" @click="logisticsShow = false">取消</el-button>
          <el-button type="primary" size="small" :loading="submitLoading" @click="submitDelivery">
            提交物流
          </el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 处理记录右侧抽屉 -->
    <el-drawer
      v-model="logDrawerVisible"
      title="处理记录"
      direction="rtl"
      size="460px"
    >
      <div class="drawer-body">
        <div class="drawer-order-meta">
          <span>售后单号 {{ afterSale.sn }}</span>
        </div>
        <ul v-if="reversedLogList.length" class="trace-list">
          <li
            v-for="(log, index) in reversedLogList"
            :key="index"
            class="trace-item"
            :class="{ 'is-latest': index === 0 }"
          >
            <div class="trace-text">{{ log.message }}</div>
            <div class="trace-time">{{ logDesc(log) }}</div>
          </li>
        </ul>
        <div v-else class="trace-empty">暂无处理记录</div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { afterSaleDetail, afterSaleLog, afterSaleReason, cancelAfterSale, complainList } from "@/api/member.js";
import { afterSaleDelivery, getLogisticsCompany } from "@/api/order.js";
import { afterSaleStatusList } from "../enumeration.js";

defineOptions({ name: "aftersale-detail" });

const route = useRoute();
const router = useRouter();

const afterSale = ref({});
const logList = ref([]);
const reasonList = ref([]);
const companyList = ref([]);
const logisticsShow = ref(false);
const logDrawerVisible = ref(false);
const form = reactive({
  afterSaleSn: "",
  logisticsId: "",
  logisticsNo: "",
  mDeliverTime: "",
});
const rules = {
  logisticsId: [{ required: true, message: "请选择物流公司", trigger: "change" }],
  logisticsNo: [{ required: true, message: "请填写快递单号", trigger: "blur" }],
  mDeliverTime: [{ required: true, message: "请选择发货日期", trigger: "change" }],
};
const submitLoading = ref(false);
const formRef = ref(null);

const activeComplaintId = ref("");
const complaintLoading = ref(false);
const complaintError = ref(false);

const canComplain = computed(() =>
  ["REFUSE", "SELLER_TERMINATION"].includes(afterSale.value.serviceStatus)
);
const canSubmitLogistics = computed(
  () => afterSale.value.serviceStatus === "PASS" && afterSale.value.serviceType !== "RETURN_MONEY"
);
const canCancel = computed(
  () => Boolean(afterSale.value.afterSaleAllowOperationVO && afterSale.value.afterSaleAllowOperationVO.cancel)
);

/** 兼容后端 Lombok 驼峰序列化差异（mLogisticsName / mlogisticsName） */
const returnLogisticsName = computed(
  () => afterSale.value.mLogisticsName || afterSale.value.mlogisticsName || ""
);
const returnLogisticsNo = computed(
  () => afterSale.value.mLogisticsNo || afterSale.value.mlogisticsNo || ""
);
const returnDeliverTime = computed(
  () => afterSale.value.mDeliverTime || afterSale.value.mdeliverTime || ""
);

/** 是否有有效实退金额 */
const hasActualRefundPrice = computed(() => {
  const val = afterSale.value.actualRefundPrice;
  return val !== undefined && val !== null && val !== "";
});

/** 退款时间展示：历史旧记录缺少 refundTime 时，在售后完成态兜底使用 updateTime */
const displayRefundTime = computed(() => {
  if (afterSale.value.refundTime) return afterSale.value.refundTime;
  if (afterSale.value.serviceStatus === "COMPLETE") {
    return afterSale.value.updateTime || findLogTime("退款", true) || findLogTime("收货", true);
  }
  return "";
});

/** 凭证图片数组 */
const evidenceImages = computed(() => {
  const raw = afterSale.value.afterSaleImage;
  if (!raw) return [];
  return String(raw)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
});

/** 倒序日志用于右侧处理记录抽屉 */
const reversedLogList = computed(() => logList.value.slice().reverse());

/** 状态语义色调类名 */
const statusToneClass = computed(() => {
  const status = afterSale.value.serviceStatus;
  if (status === "COMPLETE") return "is-success";
  if (status === "REFUSE" || status === "SELLER_TERMINATION") return "is-danger";
  if (status === "BUYER_CANCEL" || status === "CANCEL") return "is-muted";
  return "is-progress";
});

/**
 * 从售后日志中按关键词匹配节点时间
 * @param {string} keyword 关键词
 * @param {boolean} latest 是否取最新一条
 * @returns {string} 时间字符串
 */
function findLogTime(keyword, latest = false) {
  const matches = logList.value.filter((item) => item?.message && String(item.message).includes(keyword));
  if (!matches.length) return "";
  return (latest ? matches[matches.length - 1] : matches[0]).createTime || "";
}

/** 面向买家的横向售后进度条，按仅退款 / 退货退款及异常终止状态自适应步骤 */
const timelineSteps = computed(() => {
  const cur = afterSale.value;
  if (!cur || !cur.sn) return [];
  const status = cur.serviceStatus;
  const isMoneyOnly = cur.serviceType === "RETURN_MONEY";
  const applyTime = cur.createTime || findLogTime("申请");
  const auditTime = findLogTime("审核") || findLogTime("通过") || findLogTime("拒绝");
  const returnTime = returnDeliverTime.value || findLogTime("退货") || findLogTime("物流");
  const receiveTime = findLogTime("收货", true);
  const completeTime = displayRefundTime.value || (status === "COMPLETE" ? cur.updateTime : "");

  if (status === "BUYER_CANCEL") {
    return [
      { key: "apply", label: "提交申请", time: applyTime, state: "done" },
      { key: "cancel", label: "买家取消售后", time: cur.updateTime || findLogTime("取消", true), state: "muted" },
    ];
  }

  if (status === "REFUSE") {
    return [
      { key: "apply", label: "提交申请", time: applyTime, state: "done" },
      { key: "refuse", label: "商家已拒绝", time: auditTime || cur.updateTime, state: "danger" },
    ];
  }

  if (status === "SELLER_TERMINATION") {
    return [
      { key: "apply", label: "提交申请", time: applyTime, state: "done" },
      { key: "audit", label: "商家审核通过", time: auditTime, state: "done" },
      { key: "return", label: "买家寄回", time: returnTime, state: "done" },
      { key: "terminate", label: "商家拒收终止", time: cur.updateTime || findLogTime("终止", true), state: "danger" },
    ];
  }

  if (isMoneyOnly) {
    const isAudited = ["PASS", "WAIT_REFUND", "COMPLETE"].includes(status);
    const isDone = status === "COMPLETE";
    return [
      { key: "apply", label: "提交申请", time: applyTime, state: "done" },
      {
        key: "audit",
        label: "商家审核",
        time: isAudited ? auditTime : "",
        state: isAudited ? "done" : "current",
      },
      {
        key: "complete",
        label: "退款完成",
        time: isDone ? completeTime : "",
        state: isDone ? "done" : isAudited ? "current" : "pending",
      },
    ];
  }

  const isAudited = ["PASS", "BUYER_RETURN", "SELLER_CONFIRM", "WAIT_REFUND", "COMPLETE"].includes(status);
  const isReturned = ["BUYER_RETURN", "SELLER_CONFIRM", "WAIT_REFUND", "COMPLETE"].includes(status);
  const isReceived = ["SELLER_CONFIRM", "WAIT_REFUND", "COMPLETE"].includes(status);
  const isDone = status === "COMPLETE";

  return [
    { key: "apply", label: "提交申请", time: applyTime, state: "done" },
    {
      key: "audit",
      label: "商家审核",
      time: isAudited ? auditTime : "",
      state: isAudited ? "done" : "current",
    },
    {
      key: "return",
      label: "买家寄回",
      time: isReturned ? returnTime : "",
      state: isReturned ? "done" : isAudited ? "current" : "pending",
    },
    {
      key: "receive",
      label: "商家收货",
      time: isReceived ? receiveTime : "",
      state: isReceived ? "done" : isReturned ? "current" : "pending",
    },
    {
      key: "complete",
      label: "退款完成",
      time: isDone ? completeTime : "",
      state: isDone ? "done" : isReceived ? "current" : "pending",
    },
  ];
});

/**
 * 获取本地当天日期字符串（YYYY-MM-DD）
 * @returns {string} 当天日期
 */
function getTodayDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * 解析规格 JSON 为简洁可读文案
 * @param {string} rawSpecs 规格 JSON 或文本
 * @returns {string} 格式化后的规格文本
 */
function formatSpecs(rawSpecs) {
  if (!rawSpecs) return "";
  const trimmed = String(rawSpecs).trim();
  if (!trimmed.startsWith("{")) return trimmed;
  try {
    const obj = JSON.parse(trimmed);
    return Object.entries(obj)
      .filter(([key, val]) => key !== "images" && val != null && typeof val !== "object" && String(val).trim())
      .map(([key, val]) => `${key}：${String(val).trim()}`)
      .join(" / ");
  } catch {
    return "";
  }
}

/**
 * 对操作人中的 11 位手机号进行脱敏，避免在买家端暴露明文号码
 * @param {string} name 原始操作人名称
 * @returns {string} 脱敏后的操作人名称
 */
function maskOperator(name) {
  if (!name) return "";
  return String(name).replace(/(?<!\d)(1\d{2})\d{4}(\d{4})(?!\d)/g, "$1****$2");
}

/**
 * 格式化处理记录副标题（脱敏操作人 + 时间）
 * @param {object} log 售后日志记录
 * @returns {string} 展示文案
 */
function logDesc(log) {
  const masked = maskOperator(log.operatorName);
  const operator = masked ? `操作人：${masked}` : "";
  return [operator, log.createTime].filter(Boolean).join(" · ");
}

/**
 * 复制文本到剪贴板
 * @param {string} text 待复制内容
 */
function copyText(text) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      Message.success("已复制到剪贴板");
    });
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    Message.success("已复制到剪贴板");
  }
}

/**
 * 返回售后订单列表
 */
function goBackList() {
  router.push({ name: "AfterSale" });
}

/**
 * 跳转至关联原订单详情
 * @param {string} sn 原订单号
 */
function goOrderDetail(sn) {
  if (!sn) return;
  router.push({ name: "OrderDetail", query: { sn } });
}

/**
 * 新窗口打开商品详情
 * @param {string} skuId SKU ID
 * @param {string} goodsId 商品 ID
 */
function goodsDetail(skuId, goodsId) {
  if (!skuId && !goodsId) return;
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/**
 * 查询当前售后未结束投诉，失败时保留重试入口，避免误引导重复发起
 */
async function loadComplaint() {
  complaintLoading.value = true;
  complaintError.value = false;
  try {
    const res = await complainList({
      afterSaleSn: afterSale.value.sn,
      activeOnly: true,
      pageNumber: 1,
      pageSize: 1,
    });
    if (!res.success) throw new Error("投诉查询失败");
    activeComplaintId.value = res.result.records?.[0]?.id || "";
  } catch {
    complaintError.value = true;
    Message.warning("投诉查询失败，请重试");
  } finally {
    complaintLoading.value = false;
  }
}

/**
 * 从售后详情进入已有投诉，或为被拒绝/终止的售后申请平台介入
 */
function openComplaint() {
  if (complaintLoading.value) return;
  if (complaintError.value) return loadComplaint();
  router.push(
    activeComplaintId.value
      ? { name: "ComplainDetail", query: { id: activeComplaintId.value } }
      : { name: "Complain", query: { afterSaleSn: afterSale.value.sn } }
  );
}

/**
 * 拉取售后单详情并补全状态名称和售后原因中文文案
 */
function getDetail() {
  afterSaleDetail(route.query.sn).then((res) => {
    if (res.success) {
      afterSale.value = res.result;
      if (canComplain.value) loadComplaint();
      afterSale.value.serviceName = filterOrderStatus(afterSale.value.serviceStatus);
      const isNumericId = /^\d+$/.test(String(afterSale.value.reason || "").trim());
      if (isNumericId) {
        getReason(afterSale.value.serviceType);
      } else {
        afterSale.value.reasonName = afterSale.value.reason;
      }
    }
  });
}

/**
 * 根据售后类型查询售后原因字典并回填中文原因
 * @param {string} type 售后类型
 */
function getReason(type) {
  afterSaleReason(type).then((res) => {
    if (res.success) {
      reasonList.value = res.result || [];
      const hit = reasonList.value.find((e) => String(e.id) === String(afterSale.value.reason));
      if (hit) {
        afterSale.value.reasonName = hit.reason;
      }
    }
  });
}

/**
 * 拉取售后日志列表并按时间升序排列
 */
function getLog() {
  afterSaleLog(route.query.sn).then((res) => {
    logList.value = (res.result || []).slice().sort((a, b) => {
      return new Date(a.createTime).getTime() - new Date(b.createTime).getTime();
    });
  });
}

/**
 * 跳转至店铺首页
 * @param {string} id 店铺 ID
 */
function shopPage(id) {
  if (!id) return;
  router.push({
    path: "/merchant",
    query: { id },
  });
}

/**
 * 售后状态码转中文名称
 * @param {string} status 状态码
 * @returns {string} 中文状态
 */
function filterOrderStatus(status) {
  const ob = afterSaleStatusList.find((e) => e.status === status);
  return ob ? ob.name : status;
}

/**
 * 取消当前售后申请
 * @param {string} sn 售后单号
 */
function cancel(sn) {
  Modal.confirm({
    title: "取消售后",
    content: "确定要取消此次售后申请吗？",
    onOk: () => {
      cancelAfterSale(sn).then((res) => {
        if (res.success) {
          Message.success("取消售后申请成功");
          getDetail();
          getLog();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 拉取可选物流公司列表
 */
function getCompany() {
  getLogisticsCompany().then((res) => {
    if (res.success) {
      companyList.value = res.result || [];
    }
  });
}

/**
 * 校验并提交退货物流信息
 */
function submitDelivery() {
  if (submitLoading.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    afterSaleDelivery({
      ...form,
      logisticsNo: String(form.logisticsNo || "").trim(),
    })
      .then((res) => {
        if (res.success) {
          logisticsShow.value = false;
          Message.success("物流信息提交成功");
          getDetail();
          getLog();
        }
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

/**
 * 打开提交退货物流弹窗并重置表单
 */
function openModal() {
  logisticsShow.value = true;
  if (!companyList.value.length) {
    getCompany();
  }
  nextTick(() => {
    formRef.value?.resetFields();
    form.afterSaleSn = afterSale.value.sn;
    form.mDeliverTime = getTodayDate();
  });
}

onMounted(() => {
  getDetail();
  getLog();
});
</script>

<style lang="scss" scoped>
.aftersale-detail {
  color: #14171f;
}

.status-section {
  padding-bottom: 24px;
  border-bottom: 1px solid #eef0f3;
}

.status-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.status-main {
  min-width: 0;
}

.back-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.status-headline {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-top: 8px;
}

.status-title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  line-height: 30px;

  &.is-success {
    color: #15803d;
  }

  &.is-danger {
    color: $theme_color;
  }

  &.is-progress {
    color: #c26a0a;
  }

  &.is-muted {
    color: #6b7280;
  }
}

.log-trigger {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.status-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 6px;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.meta-dot {
  color: #cbd5e1;
}

.inline-action {
  border: none;
  background: transparent;
  padding: 0 2px;
  color: #4b5563;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.status-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  flex-shrink: 0;
  padding-top: 24px;

  .el-button {
    margin: 0;
  }
}

.aftersale-timeline {
  display: grid;
  gap: 12px;
  margin: 22px 0 0;
  padding: 18px 20px;
  list-style: none;
  border-radius: 10px;
  background: #f7f8fa;
}

.timeline-step {
  min-width: 0;

  .timeline-track {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .timeline-dot {
    flex: 0 0 22px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    background: #e5e7eb;
    color: #6b7280;
  }

  .timeline-line {
    flex: 1;
    height: 2px;
    border-radius: 1px;
    background: #e5e7eb;
  }

  .timeline-label {
    margin-top: 10px;
    color: #5a606c;
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
  }

  .timeline-time {
    margin-top: 2px;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
    font-variant-numeric: tabular-nums;
  }

  &.is-done {
    .timeline-dot {
      background: #15803d;
      color: #fff;
    }

    .timeline-line {
      background: #86efac;
    }

    .timeline-label {
      color: #14171f;
    }
  }

  &.is-current {
    .timeline-dot {
      background: #c26a0a;
      color: #fff;
    }

    .timeline-label {
      color: #c26a0a;
      font-weight: 600;
    }
  }

  &.is-danger {
    .timeline-dot {
      background: $theme_color;
      color: #fff;
    }

    .timeline-label {
      color: $theme_color;
      font-weight: 600;
    }
  }

  &.is-muted {
    .timeline-dot {
      background: #9ca3af;
      color: #fff;
    }

    .timeline-label {
      color: #6b7280;
    }
  }
}

.info-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.info-col {
  padding: 18px 20px;
  border-radius: 10px;
  background: #f7f8fa;
  min-width: 0;
}

.info-col-title {
  margin: 0 0 12px;
  color: #14171f;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.info-dl {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  font-size: 13px;
  line-height: 20px;

  dt {
    flex: 0 0 64px;
    color: #8c929f;
  }

  dd {
    margin: 0;
    flex: 1;
    min-width: 0;
    color: #1f2430;
    word-break: break-word;
    font-variant-numeric: tabular-nums;

    .inline-action {
      margin-left: 8px;
    }
  }
}

.amount-text {
  font-weight: 600;
  color: #14171f;

  &.is-actual {
    color: #15803d;
  }
}

.muted-value {
  color: #8c929f;
}

.store-link-btn {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  color: #14171f;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.detail-section {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid #eef0f3;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.section-title {
  margin: 0;
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.section-note {
  color: #8c929f;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.goods-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) 136px;
  column-gap: 16px;
  align-items: center;
  padding: 14px 16px;
  border-radius: 10px;
  background: #f7f8fa;
}

.goods-thumb-btn {
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.goods-thumb {
  display: block;
  width: 64px;
  height: 64px;
  border-radius: 8px;
  object-fit: cover;
  background: #fff;
}

.goods-info {
  min-width: 0;
}

.goods-name {
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  text-align: left;
  color: #14171f;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-word;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.goods-specs {
  margin: 4px 0 0;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
}

.goods-side {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.goods-amount {
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.goods-qty {
  margin-top: 2px;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.evidence-img {
  width: 96px;
  height: 96px;
  border-radius: 8px;
  background: #f5f6f8;
  cursor: pointer;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;

  .el-button {
    margin: 0;
  }
}

.drawer-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.drawer-order-meta {
  padding-bottom: 12px;
  border-bottom: 1px solid #eef0f3;
  color: #5a606c;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.trace-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.trace-item {
  position: relative;
  padding-left: 16px;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 7px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #cbd5e1;
  }

  &.is-latest::before,
  &:first-child::before {
    background: #15803d;
  }
}

.trace-text {
  color: #1f2430;
  font-size: 13px;
  line-height: 20px;
  word-break: break-word;
}

.trace-time {
  margin-top: 2px;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.trace-empty {
  color: #8c929f;
  font-size: 13px;
  padding: 6px 0;
}

@media (max-width: 860px) {
  .status-top {
    flex-direction: column;
  }

  .status-actions {
    padding-top: 0;
    justify-content: flex-start;
  }

  .info-summary {
    grid-template-columns: 1fr;
  }

  .goods-row {
    grid-template-columns: 56px minmax(0, 1fr);
    row-gap: 8px;
  }

  .goods-side {
    grid-column: 2;
    text-align: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  .back-link,
  .log-trigger,
  .inline-action,
  .store-link-btn,
  .goods-name {
    transition: none;
  }
}
</style>
