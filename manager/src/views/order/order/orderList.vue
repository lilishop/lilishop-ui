<template>
  <div class="search order-list-page">
    <el-card shadow="never" class="search-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="70px"
        class="search-form order-search-form"
        @keyup.enter="handleSearch"
      >
        <el-form-item label="订单号" prop="orderSn">
          <el-input v-model="searchForm.orderSn" placeholder="请输入订单号" clearable />
        </el-form-item>
        <el-form-item label="商品名称" prop="goodsName">
          <el-input v-model="searchForm.goodsName" placeholder="请输入商品名称" clearable />
        </el-form-item>
        <el-form-item label="下单时间">
          <el-date-picker
            v-model="selectDate"
            type="datetimerange"
            value-format="YYYY-MM-DD HH:mm:ss"
            :shortcuts="dateShortcuts"
            clearable
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            @change="selectDateRange"
          />
        </el-form-item>
        <slot name="extra-filters" :form="searchForm" />

        <template v-if="filterExpanded">
          <el-form-item label="会员名称" prop="buyerName">
            <el-input v-model="searchForm.buyerName" placeholder="请输入会员名称" clearable />
          </el-form-item>
          <el-form-item label="店铺名称" prop="storeName">
            <el-input v-model="searchForm.storeName" placeholder="请输入店铺名称" clearable />
          </el-form-item>
          <el-form-item label="收货人" prop="shipName">
            <el-input v-model="searchForm.shipName" placeholder="请输入收货人姓名" clearable />
          </el-form-item>
          <el-form-item label="收货手机" prop="consigneeMobile">
            <el-input v-model="searchForm.consigneeMobile" type="tel" inputmode="tel" placeholder="请输入收货人手机号" clearable />
          </el-form-item>
          <el-form-item label="促销类型" prop="orderPromotionType">
            <el-select v-model="searchForm.orderPromotionType" placeholder="请选择促销类型" clearable>
              <el-option v-for="item in promotionOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="订单类型" prop="orderType">
            <el-select v-model="searchForm.orderType" placeholder="请选择订单类型" clearable>
              <el-option v-for="item in orderTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="支付方式" prop="paymentMethod">
            <el-select
              v-model="searchForm.paymentMethod"
              placeholder="请选择支付方式"
              :disabled="!!fixedPaymentMethod"
              :clearable="!fixedPaymentMethod"
            >
              <el-option v-for="item in paymentOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </template>

        <el-form-item class="order-search-action" label-width="0">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button link type="primary" class="filter-toggle-btn" @click="filterExpanded = !filterExpanded">
            {{ filterExpanded ? "收起筛选" : activeHiddenFilterCount ? `更多筛选 (${activeHiddenFilterCount})` : "更多筛选" }}
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10 list-card">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="currentStatus" class="mgmt-tabs" @tab-click="onStatusTabClick">
          <el-tab-pane
            v-for="item in orderStatusWithCount"
            :key="item.value"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
        <span class="mgmt-total-count" aria-live="polite">
          共 <span class="mgmt-total-num">{{ total }}</span> 条订单
        </span>
      </div>

      <div v-if="allowExport" class="order-toolbar">
        <el-button class="export" :loading="exporting" @click="exportOrder">导出订单</el-button>
      </div>

      <el-alert v-if="loadError" title="订单加载失败，请重试" type="error" :closable="false" show-icon class="mt_10">
        <el-button link type="primary" @click="init">重新加载</el-button>
      </el-alert>

      <!-- 主流电商后台父子分组卡片表（运营后台默认视图） -->
      <div v-if="!hasExtraColumns" v-loading="loading" class="order-board mt_10">
        <div class="order-board-inner">
          <div class="order-board-header">
            <div class="col-goods">商品信息</div>
            <div class="col-price">单价 / 数量</div>
            <div class="col-buyer">买家 / 收货人</div>
            <div class="col-amount">实付金额</div>
            <div class="col-status">订单状态</div>
            <div class="col-action">操作</div>
          </div>

          <div v-if="data.length" class="order-card-list">
            <div v-for="row in data" :key="row.sn" class="order-card">
              <!-- 订单头栏 -->
              <div class="order-card-header">
                <div class="order-head-left">
                  <div class="order-sn-group">
                    <span class="order-head-label">订单号</span>
                    <button type="button" class="order-sn-link mgmt-tabular" @click="detail(row)">
                      {{ row.sn || "—" }}
                    </button>
                    <button
                      v-if="row.sn"
                      type="button"
                      class="copy-text-btn"
                      @click.stop="copyOrderSn(row.sn)"
                    >
                      复制
                    </button>
                  </div>
                  <span class="head-divider" />
                  <span class="order-head-time mgmt-tabular">下单时间：{{ row.createTime || "—" }}</span>
                  <span class="head-divider" />
                  <span class="order-head-meta">
                    <span :class="['order-type-text', isSpecialPromotion(row.orderPromotionType) ? 'is-accent' : '']">
                      {{ orderHeaderMetaText(row) }}
                    </span>
                  </span>
                </div>

                <div class="order-head-right">
                  <el-tooltip v-if="row.sellerRemark" :content="`商家备注：${row.sellerRemark}`" placement="top">
                    <span class="remark-text">备注</span>
                  </el-tooltip>
                  <span class="store-badge" :title="row.storeName || ''">
                    {{ row.storeName || "—" }}
                  </span>
                </div>
              </div>

              <!-- 订单主体（左侧多商品行 + 右侧合并摘要列） -->
              <div class="order-card-body">
                <div class="order-items-col">
                  <template v-if="orderGoods(row).length">
                    <div
                      v-for="(item, index) in visibleOrderGoods(row, 3)"
                      :key="item.sn || index"
                      class="order-sku-row"
                    >
                      <div class="sku-main">
                        <img
                          v-if="item.image"
                          class="sku-thumb"
                          :src="item.image"
                          width="56"
                          height="56"
                          loading="lazy"
                          decoding="async"
                          alt=""
                        />
                        <div v-else class="sku-thumb sku-thumb-placeholder">无图</div>
                        <div class="sku-info">
                          <div class="sku-name" :title="item.name || ''">{{ item.name || "—" }}</div>
                          <div v-if="item.specs" class="sku-specs" :title="item.specs">{{ item.specs }}</div>
                          <div v-if="itemRefundBadge(item)" :class="['sku-refund-text', `is-${itemRefundBadge(item).type}`]">
                            {{ itemRefundBadge(item).text }}
                          </div>
                        </div>
                      </div>
                      <div class="sku-price-qty mgmt-tabular">
                        <div class="sku-unit-price">¥{{ unitPrice(item.goodsPrice) }}</div>
                        <div class="sku-qty">× {{ item.num || 0 }}</div>
                      </div>
                    </div>

                    <div v-if="orderGoods(row).length > 3" class="sku-expand-row">
                      <button type="button" class="goods-toggle-btn" @click="toggleOrderGoods(row.sn)">
                        {{
                          isOrderGoodsExpanded(row.sn)
                            ? "收起部分商品"
                            : `展开其余 ${orderGoods(row).length - 3} 项商品（共 ${orderTotalCount(row)} 件）`
                        }}
                      </button>
                    </div>
                  </template>
                  <div v-else class="order-sku-empty">暂无商品明细</div>
                </div>

                <div class="col-buyer summary-col">
                  <div class="buyer-name" :title="row.memberName || ''">{{ row.memberName || "—" }}</div>
                  <div class="summary-sub mgmt-tabular" :title="row.memberId ? `会员ID：${row.memberId}` : ''">
                    ID: {{ row.memberId || "—" }}
                  </div>
                  <div v-if="row.consigneeName || row.consigneeMobile" class="consignee-line">
                    <span class="consignee-label">收货</span>
                    <span class="consignee-val">
                      {{ row.consigneeName || "—" }}
                      <template v-if="row.consigneeMobile"> {{ maskMobile(row.consigneeMobile) }}</template>
                    </span>
                  </div>
                </div>

                <div class="col-amount summary-col summary-col-right">
                  <div class="order-amount mgmt-tabular" :style="{ color: $mainColor }">
                    ¥{{ unitPrice(row.flowPrice) }}
                  </div>
                  <div v-if="orderRefundTotal(row) > 0" class="order-refund-hint mgmt-tabular">
                    已退 ¥{{ unitPrice(orderRefundTotal(row)) }}
                  </div>
                  <div class="summary-sub">
                    {{ paymentMethodText(row.paymentMethod) }}
                  </div>
                  <div class="summary-sub">
                    {{ deliveryMethodText(row.deliveryMethod) }}
                  </div>
                </div>

                <div class="col-status summary-col summary-col-center">
                  <span :class="['order-status-indicator', `is-${orderStatusTagType(row.orderStatus)}`]">
                    <span class="status-dot" />
                    <span>{{ orderStatusText(row.orderStatus) }}</span>
                  </span>
                  <span
                    v-if="orderRefundSummaryTag(row)"
                    :class="['status-sub-text', `is-${orderRefundSummaryTag(row).type}`]"
                  >
                    {{ orderRefundSummaryTag(row).text }}
                  </span>
                </div>

                <div class="col-action summary-col summary-col-center">
                  <div class="card-actions">
                    <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">查看</el-button>
                    <slot name="extra-actions" :row="row" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <el-empty v-else-if="!loading" description="暂无订单数据" :image-size="72" class="order-empty" />
        </div>
      </div>

      <!-- 兼容携带自定义扩展列的子渠道列表（如小程序订单） -->
      <el-table
        v-else
        v-loading="loading"
        :data="data"
        row-key="sn"
        ref="tableRef"
        border
        stripe
        empty-text="暂无订单数据"
        class="mt_10"
        style="width: 100%"
      >
        <el-table-column label="订单信息" min-width="215">
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <div class="table-sn-line">
                <span class="mgmt-sn-primary mgmt-tabular" :title="row.sn">{{ row.sn || "—" }}</span>
                <button v-if="row.sn" type="button" class="copy-text-btn" @click.stop="copyOrderSn(row.sn)">
                  复制
                </button>
              </div>
              <div class="order-meta-text">
                {{ orderHeaderMetaText(row) }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="商品信息" min-width="250">
          <template #default="{ row }">
            <div v-if="orderGoods(row).length" class="goods-cell">
              <div v-for="(item, index) in visibleOrderGoods(row, 2)" :key="item.sn || index" class="goods-line">
                <img v-if="item.image" class="goods-img" :src="item.image" width="48" height="48" loading="lazy" decoding="async" alt="" />
                <div class="goods-text">
                  <div class="goods-name" :title="item.name || ''">{{ item.name || "—" }}</div>
                  <div class="goods-meta">
                    <span v-if="item.specs">{{ item.specs }}</span>
                    <span class="mgmt-tabular">x{{ item.num || 0 }}</span>
                  </div>
                </div>
              </div>
              <button
                v-if="orderGoods(row).length > 2"
                type="button"
                class="goods-toggle-btn"
                @click="toggleOrderGoods(row.sn)"
              >
                {{
                  isOrderGoodsExpanded(row.sn)
                    ? "收起商品"
                    : `展开其余 ${orderGoods(row).length - 2} 项（共 ${orderTotalCount(row)} 件）`
                }}
              </button>
            </div>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="买家 / 店铺" min-width="165">
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.memberName || ''">{{ row.memberName || "—" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.memberId ? `会员ID：${row.memberId}` : ''">ID: {{ row.memberId || "—" }}</span>
              <span class="mgmt-cell-secondary" :title="row.storeName ? `店铺：${row.storeName}` : ''">店铺: {{ row.storeName || "—" }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="金额 / 支付" width="134" align="right">
          <template #default="{ row }">
            <div class="mgmt-cell-stack order-money-stack">
              <span class="mgmt-tabular order-amount" :style="{ color: $mainColor }">¥{{ unitPrice(row.flowPrice) }}</span>
              <span v-if="orderRefundTotal(row) > 0" class="order-refund-hint mgmt-tabular">
                已退 ¥{{ unitPrice(orderRefundTotal(row)) }}
              </span>
              <span class="mgmt-cell-secondary">{{ paymentMethodText(row.paymentMethod) }}</span>
              <span class="mgmt-cell-secondary">{{ deliveryMethodText(row.deliveryMethod) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="订单状态" width="96" align="center">
          <template #default="{ row }">
            <span :class="['order-status-indicator', `is-${orderStatusTagType(row.orderStatus)}`]">
              <span class="status-dot" />
              <span>{{ orderStatusText(row.orderStatus) }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="150">
          <template #default="{ row }">
            <span class="mgmt-time-text mgmt-tabular">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <slot name="extra-columns" />
        <el-table-column label="操作" :width="actionWidth" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">查看</el-button>
              <slot name="extra-actions" :row="row" />
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="pageSizes"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, useSlots, watch } from "vue";
import { useRoute } from "vue-router";
import * as API_Order from "@/api/order";
import { ElMessage, ElMessageBox } from "element-plus";
import { unitPrice, customRouterPush } from "@/utils/filters";

const PAGE_SIZES = [20, 50, 100];

// 独立渠道页面复用列表，来源限制不从地址栏或可重置表单中读取。
const props = defineProps({
  fixedClientType: { type: String, default: "" },
  fixedPaymentMethod: { type: String, default: "" },
  allowExport: { type: Boolean, default: true },
  wechatSync: { type: Boolean, default: false },
  actionWidth: { type: Number, default: 80 },
});

const PROMOTION_OPTIONS = [
  { label: "普通订单", value: "NORMAL" },
  { label: "拼团订单", value: "PINTUAN" },
  { label: "赠品订单", value: "GIFT" },
  { label: "积分订单", value: "POINTS" },
  { label: "砍价订单", value: "KANJIA" },
  { label: "抽奖奖品", value: "LOTTERY" },
];

const ORDER_TYPE_OPTIONS = [
  { label: "普通订单", value: "NORMAL" },
  { label: "虚拟订单", value: "VIRTUAL" },
  { label: "电子卡券", value: "E_COUPON" },
  { label: "预约订单", value: "APPOINTMENT" },
];

const PAYMENT_OPTIONS = [
  { label: "微信支付", value: "WECHAT" },
  { label: "支付宝", value: "ALIPAY" },
  { label: "余额支付", value: "WALLET" },
  { label: "线下转账", value: "BANK_TRANSFER" },
];

/** 构造相对今天的时间范围，用于下单时间快捷选择 */
function buildDateRange(daysAgo) {
  const end = new Date();
  end.setHours(23, 59, 59, 0);
  const start = new Date();
  start.setDate(start.getDate() - daysAgo);
  start.setHours(0, 0, 0, 0);
  return [start, end];
}

const dateShortcuts = [
  { text: "今天", value: () => buildDateRange(0) },
  { text: "近7天", value: () => buildDateRange(6) },
  { text: "近30天", value: () => buildDateRange(29) },
];

function emptySearchForm(pageSize = 20) {
  return {
    pageNumber: 1,
    pageSize,
    sort: "createTime",
    order: "desc",
    startDate: "",
    endDate: "",
    orderType: "",
    orderSn: "",
    buyerName: "",
    goodsName: "",
    shipName: "",
    consigneeMobile: "",
    storeName: "",
    orderStatus: "",
    paymentMethod: props.fixedPaymentMethod,
    orderPromotionType: "",
    ...(props.wechatSync ? { wechatSyncStatus: "" } : {}),
  };
}

defineOptions({ name: "orderList" });

const route = useRoute();
const slots = useSlots();
const hasExtraColumns = computed(() => Boolean(slots["extra-columns"]));

const searchFormRef = ref(null);
const tableRef = ref(null);

const loading = ref(true);
const loadError = ref(false);
let listRequestSeq = 0;
let countRequestSeq = 0;
const exporting = ref(false);
const filterExpanded = ref(false);
const pageSizes = ref(PAGE_SIZES);
const promotionOptions = ref(PROMOTION_OPTIONS);
const orderTypeOptions = ref(ORDER_TYPE_OPTIONS);
const paymentOptions = ref(PAYMENT_OPTIONS);
const searchForm = ref(emptySearchForm());
const selectDate = ref(null);
const data = ref([]);
const total = ref(0);
const orderNumData = ref({});
const currentStatus = ref("ALL");
const expandedOrderSns = ref({});

/** 统计折叠区中已填写的筛选条件数量，避免隐藏条件生效却被忽略 */
const activeHiddenFilterCount = computed(() => {
  const f = searchForm.value;
  let count = 0;
  if (f.buyerName) count += 1;
  if (f.storeName) count += 1;
  if (f.shipName) count += 1;
  if (f.consigneeMobile) count += 1;
  if (f.orderPromotionType) count += 1;
  if (f.orderType) count += 1;
  if (f.paymentMethod && !props.fixedPaymentMethod) count += 1;
  return count;
});

/** 判断是否属于特殊促销类型，用于纯文本轻高亮 */
function isSpecialPromotion(promotionType) {
  return Boolean(promotionType && promotionType !== "NORMAL");
}

/** 组装订单头栏纯文本元信息：促销类型 · 订单类型(去重) · 来源渠道 */
function orderHeaderMetaText(row) {
  const parts = [];
  const promotionText = orderPromotionText(row?.orderPromotionType);
  if (promotionText && promotionText !== "—") {
    parts.push(promotionText);
  }
  const typeText = orderTypeText(row?.orderType);
  if (typeText && typeText !== "—" && typeText !== promotionText) {
    parts.push(typeText);
  }
  const clientText = clientTypeText(row?.clientType);
  if (clientText && clientText !== "—") {
    parts.push(clientText);
  }
  return parts.join(" · ") || "—";
}

/** 脱敏展示收货手机号 */
function maskMobile(mobile) {
  const str = String(mobile || "").trim();
  if (/^\d{11}$/.test(str)) {
    return `${str.slice(0, 3)}****${str.slice(7)}`;
  }
  return str;
}

/** 一键复制订单号，兼容无 clipboard API 的场景 */
async function copyOrderSn(sn) {
  if (!sn) return;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(sn);
    } else {
      const input = document.createElement("textarea");
      input.value = sn;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    ElMessage.success("订单号已复制");
  } catch (e) {
    ElMessage.error("复制失败，请手动复制");
  }
}

/** 解析单品已退款金额（元） */
function itemRefundAmount(item) {
  const val = Number(item?.refundPrice);
  return Number.isFinite(val) && val > 0 ? val : 0;
}

/** 解析单品已退货件数 */
function itemReturnQty(item) {
  const val = Number(item?.returnGoodsNumber);
  return Number.isFinite(val) && val > 0 ? val : 0;
}

/** 生成单品售后/退款标签，直接在列表透出异常商品 */
function itemRefundBadge(item) {
  if (!item) return null;
  if (item.isRefund === "REFUNDING") {
    return { text: "退款中", type: "warning" };
  }
  const refundAmt = itemRefundAmount(item);
  const returnQty = itemReturnQty(item);
  if (returnQty > 0 && refundAmt > 0) {
    return { text: `已退 ${returnQty} 件 · ¥${unitPrice(refundAmt)}`, type: "danger" };
  }
  if (refundAmt > 0) {
    return { text: `已退 ¥${unitPrice(refundAmt)}`, type: "danger" };
  }
  if (returnQty > 0) {
    return { text: `已退 ${returnQty} 件`, type: "danger" };
  }
  if (item.afterSaleStatus === "ALREADY_APPLIED" || item.afterSaleStatus === "PART_AFTER_SALE") {
    return { text: "售后中", type: "warning" };
  }
  return null;
}

/** 汇总整笔订单的已退款总金额（元） */
function orderRefundTotal(row) {
  const sum = orderGoods(row).reduce((acc, item) => acc + itemRefundAmount(item), 0);
  return Math.round(sum * 100) / 100;
}

/** 生成订单级退款状态辅助标签（全额退款 / 部分退款 / 退款中） */
function orderRefundSummaryTag(row) {
  const items = orderGoods(row);
  if (items.some((item) => item?.isRefund === "REFUNDING")) {
    return { text: "退款中", type: "warning" };
  }
  const refundTotal = orderRefundTotal(row);
  if (refundTotal <= 0) {
    return null;
  }
  const flowPrice = Number(row?.flowPrice) || 0;
  if (flowPrice > 0 && refundTotal >= flowPrice - 0.005) {
    return { text: "全额退款", type: "danger" };
  }
  return { text: "部分退款", type: "warning" };
}

/** 判断指定订单的商品列表是否处于展开状态 */
function isOrderGoodsExpanded(sn) {
  return Boolean(sn && expandedOrderSns.value[sn]);
}

/** 切换多商品订单的展开/收起状态 */
function toggleOrderGoods(sn) {
  if (!sn) return;
  expandedOrderSns.value = {
    ...expandedOrderSns.value,
    [sn]: !expandedOrderSns.value[sn],
  };
}

/** 默认按视图阈值展示前 limit 项商品避免行高失控，展开后展示全部商品 */
function visibleOrderGoods(row, limit = 3) {
  const goods = orderGoods(row);
  if (goods.length <= limit || isOrderGoodsExpanded(row?.sn)) {
    return goods;
  }
  return goods.slice(0, limit);
}

/** 计算订单商品总件数 */
function orderTotalCount(row) {
  return orderGoods(row).reduce((sum, item) => sum + (Number(item?.num) || 0), 0);
}

function applyRouteQuery() {
  const q = route.query;
  if (!q) return;
  if (q.orderSn) searchForm.value.orderSn = String(q.orderSn);
  if (q.buyerName) {
    searchForm.value.buyerName = String(q.buyerName);
    filterExpanded.value = true;
  }
  if (q.goodsName) searchForm.value.goodsName = String(q.goodsName);
  if (q.storeName) {
    searchForm.value.storeName = String(q.storeName);
    filterExpanded.value = true;
  }
  if (q.orderType) {
    searchForm.value.orderType = String(q.orderType);
    filterExpanded.value = true;
  }
  if (q.orderStatus) {
    searchForm.value.orderStatus = String(q.orderStatus);
    currentStatus.value = String(q.orderStatus);
  }
  if (q.startDate && q.endDate) {
    searchForm.value.startDate = String(q.startDate);
    searchForm.value.endDate = String(q.endDate);
    selectDate.value = [String(q.startDate), String(q.endDate)];
  }
}

const orderStatusWithCount = computed(() => {
  const count = (value) => (value ? `(${value})` : "");
  return [
    { title: "全部", value: "ALL" },
    { title: `未付款${count(orderNumData.value.waitPayNum)}`, value: "UNPAID" },
    { title: `已付款${count(orderNumData.value.waitDeliveryNum)}`, value: "PAID" },
    { title: `待发货${count(orderNumData.value.waitShipNum)}`, value: "UNDELIVERED" },
    { title: `部分发货${count(orderNumData.value.partsDeliveredNumNum)}`, value: "PARTS_DELIVERED" },
    { title: `待收货${count(orderNumData.value.deliveredNum)}`, value: "DELIVERED" },
    { title: `待核验${count(orderNumData.value.waitCheckNum)}`, value: "TAKE" },
    { title: `待自提${count(orderNumData.value.waitSelfPickNum)}`, value: "STAY_PICKED_UP" },
    { title: `已完成${count(orderNumData.value.finishNum)}`, value: "COMPLETED" },
    { title: `已关闭${count(orderNumData.value.closeNum)}`, value: "CANCELLED" },
  ];
});

function onStatusTabClick(tab) {
  orderStatusClick(tab.paneName);
}
function orderGoods(row) {
  const items = row && row.orderItems;
  return items && items.length ? items : [];
}
function clientTypeText(v) {
  const map = { H5: "移动端", PC: "PC端", WECHAT_MP: "小程序端", APP: "移动应用端", UNKNOWN: "未知来源" };
  return map[v] || v || "—";
}
function orderTypeText(v) {
  const found = ORDER_TYPE_OPTIONS.find((item) => item.value === v);
  return found ? found.label : v || "—";
}
function orderPromotionText(v) {
  const found = PROMOTION_OPTIONS.find((item) => item.value === v);
  return found ? found.label : v || "—";
}
function deliveryMethodText(v) {
  const map = {
    SELF_PICK_UP: "到店自提",
    LOCAL_TOWN_DELIVERY: "同城配送",
    LOGISTICS: "快递发货",
    VIRTUAL: "虚拟发货",
  };
  return map[v] || v || "—";
}
function paymentMethodText(v) {
  const map = {
    NOT_ACTUALLY_PAID: "—",
    WECHAT: "微信支付",
    ALIPAY: "支付宝",
    WALLET: "余额支付",
    BANK_TRANSFER: "线下转账",
  };
  return map[v] || v || "—";
}
function orderStatusText(v) {
  const map = {
    UNPAID: "未付款",
    PAID: "已付款",
    UNDELIVERED: "待发货",
    STAY_PICKED_UP: "待自提",
    PARTS_DELIVERED: "部分发货",
    DELIVERED: "已发货",
    COMPLETED: "已完成",
    TAKE: "待核验",
    CANCELLED: "已关闭",
  };
  return map[v] || v || "—";
}
function orderStatusTagType(v) {
  const map = {
    UNPAID: "danger",
    PAID: "primary",
    UNDELIVERED: "info",
    STAY_PICKED_UP: "info",
    PARTS_DELIVERED: "warning",
    DELIVERED: "warning",
    COMPLETED: "success",
    TAKE: "warning",
    CANCELLED: "danger",
  };
  return map[v] || "info";
}
function init() {
  getDataList();
  getOrderNumData();
}
function changePage(v) {
  searchForm.value.pageNumber = v;
  getDataList();
}
function changePageSize(v) {
  searchForm.value.pageNumber = 1;
  searchForm.value.pageSize = v;
  getDataList();
}
function handleSearch() {
  searchForm.value.pageNumber = 1;
  getDataList();
  getOrderNumData();
}
function handleReset() {
  const pageSize = searchForm.value.pageSize;
  searchForm.value = emptySearchForm(pageSize);
  selectDate.value = null;
  currentStatus.value = "ALL";
  init();
}
function selectDateRange(v) {
  if (v && v.length === 2) {
    searchForm.value.startDate = v[0];
    searchForm.value.endDate = v[1];
  } else {
    searchForm.value.startDate = "";
    searchForm.value.endDate = "";
  }
}
function countParams() {
  const params = listParams();
  delete params.orderStatus;
  delete params.pageNumber;
  delete params.pageSize;
  delete params.sort;
  delete params.order;
  return params;
}
function listParams() {
  const params = { ...searchForm.value };
  if (props.fixedClientType) params.clientType = props.fixedClientType;
  if (props.fixedPaymentMethod) params.paymentMethod = props.fixedPaymentMethod;
  return params;
}
function getDataList() {
  const requestId = ++listRequestSeq;
  loading.value = true;
  loadError.value = false;
  const fetchList = props.wechatSync ? API_Order.getWechatOrderList : API_Order.getOrderList;
  fetchList(listParams())
    .then((res) => {
      if (requestId !== listRequestSeq) return;
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
      } else {
        throw new Error("订单查询失败");
      }
    })
    .catch(() => {
      if (requestId !== listRequestSeq) return;
      data.value = [];
      total.value = 0;
      loadError.value = true;
    })
    .finally(() => {
      if (requestId === listRequestSeq) loading.value = false;
    });
}
function detail(v) {
  customRouterPush({
    name: "order-detail",
    query: { sn: v.sn },
  });
}
async function exportOrder() {
  if (!props.allowExport) return;
  if (!searchForm.value.startDate || !searchForm.value.endDate) {
    try {
      await ElMessageBox.confirm(
        "未选择下单时间，将按当前筛选条件导出全部匹配订单。",
        "导出订单",
        { type: "warning", confirmButtonText: "继续导出", cancelButtonText: "取消" }
      );
    } catch (e) {
      return;
    }
  }
  exporting.value = true;
  API_Order.exportOrder(listParams())
    .then((res) => {
      const blob = new Blob([res], {
        type: "application/vnd.ms-excel;charset=utf-8",
      });
      const link = document.createElement("a");
      link.download = "订单列表.xlsx";
      link.style.display = "none";
      link.href = URL.createObjectURL(blob);
      document.body.appendChild(link);
      link.click();
      URL.revokeObjectURL(link.href);
      document.body.removeChild(link);
    })
    .catch(() => {
      ElMessage.error("导出失败");
    })
    .finally(() => {
      exporting.value = false;
    });
}
function orderStatusClick(name) {
  if (name === "ALL" || name === "" || name === undefined) {
    searchForm.value.orderStatus = "";
    currentStatus.value = "ALL";
  } else {
    searchForm.value.orderStatus = name;
    currentStatus.value = name;
  }
  searchForm.value.pageNumber = 1;
  getDataList();
}
function getOrderNumData() {
  const requestId = ++countRequestSeq;
  const fetchCount = props.wechatSync ? API_Order.getWechatOrderNum : API_Order.getOrderNum;
  fetchCount(countParams())
    .then((res) => {
      if (requestId !== countRequestSeq) return;
      if (res.success) {
        orderNumData.value = res.result;
      } else {
        orderNumData.value = {};
      }
    })
    .catch(() => {
      if (requestId === countRequestSeq) orderNumData.value = {};
    });
}

watch(
  () => route.query,
  (newQuery) => {
    if (newQuery && Object.keys(newQuery).length > 0) {
      applyRouteQuery();
      searchForm.value.pageNumber = 1;
      init();
    }
  }
);

// 补报完成后刷新当前筛选和页码，不清空运营人员已选条件。
defineExpose({ reload: init });

onMounted(() => {
  try {
    sessionStorage.removeItem("manager-order-list-query");
  } catch (e) {
    // ignore
  }
  applyRouteQuery();
  init();
});
</script>

<style lang="scss" scoped>
.search-card :deep(.el-card__body) {
  padding: 14px 18px;
}

.order-search-form {
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 16px;
  align-items: start;

  > :deep(.el-form-item) {
    display: flex;
    width: auto;
    min-width: 0;
    margin: 6px 0 !important;
  }

  :deep(.el-form-item__content) {
    flex: 1;
    min-width: 0;
  }

  :deep(.el-input),
  :deep(.el-select),
  :deep(.el-date-editor) {
    width: 100% !important;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }
}

.order-search-action {
  grid-column: -2 / -1;
}

.order-search-action :deep(.el-form-item__content) {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
}

.filter-toggle-btn {
  padding: 0 4px;
  font-weight: 400;
}

.toggle-icon {
  margin-left: 3px;
}

.order-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 6px;
}

.export {
  margin: 0;
}

/* ==================== 父子分组卡片表 ==================== */
.order-board {
  width: 100%;
  overflow-x: auto;
}

.order-board-inner {
  min-width: 980px;
}

.order-board-header {
  display: flex;
  align-items: center;
  height: 40px;
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  color: #606266;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 12px;

  > div {
    padding: 0 14px;
    box-sizing: border-box;
  }
}

.col-goods {
  flex: 1;
  min-width: 300px;
}

.col-price {
  width: 120px;
  flex: none;
  text-align: right;
}

.col-buyer {
  width: 204px;
  flex: none;
}

.col-amount {
  width: 158px;
  flex: none;
  text-align: right;
}

.col-status {
  width: 118px;
  flex: none;
  text-align: center;
}

.col-action {
  width: 104px;
  flex: none;
  text-align: center;
}

.order-card-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-card {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  background: #ffffff;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: #c6e2ff;
    box-shadow: 0 2px 10px rgba(64, 158, 255, 0.08);
  }
}

