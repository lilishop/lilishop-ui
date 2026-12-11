<template>
  <div class="wrapper">
    <card
      v-if="homePage"
      _Title="我的订单"
      :_Size="16"
      :_Tabs="changeWay"
      @_Change="change"
      _More="全部订单"
      _Src="/home/MyOrder"
    ></card>

    <UserCenterLayout
      v-if="!homePage"
      :tabs="changeWay"
      :active-tab="activeOrderTab"
      @tab-change="change"
    >
      <template #extra>
        <div class="order-search">
          <el-input
            v-model="params.keywords"
            size="large"
            clearable
            aria-label="输入订单号或商品名称搜索"
            placeholder="输入订单号或商品名称搜索"
            @keyup.enter="handleSearch"
            @clear="handleSearch"
          />
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </div>
      </template>

      <el-skeleton v-if="spinShow" :rows="5" animated />
      <el-empty v-else-if="queryFailed" description="加载失败，请重试">
        <el-button type="primary" @click="getList">重新加载</el-button>
      </el-empty>
      <empty v-else-if="orderList.length === 0" />
      <div v-else class="order-content">
        <div class="order-cols">
          <span>订单详情</span>
          <span>订单金额</span>
          <span>操作</span>
        </div>
        <div
          v-for="(order, orderIndex) in orderList"
          :key="order.sn || order.serviceSn || orderIndex"
          class="order-card"
        >
          <div class="order-header">
            <div v-if="order.isAfterSale" class="order-sn">
              <span class="order-time">{{ order.createTime }}</span>
              <span class="order-code">售后单号 {{ order.serviceSn }}</span>
              <button type="button" class="order-store" @click="shopPage(order.storeId)">
                {{ order.storeName }}
              </button>
            </div>
            <div v-else class="order-sn">
              <span class="order-time">{{ order.createTime }}</span>
              <span class="order-code">订单号 {{ order.sn }}</span>
              <button type="button" class="order-store" @click="shopPage(order.storeId)">
                {{ order.storeName }}
              </button>
            </div>
            <div
              class="order-status"
              :class="statusToneClass(order.isAfterSale ? order.serviceStatus : order.orderStatus)"
            >
              {{ order.isAfterSale ? filterAfterSaleStatus(order.serviceStatus) : filterOrderStatus(order.orderStatus) }}
            </div>
          </div>

          <div class="order-body">
            <div class="col-detail">
              <div
                v-for="(goods, goodsIndex) in order.orderItems"
                :key="goods.sn || goods.skuId || goodsIndex"
                class="goods-item"
              >
                <button
                  type="button"
                  class="goods-thumb"
                  :aria-label="'查看商品 ' + (goods.name || '')"
                  @click="goodsDetail(goods.skuId, goods.goodsId)"
                >
                  <img
                    :src="goods.image"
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
                    @click="goodsDetail(goods.skuId, goods.goodsId)"
                  >
                    <span v-if="isGiftItem(goods)" class="gift-mark">赠品</span>
                    {{ goods.name }}
                  </button>
                  <div v-if="goods.specs" class="goods-specs">{{ goods.specs }}</div>
                  <div v-if="canShowRefundTag(order, goods)" class="goods-refund">
                    {{ refundStatusDetail(goods) }}
                  </div>
                </div>
                <div class="goods-qty-price">
                  <div v-if="hasGoodsPrice(goods)" class="goods-unit-price">
                    ¥{{ $filters.unitPrice(goods.goodsPrice) }}
                  </div>
                  <div class="goods-num">× {{ goods.num }}</div>
                </div>
              </div>
            </div>

            <div class="col-amount">
              <div class="order-amount">¥{{ $filters.unitPrice(order.flowPrice) }}</div>
              <div v-if="paymentLabel(order)" class="pay-method">{{ paymentLabel(order) }}</div>
              <div v-if="orderTotalRefund(order) > 0" class="order-refund-sum">
                已退 ¥{{ $filters.unitPrice(orderTotalRefund(order)) }}
              </div>
            </div>

            <div class="col-ops">
              <template v-if="order.isAfterSale">
                <el-button link type="primary" @click="goAfterSaleDetail(order.serviceSn)">售后详情</el-button>
              </template>
              <template v-else>
                <el-button
                  v-if="order.allowOperationVO && order.allowOperationVO.pay"
                  type="primary"
                  size="small"
                  @click="goPay(order.sn)"
                >
                  去支付
                </el-button>
                <el-button
                  v-if="order.allowOperationVO && order.allowOperationVO.rog"
                  type="primary"
                  size="small"
                  @click="received(order.sn)"
                >
                  确认收货
                </el-button>
                <button type="button" class="op-link is-primary" @click="orderDetail(order.sn)">
                  订单详情
                </button>
                <button
                  v-if="order.allowOperationVO && order.allowOperationVO.cancel"
                  type="button"
                  class="op-link"
                  @click="handleCancelOrder(order.sn)"
                >
                  取消订单
                </button>
              </template>
            </div>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div v-if="total > 0" class="page-size">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePageNum"
          @size-change="changePageSize"
        ></el-pagination>
      </div>
    </UserCenterLayout>

    <!-- 个人中心嵌入模式 -->
    <template v-if="homePage">
      <el-skeleton v-if="spinShow" :rows="5" animated />
      <el-empty v-else-if="queryFailed" description="加载失败，请重试">
        <el-button type="primary" @click="getList">重新加载</el-button>
      </el-empty>
      <empty v-else-if="orderList.length === 0" />
      <div v-else class="order-content">
        <div class="order-cols">
          <span>订单详情</span>
          <span>订单金额</span>
          <span>操作</span>
        </div>
        <div
          v-for="(order, orderIndex) in orderList"
          :key="order.sn || order.serviceSn || orderIndex"
          class="order-card"
        >
          <div class="order-header">
            <div v-if="order.isAfterSale" class="order-sn">
              <span class="order-time">{{ order.createTime }}</span>
              <span class="order-code">售后单号 {{ order.serviceSn }}</span>
              <button type="button" class="order-store" @click="shopPage(order.storeId)">
                {{ order.storeName }}
              </button>
            </div>
            <div v-else class="order-sn">
              <span class="order-time">{{ order.createTime }}</span>
              <span class="order-code">订单号 {{ order.sn }}</span>
              <button type="button" class="order-store" @click="shopPage(order.storeId)">
                {{ order.storeName }}
              </button>
            </div>
            <div
              class="order-status"
              :class="statusToneClass(order.isAfterSale ? order.serviceStatus : order.orderStatus)"
            >
              {{ order.isAfterSale ? filterAfterSaleStatus(order.serviceStatus) : filterOrderStatus(order.orderStatus) }}
            </div>
          </div>
          <div class="order-body">
            <div class="col-detail">
              <div
                v-for="(goods, goodsIndex) in order.orderItems"
                :key="goods.sn || goods.skuId || goodsIndex"
                class="goods-item"
              >
                <button
                  type="button"
                  class="goods-thumb"
                  :aria-label="'查看商品 ' + (goods.name || '')"
                  @click="goodsDetail(goods.skuId, goods.goodsId)"
                >
                  <img
                    :src="goods.image"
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
                    @click="goodsDetail(goods.skuId, goods.goodsId)"
                  >
                    <span v-if="isGiftItem(goods)" class="gift-mark">赠品</span>
                    {{ goods.name }}
                  </button>
                  <div v-if="goods.specs" class="goods-specs">{{ goods.specs }}</div>
                  <div v-if="canShowRefundTag(order, goods)" class="goods-refund">
                    {{ refundStatusDetail(goods) }}
                  </div>
                </div>
                <div class="goods-qty-price">
                  <div v-if="hasGoodsPrice(goods)" class="goods-unit-price">
                    ¥{{ $filters.unitPrice(goods.goodsPrice) }}
                  </div>
                  <div class="goods-num">× {{ goods.num }}</div>
                </div>
              </div>
            </div>
            <div class="col-amount">
              <div class="order-amount">¥{{ $filters.unitPrice(order.flowPrice) }}</div>
              <div v-if="paymentLabel(order)" class="pay-method">{{ paymentLabel(order) }}</div>
              <div v-if="orderTotalRefund(order) > 0" class="order-refund-sum">
                已退 ¥{{ $filters.unitPrice(orderTotalRefund(order)) }}
              </div>
            </div>
            <div class="col-ops">
              <template v-if="order.isAfterSale">
                <el-button link type="primary" @click="goAfterSaleDetail(order.serviceSn)">售后详情</el-button>
              </template>
              <template v-else>
                <el-button
                  v-if="order.allowOperationVO && order.allowOperationVO.pay"
                  type="primary"
                  size="small"
                  @click="goPay(order.sn)"
                >
                  去支付
                </el-button>
                <el-button
                  v-if="order.allowOperationVO && order.allowOperationVO.rog"
                  type="primary"
                  size="small"
                  @click="received(order.sn)"
                >
                  确认收货
                </el-button>
                <button type="button" class="op-link is-primary" @click="orderDetail(order.sn)">
                  订单详情
                </button>
                <button
                  v-if="order.allowOperationVO && order.allowOperationVO.cancel"
                  type="button"
                  class="op-link"
                  @click="handleCancelOrder(order.sn)"
                >
                  取消订单
                </button>
              </template>
            </div>
          </div>
        </div>
      </div>
    </template>

    <el-dialog v-model="cancelAvail" title="请选择取消订单原因" width="460px">
      <el-alert
        v-if="cancelIsPickup"
        title="此订单使用提货卡兑换，取消不退还提货权益，无法再次兑换。"
        type="warning"
        :closable="false"
        style="margin-bottom: 16px"
      />
      <el-radio-group v-model="cancelParams.reason" class="cancel-reason-list">
        <el-radio v-for="item in cancelReason" :key="item.id" :label="item.reason">
          {{ item.reason }}
        </el-radio>
      </el-radio-group>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAvail = false">取消</el-button>
          <el-button type="primary" @click="sureCancel">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { catchHandledRequestError } from "@/utils/requestError";
import { onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { getOrderList, sureReceived, cancelOrder } from "@/api/order";
import { afterSaleReason } from "@/api/member";
import { orderStatusList, afterSaleStatusList } from "../enumeration.js";

defineOptions({ name: "MyOrder" });

const props = defineProps({
  homePage: {
    type: Boolean,
    default: false,
  },
});

const route = useRoute();
const router = useRouter();

const orderList = ref([]);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  keywords: "",
  tag: "ALL",
});
const cancelParams = reactive({
  orderSn: "",
  reason: "",
});
const changeWay = ref(["全部", "待付款", "待发货", "待收货/使用"]);
const activeOrderTab = ref(0);
const total = ref(0);
const queryFailed = ref(false);
let listRequestVersion = 0;
const spinShow = ref(false);
const cancelIsPickup = ref(false);
const cancelAvail = ref(false);
const cancelReason = ref([]);

/**
 * 判断商品行是否为赠品
 * @param {object} goods 子订单商品项
 * @returns {boolean} 是否赠品
 */
function isGiftItem(goods) {
  if (!goods) return false;
  return goods.promotionType === "GIFT" || (Number(goods.flowPrice) === 0 && goods.promotionType === "GIFT");
}

/**
 * 判断商品项是否具备有效单价字段
 * @param {object} goods 子订单商品项
 * @returns {boolean} 是否可展示单价
 */
function hasGoodsPrice(goods) {
  return goods && goods.goodsPrice !== undefined && goods.goodsPrice !== null && goods.goodsPrice !== "";
}

/**
 * 映射子订单退款状态中文文案
 * @param {string} status 退款状态码
 * @returns {string} 中文文案
 */
function refundPriceList(status) {
  switch (status) {
    case "ALL_REFUND":
      return "已全部退款";
    case "PART_REFUND":
      return "已部分退款";
    case "NO_REFUND":
      return "";
    case "REFUNDING":
      return "退款处理中";
    default:
      return "";
  }
}

/**
 * 判断是否展示商品退款说明，未支付订单不展示
 * @param {object} order 订单对象
 * @param {object} goods 子订单商品项
 * @returns {boolean} 是否展示
 */
function canShowRefundTag(order, goods) {
  if (!order || order.payStatus !== "PAID") return false;
  return !!refundPriceList(goods?.isRefund);
}

/**
 * 组装商品行退款说明文本，含已退金额时补充展示
 * @param {object} goods 子订单商品项
 * @returns {string} 退款说明
 */
function refundStatusDetail(goods) {
  const label = refundPriceList(goods?.isRefund);
  if (!label) return "";
  const refunded = Number(goods?.refundPrice) || 0;
  if (refunded > 0) {
    return `${label} · 已退 ¥${refunded.toFixed(2)}`;
  }
  return label;
}