.order-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: #f8fafc;
  border-bottom: 1px solid #ebeef5;
  flex-wrap: wrap;
}

.order-head-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  min-width: 0;
}

.order-sn-group {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.order-head-label {
  font-size: 12px;
  color: #909399;
}

.order-sn-link {
  border: 0;
  padding: 0;
  background: transparent;
  color: #303133;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: #409eff;
  }
}

.copy-text-btn {
  border: 0;
  padding: 0;
  margin-left: 2px;
  background: transparent;
  color: #409eff;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.head-divider {
  width: 1px;
  height: 12px;
  background: #dcdfe6;
}

.order-head-time {
  font-size: 12px;
  color: #606266;
}

.order-head-meta {
  font-size: 12px;
  color: #606266;
}

.order-type-text.is-accent {
  color: #d97706;
  font-weight: 500;
}

.order-head-right {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex: none;
}

.remark-text {
  color: #d97706;
  font-size: 12px;
  font-weight: 500;
  cursor: default;
}

.store-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #606266;
  font-size: 12px;
  font-weight: 500;
}

.store-icon {
  color: #909399;
  font-size: 14px;
}

.order-card-body {
  display: flex;
  align-items: stretch;
}

.order-items-col {
  flex: 1;
  min-width: 420px;
  display: flex;
  flex-direction: column;
}

.order-sku-row {
  display: flex;
  align-items: flex-start;

  & + .order-sku-row {
    border-top: 1px solid #f2f3f5;
  }
}

.sku-main {
  flex: 1;
  min-width: 300px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  box-sizing: border-box;
}

.sku-thumb {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #f0f2f5;
  background: #f5f7fa;
  flex: none;
}

.sku-thumb-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c0c4cc;
  font-size: 12px;
}

.sku-info {
  flex: 1;
  min-width: 0;
}

.sku-name {
  color: #303133;
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sku-specs {
  margin-top: 4px;
  color: #909399;
  font-size: 12px;
  line-height: 17px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sku-refund-text {
  margin-top: 4px;
  font-size: 12px;
  line-height: 17px;
  font-weight: 500;

  &.is-danger {
    color: #f56c6c;
  }

  &.is-warning {
    color: #e6a23c;
  }
}

.sku-price-qty {
  width: 120px;
  flex: none;
  padding: 12px 14px;
  box-sizing: border-box;
  text-align: right;
}

.sku-unit-price {
  color: #303133;
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
}

.sku-qty {
  margin-top: 3px;
  color: #909399;
  font-size: 12px;
  line-height: 17px;
}

.sku-expand-row {
  padding: 8px 14px;
  border-top: 1px dashed #ebeef5;
  background: #fafcff;
}

.order-sku-empty {
  padding: 20px 14px;
  color: #909399;
  font-size: 13px;
}

.summary-col {
  border-left: 1px solid #f0f2f5;
  padding: 14px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.summary-col-right {
  align-items: flex-end;
}

.summary-col-center {
  align-items: center;
}

.buyer-name {
  color: #303133;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  word-break: break-all;
}

.summary-sub {
  color: #909399;
  font-size: 12px;
  line-height: 17px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.consignee-line {
  margin-top: 4px;
  padding-top: 5px;
  border-top: 1px dashed #ebeef5;
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-size: 12px;
  line-height: 17px;
  color: #606266;
}

.consignee-label {
  flex: none;
  color: #909399;
}

.consignee-val {
  min-width: 0;
  word-break: break-all;
}

.order-amount {
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
}

.order-refund-hint {
  font-size: 12px;
  line-height: 17px;
  color: #f56c6c;
  font-weight: 500;
}

.order-status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: #303133;

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex: none;
    background: #909399;
  }

  &.is-success {
    color: #303133;
    .status-dot {
      background: #67c23a;
    }
  }

  &.is-primary {
    color: #303133;
    .status-dot {
      background: #409eff;
    }
  }

  &.is-warning {
    color: #303133;
    .status-dot {
      background: #e6a23c;
    }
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

.status-sub-text {
  margin-top: 3px;
  font-size: 12px;
  line-height: 17px;

  &.is-danger {
    color: #f56c6c;
  }

  &.is-warning {
    color: #e6a23c;
  }
}

.card-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.order-empty {
  padding: 40px 0;
  border: 1px dashed #ebeef5;
  border-radius: 8px;
}

/* ==================== 兼容表格视图 ==================== */
.table-sn-line {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.order-meta-text {
  color: #606266;
  font-size: 12px;
  line-height: 18px;
}

.order-money-stack {
  align-items: flex-end;
}

.goods-cell {
  display: flex;
  flex-direction: column;
}

.goods-toggle-btn {
  align-self: flex-start;
  padding: 0;
  border: 0;
  background: transparent;
  color: #409eff;
  font-size: 12px;
  line-height: 1.5;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.goods-line {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 0;
}

.goods-line + .goods-line {
  border-top: 1px solid #f2f3f5;
}

.goods-img {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  background: #f5f7fa;
  flex: none;
}

.goods-text {
  min-width: 0;
}

.goods-name {
  line-height: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.goods-meta {
  margin-top: 2px;
  color: #606266;
  font-size: 12px;
  line-height: 18px;
  display: flex;
  gap: 8px;
}
</style>