/**
 * 汇总订单下各子订单累计已退金额
 * @param {object} order 订单对象
 * @returns {number} 累计已退金额（元）
 */
function orderTotalRefund(order) {
  if (!order || order.payStatus !== "PAID" || !Array.isArray(order.orderItems)) return 0;
  return order.orderItems.reduce((sum, item) => sum + (Number(item?.refundPrice) || 0), 0);
}

/**
 * 新窗口打开商品详情页
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/**
 * 返回页签对应的查询 tag 列表
 * @returns {string[]} 状态标签数组
 */
function orderTags() {
  return ["ALL", "WAIT_PAY", "WAIT_SHIP", "WAIT_USE"];
}

/**
 * 根据路由 query.tag 同步当前激活页签
 */
function applyRouteTag() {
  const tags = orderTags();
  const tag = route.query.tag;
  const index = tags.indexOf(tag);
  activeOrderTab.value = index > -1 ? index : 0;
  params.tag = tags[activeOrderTab.value];
  params.pageNumber = 1;
}

/**
 * 触发关键词搜索并重置到第一页
 */
function handleSearch() {
  params.pageNumber = 1;
  getList();
}

/**
 * 切换订单状态页签
 * @param {number} index 目标页签下标
 */
function change(index) {
  activeOrderTab.value = index;
  params.pageNumber = 1;
  delete params.commentStatus;
  const tags = orderTags();
  params.tag = tags[index] || "ALL";
  const query = { ...route.query };
  if (index === 0) delete query.tag;
  else query.tag = params.tag;
  const current = route.query.tag || "ALL";
  if (current !== params.tag) {
    router.replace({ name: "MyOrder", query });
  }
  getList();
}

/**
 * 跳转至店铺首页
 * @param {string} id 店铺编号
 */
function shopPage(id) {
  router.push({
    path: "/merchant",
    query: { id },
  });
}

/**
 * 跳转至订单详情
 * @param {string} sn 订单编号
 */
function orderDetail(sn) {
  router.push({ name: "OrderDetail", query: { sn } });
}

/**
 * 跳转至售后详情
 * @param {string} sn 售后单号
 */
function goAfterSaleDetail(sn) {
  router.push({ name: "AfterSaleDetail", query: { sn } });
}

/**
 * 买家确认收货
 * @param {string} sn 订单编号
 */
function received(sn) {
  sureReceived(sn).then((res) => {
    if (res.success) {
      Message.success("确认收货成功");
      getList();
    }
  });
}

/**
 * 跳转至收银台支付
 * @param {string} sn 订单编号
 */
function goPay(sn) {
  router.push({ path: "/payment", query: { orderType: "ORDER", sn } });
}

/**
 * 拉取订单分页数据，利用请求版本号防止旧请求覆盖最新结果
 */
function getList() {
  const version = ++listRequestVersion;
  queryFailed.value = false;
  spinShow.value = true;
  const _params = JSON.parse(JSON.stringify(params));
  if (_params.orderStatus === "ALL") {
    delete _params.orderStatus;
  }
  getOrderList(_params)
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success) {
        orderList.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .catch((error) => {
      if (version !== listRequestVersion) {
        catchHandledRequestError(error);
        return;
      }
      queryFailed.value = true;
      orderList.value = [];
      total.value = 0;
      catchHandledRequestError(error);
    })
    .finally(() => {
      if (version === listRequestVersion) spinShow.value = false;
    });
}

/**
 * 翻页回调
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  getList();
}

/**
 * 修改每页条数回调
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

/**
 * 打开取消订单弹窗并拉取取消原因列表
 * @param {string} sn 订单编号
 */
function handleCancelOrder(sn) {
  cancelIsPickup.value = !!orderList.value.find((order) => order.sn === sn)?.pickupCardId;
  cancelParams.orderSn = sn;
  afterSaleReason("CANCEL").then((res) => {
    if (res.success) {
      cancelReason.value = res.result;
      cancelAvail.value = true;
      cancelParams.reason = cancelReason.value[0]?.reason || "";
    }
  });
}

/**
 * 确认提交取消订单
 */
function sureCancel() {
  cancelOrder(cancelParams).then((res) => {
    if (res.success) {
      Message.success("取消订单成功");
      getList();
      cancelAvail.value = false;
    }
  });
}

/**
 * 订单状态码转中文
 * @param {string} status 订单状态码
 * @returns {string} 中文状态
 */
function filterOrderStatus(status) {
  const ob = orderStatusList.find((e) => e.status === status);
  return ob ? ob.name : status;
}

/**
 * 售后状态码转中文
 * @param {string} status 售后状态码
 * @returns {string} 中文状态
 */
function filterAfterSaleStatus(status) {
  const ob = afterSaleStatusList.find((e) => e.status === status);
  return ob ? ob.name : status;
}

/**
 * 根据订单或售后状态返回语义色调类名
 * @param {string} status 状态码
 * @returns {string} 样式类名
 */
function statusToneClass(status) {
  if (status === "COMPLETED" || status === "COMPLETE") return "is-success";
  if (status === "CANCELLED" || status === "CANCEL" || status === "BUYER_CANCEL") return "is-muted";
  if (status === "UNPAID" || status === "WAIT_PAY" || status === "REFUSE" || status === "SELLER_TERMINATION") {
    return "is-danger";
  }
  return "is-progress";
}

/**
 * 返回订单支付方式展示文案
 * @param {object} order 订单对象
 * @returns {string} 支付方式文案
 */
function paymentLabel(order) {
  const map = {
    WECHAT: "微信支付",
    ALIPAY: "支付宝",
    WALLET: "余额支付",
    BANK_TRANSFER: "线下转账",
  };
  if (order.paymentMethod && map[order.paymentMethod]) {
    return map[order.paymentMethod];
  }
  if (order.orderStatus === "CANCELLED") {
    return "";
  }
  if (isUnpaid(order)) {
    return "待支付";
  }
  return "";
}

/**
 * 判断订单是否处于未支付且未关闭状态
 * @param {object} order 订单对象
 * @returns {boolean} 是否待支付
 */
function isUnpaid(order) {
  return (order.payStatus === "UNPAID" || order.orderStatus === "UNPAID") && order.orderStatus !== "CANCELLED";
}

watch(
  () => route.query.tag,
  () => {
    if (props.homePage || route.name !== "MyOrder") return;
    const next = route.query.tag || "ALL";
    if (params.tag === next) return;
    applyRouteTag();
    getList();
  }
);

onMounted(() => {
  if (props.homePage) params.pageSize = 5;
  if (!props.homePage) applyRouteTag();
  getList();
});
</script>

<style scoped lang="scss">
.wrapper {
  margin-bottom: 32px;
}

.order-search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 340px;

  :deep(.el-input) {
    flex: 1;
  }

  :deep(.el-input__wrapper) {
    border-radius: 6px;
  }

  :deep(.el-button) {
    border-radius: 6px;
  }
}

.order-content {
  --order-cols: minmax(0, 1fr) 136px 112px;
  --order-gap: 16px;
  padding-top: 16px;
}

.page-size {
  margin: 20px 0 8px;
  display: flex;
  justify-content: flex-end;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

.order-cols {
  display: grid;
  grid-template-columns: var(--order-cols);
  column-gap: var(--order-gap);
  align-items: center;
  padding: 10px 18px;
  margin-bottom: 12px;
  border-radius: 8px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;

  span:nth-child(n + 2) {
    text-align: center;
  }
}

.order-card {
  border: 1px solid #ebedf0;
  border-radius: 10px;
  margin-bottom: 14px;
  background: #fff;
  overflow: hidden;
  transition: border-color 0.18s ease;

  &:hover {
    border-color: #d8dde6;
  }

  .order-header {
    display: grid;
    grid-template-columns: var(--order-cols);
    column-gap: var(--order-gap);
    align-items: center;
    padding: 11px 18px;
    background: #fafbfc;
    border-bottom: 1px solid #eef0f3;
  }

  .order-sn {
    grid-column: 1 / 3;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 18px;
    min-width: 0;
    font-size: 13px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
  }

  .order-time {
    color: #6b7280;
  }

  .order-code {
    color: #14171f;
  }

  .order-store {
    border: none;
    background: transparent;
    padding: 0;
    font: inherit;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #5a606c;
    cursor: pointer;
    border-radius: 3px;
    transition: color 0.18s ease;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }

  .order-status {
    grid-column: 3;
    min-width: 0;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;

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
      color: #8c929f;
    }
  }

  .order-body {
    display: grid;
    grid-template-columns: var(--order-cols);
    column-gap: var(--order-gap);
    align-items: center;
    padding: 16px 18px;
  }

  .goods-item {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr) 92px;
    column-gap: 12px;
    align-items: start;
    width: 100%;
    min-width: 0;

    & + .goods-item {
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px solid #f2f4f7;
    }
  }

  .goods-thumb {
    width: 64px;
    height: 64px;
    padding: 0;
    border: none;
    border-radius: 8px;
    overflow: hidden;
    background: #f5f6f8;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .goods-info {
    min-width: 0;
  }

  .goods-name {
    border: none;
    background: transparent;
    padding: 0;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
    max-width: 100%;
    color: #14171f;
    font-size: 14px;
    font-weight: 500;
    line-height: 21px;
    max-height: 42px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    word-break: break-word;
    border-radius: 3px;
    transition: color 0.18s ease;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }

  .gift-mark {
    display: inline-block;
    margin-right: 6px;
    color: $theme_color;
    font-size: 12px;
    font-weight: 600;
  }

  .goods-specs {
    margin-top: 4px;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .goods-refund {
    margin-top: 5px;
    color: #c26a0a;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    font-variant-numeric: tabular-nums;
  }

  .goods-qty-price {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  .goods-unit-price {
    color: #14171f;
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
  }

  .goods-num {
    margin-top: 2px;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
  }

  .col-amount,
  .col-ops {
    text-align: center;
  }

  .order-amount {
    color: #14171f;
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }

  .pay-method {
    margin-top: 3px;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
  }

  .order-refund-sum {
    margin-top: 4px;
    color: #15803d;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    font-variant-numeric: tabular-nums;
  }

  .col-ops {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    :deep(.el-button + .el-button) {
      margin-left: 0;
    }
  }

  .op-link {
    border: none;
    background: transparent;
    padding: 2px 4px;
    font-family: inherit;
    font-size: 13px;
    line-height: 20px;
    color: #6b7280;
    cursor: pointer;
    border-radius: 4px;
    transition: color 0.18s ease;

    &.is-primary {
      color: #14171f;
      font-weight: 500;
    }

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.cancel-reason-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.dialog-footer {
  text-align: right;
}

@media (prefers-reduced-motion: reduce) {
  .order-card,
  .order-card .order-store,
  .order-card .goods-name,
  .order-card .op-link {
    transition: none;
  }
}
</style>
