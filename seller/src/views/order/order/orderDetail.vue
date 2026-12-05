<template>
  <div class="search">
    <div>
      <el-card style="height: 60px">
        <div class="order-toolbar">
          <el-button v-if="showDelivery && allowOperation.editConsignee" @click="editAddress">修改收货地址</el-button>
          <el-button
            v-if="showDelivery && (allowOperation.showLogistics || orderPackages.length > 0)"
            @click="checkLogistics"
          >查看物流</el-button>
          <el-button v-if="canOrderTake" type="primary" @click="orderTake">
            {{ isAppointmentOrder ? "预约核销" : "订单核销" }}
          </el-button>
          <el-button v-if="showDelivery && canShip" type="primary" @click="openFulfill()">发货</el-button>
          <el-button
            v-if="showDelivery && allowOperation.showLogistics && logisticsType === 'SHUNFENG'"
            type="primary"
            plain
            @click="sfPrint"
          >下载面单</el-button>
          <el-button
            v-if="showDelivery && canShip && logisticsType !== 'SHUNFENG'"
            type="primary"
            plain
            @click="toPrint"
          >打印电子面单</el-button>
          <div class="toolbar-right">
            <el-button @click="orderLog">订单日志</el-button>
            <el-button @click="modifyRemark">添加备注</el-button>
            <el-button
              v-if="showDelivery"
              type="primary"
              plain
              @click="printOrder"
            >打印发货单</el-button>
          </div>
        </div>
      </el-card>
      <el-card class="mt_10">
        <div class="order-info-grid">
        <div class="order-info-col">
          <div class="info-group-title">订单信息</div>
          <div class="div-item">
            <div class="div-item-left">订单号：</div>
            <div class="div-item-right">
              {{ orderInfo.order.sn }}
              <el-button link type="primary" size="small" @click="copySn">复制</el-button>
            </div>
          </div>
          <div class="div-item">
            <div class="div-item-left">订单来源：</div>
            <div class="div-item-right">
              {{ $filters.clientTypeWay(orderInfo.order.clientType) }}
            </div>
          </div>
          <div class="div-item">
            <div class="div-item-left">订单备注：</div>
            <div class="div-item-right">{{ orderInfo.order.sellerRemark || "暂无" }}</div>
          </div>

          <div class="div-item">
            <div class="div-item-left">订单状态：</div>
            <div class="div-item-right">
              {{ orderInfo.orderStatusValue }}
            </div>
          </div>

          <div class="div-item">
            <div class="div-item-left">下单时间：</div>
            <div class="div-item-right">
              {{ orderInfo.order.createTime }}
            </div>
          </div>
          <div class="div-item" v-if="orderInfo.order.verificationCode && !isAppointmentOrder && !isECouponOrder">
            <div class="div-item-left">核验码：</div>
            <div class="div-item-right">{{ orderInfo.order.verificationCode }}</div>
          </div>
          <div class="div-item" v-if="isAppointmentOrder && appointmentVerification.totalCount">
            <div class="div-item-left">核销进度：</div>
            <div class="div-item-right">
              {{ appointmentVerification.verifiedCount || 0 }}/{{ appointmentVerification.totalCount }}
              <span v-if="appointmentVerification.workOrderStatus" style="margin-left: 8px; color: #909399">
                工单：{{ appointmentWorkOrderStatusText }}
              </span>
            </div>
          </div>
          <div class="div-item" v-if="isAppointmentOrder && appointmentSlotText">
            <div class="div-item-left">预约时段：</div>
            <div class="div-item-right">{{ appointmentSlotText }}</div>
          </div>
          <div
            class="div-item"
            v-for="(rows, gi) in appointmentFormGroups"
            :key="'form-' + gi"
          >
            <div class="div-item-left">{{ appointmentFormGroups.length > 1 ? `补充信息${gi + 1}：` : '补充信息：' }}</div>
            <div class="div-item-right">
              <div v-for="row in rows" :key="row.fieldKey">{{ row.fieldLabel }}：{{ row.value }}</div>
            </div>
          </div>
        </div>
        <div class="order-info-col" v-if="showInvoice">
          <div class="info-group-title">发票信息</div>
          <div class="div-item" v-if="orderInfo.order.needReceipt == false">
            <div class="div-item-left">发票信息：</div>
            <div class="div-item-right">暂无发票信息</div>
          </div>

          <div class="div-item" v-if="orderInfo.order.needReceipt == true">
            <div class="div-item-left">发票抬头：</div>
            <div class="div-item-right">
              {{
                orderInfo.receipt && orderInfo.receipt.receiptTitle ? orderInfo.receipt.receiptTitle : "暂无"
              }}
            </div>
          </div>

          <div class="div-item"
            v-if="orderInfo.order.needReceipt == true && orderInfo.receipt && orderInfo.receipt.taxpayerId">
            <div class="div-item-left">发票税号：</div>
            <div class="div-item-right">
              {{ orderInfo.receipt && orderInfo.receipt.taxpayerId ? orderInfo.receipt.taxpayerId : "暂无" }}
            </div>
          </div>

          <div class="div-item" v-if="orderInfo.order.needReceipt == true">
            <div class="div-item-left">发票内容：</div>
            <div class="div-item-right">
              {{
                orderInfo.receipt && orderInfo.receipt.receiptContent
                ? orderInfo.receipt.receiptContent
                : "暂无"
              }}
            </div>
          </div>

          <div class="div-item" v-if="orderInfo.order.needReceipt == true">
            <div class="div-item-left">发票金额：</div>
            <div class="div-item-right">

              <priceColorScheme  v-if="orderInfo.receipt && orderInfo.receipt.receiptPrice" :value="orderInfo.receipt.receiptPrice" :color="$mainColor"></priceColorScheme>
              <span v-else>暂无</span>

            </div>
          </div>

          <div class="div-item" v-if="orderInfo.order.needReceipt == true">
            <div class="div-item-left">是否开票：</div>
            <div class="div-item-right">
              {{ orderInfo.receipt ? (orderInfo.receipt.receiptStatus == 0 ? "未开" : "已开") : "空" }}
            </div>
          </div>
        </div>
        <div class="order-info-col">
          <div class="info-group-title">收货与支付</div>
          <div class="div-item" v-if="showDelivery && orderInfo.order.deliveryMethod != 'SELF_PICK_UP'">
            <div class="div-item-left">收货信息：</div>
            <div class="div-item-right">
              {{ orderInfo.order.consigneeName }}
              {{ orderInfo.order.consigneeMobile }}
              {{ orderInfo.order.consigneeAddressPath }}
              {{ orderInfo.order.consigneeDetail }}
            </div>
          </div>
          <div class="div-item" v-if="showDelivery && orderInfo.order.deliveryMethod == 'SELF_PICK_UP'">
            <div class="div-item-left">自提信息：</div>
            <div class="div-item-right">
              {{ orderInfo.order.storeAddressPath }}
              {{ orderInfo.order.storeAddressMobile }}
            </div>
          </div>
          <div class="div-item">
            <div class="div-item-left">支付方式：</div>
            <div class="div-item-right">
              {{ orderInfo.paymentMethodValue }}
            </div>
          </div>

          <div class="div-item">
            <div class="div-item-left">买家留言：</div>
            <div class="div-item-right">{{ orderInfo.order.remark }}</div>
          </div>

          <div class="div-item" v-if="showDelivery">
            <div class="div-item-left">配送方式：</div>
            <div class="div-item-right">
              {{ orderInfo.deliveryMethodValue }}
            </div>
          </div>
        </div>
        </div>
      </el-card>
      <OrderDeliveryRecords
        v-if="showDelivery && orderPackages.length"
        :order-packages="orderPackages"
        :order-items="data"
        @check-logistics="checkLogistics"
        @copy-text="copyText"
      />
      <el-card class="mt_10 order-goods-card">
        <div v-loading="loading" class="order-fit-wrap">
          <table class="order-fit-table">
            <colgroup>
              <col style="width: 40%" />
              <col style="width: 18%" />
              <col style="width: 12%" />
              <col style="width: 8%" />
              <col style="width: 12%" />
              <col style="width: 10%" />
            </colgroup>
            <thead>
              <tr>
                <th>商品</th>
                <th>优惠</th>
                <th>单价</th>
                <th>数量</th>
                <th>退款数量</th>
                <th>小计</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in data" :key="row.sn || row.id">
                <td>
                  <div class="order-goods-cell">
                    <img
                      :alt="row.goodsName ? `${row.goodsName} 商品图` : '商品图片'"
                      :src="row.image"
                      width="64"
                      height="64"
                      loading="lazy"
                      class="order-goods-img"
                    />
                    <div class="order-goods-meta">
                      <div class="div-zoom">
                        <el-tag v-if="isGiftItem(row)" size="small" type="danger" effect="plain" style="margin-right: 5px;">赠品</el-tag>
                        <button type="button" class="link-text link-btn" @click="linkTo(row.goodsId, row.skuId)">{{ row.goodsName }}</button>
                      </div>
                      <span v-for="(item, key) in parseOrderItemSpecs(row.specs)" :key="key">
                        <span v-show="key != 'images'" class="order-goods-spec">{{ key }} : {{ item }}</span>
                      </span>
                      <el-popover trigger="hover" title="扫码在手机中查看" width="180">
                        <template #reference>
                          <button type="button" class="qr-trigger-btn" aria-label="扫码在手机中查看">
                            <img src="../../../assets/qrcode.svg" class="hover-pointer" width="20" height="20" alt="" />
                          </button>
                        </template>
                        <vue-qr :text="wapLinkTo(row.goodsId, row.skuId)" :margin="0" colorDark="#000" colorLight="#fff" :size="150" />
                      </el-popover>
                    </div>
                  </div>
                </td>
                <td>{{ getPromotionText(row) }}</td>
                <td class="numeric-value">{{ $filters.unitPrice(row.unitPrice || 0, "￥") }}</td>
                <td class="numeric-value">{{ row.num }}</td>
                <td class="numeric-value">{{ row.returnGoodsNumber }}</td>
                <td class="numeric-value">{{ $filters.unitPrice(row.flowPrice, "￥") }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 卡密信息（当前订单 orderItems；满赠赠品卡密在赠品子单详情查看） -->
        <div v-if="hasCardKeySection" class="ecoupon-card-keys mt_10">
          <h4>卡密信息</h4>
          <div
            v-for="line in cardKeyFulfillLines"
            :key="line.key"
            class="ecoupon-fulfill-block"
          >
            <el-alert
              v-if="line.status !== 'DELIVERED'"
              :type="cardKeyFulfillAlertType(line.status)"
              show-icon
              :closable="false"
              :title="resolveCardKeyFulfillMessage(line)"
              class="mb_10"
            />
            <div v-else-if="line.cardKeys.length" class="order-fit-wrap mb_10">
              <table class="order-fit-table">
                <colgroup>
                  <col style="width: 8%" />
                  <col style="width: 16%" />
                  <col style="width: 36%" />
                  <col style="width: 20%" />
                  <col style="width: 10%" />
                  <col style="width: 10%" />
                </colgroup>
                <thead>
                  <tr>
                    <th>序号</th>
                    <th>卡号</th>
                    <th>卡密</th>
                    <th>发卡时间</th>
                    <th>状态</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, index) in lineCardKeyRows(line)" :key="row.id || row.cardNo || index">
                    <td>{{ index + 1 }}</td>
                    <td>{{ row.cardNo }}</td>
                    <td class="card-secret-cell">{{ row.cardSecret }}</td>
                    <td>{{ row.allocatedTime }}</td>
                    <td>{{ formatCardKeyStatus(row.status || 'ALLOCATED') }}</td>
                    <td>
                      <el-button link type="primary" class="card-key-copy" @click="copyCardKey(row)">复制</el-button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="goods-total">
          <ul>
            <li>
              <span class="label">商品总额：</span>
              <span class="txt">{{
                $filters.unitPrice(orderInfo.order.priceDetailDTO.goodsPrice, "￥")
              }}</span>
            </li>
            <li v-if="
              orderInfo.order.priceDetailDTO.discountPrice &&
              orderInfo.order.priceDetailDTO.discountPrice > 0
            ">
              <span class="label">优惠金额：</span>
              <span class="txt" style="color: #f56c6c">
                -¥{{ $filters.unitPrice(orderInfo.order.priceDetailDTO.discountPrice) }}</span>
            </li>

            <li v-if="
              orderInfo.order.priceDetailDTO.couponPrice &&
              orderInfo.order.priceDetailDTO.couponPrice > 0
            ">
              <span class="label">优惠券金额：</span>
              <span class="txt" style="color: #f56c6c">
                -¥{{ $filters.unitPrice(orderInfo.order.priceDetailDTO.couponPrice) }}
              </span>
            </li>
            <li v-for="(item, index) in typeList" :key="index" class="discount-detail-row">
              <span class="label">{{ item.promotionName }}：</span>
              <span class="txt">-¥{{ $filters.unitPrice(item.discountPrice) }}</span>
            </li>
            <li v-if="showDelivery">
              <span class="label">运费：</span>
              <span class="txt">{{
                $filters.unitPrice(orderInfo.order.freightPrice, "￥")
              }}</span>
            </li>
            <li v-if="orderInfo.order.priceDetailDTO.updatePrice">
              <span class="label">修改金额：</span>
              <span class="txt theme_color">¥{{ $filters.unitPrice(orderInfo.order.priceDetailDTO.updatePrice) }}</span>
            </li>
            <li v-if="orderInfo.order.priceDetailDTO.payPoint != 0">
              <span class="label">使用积分：</span>
              <span class="txt flowPrice">{{
                orderInfo.order.priceDetailDTO.payPoint
              }}</span>
            </li>
            <li class="total-row">
              <span class="label">应付金额：</span>
              <span class="txt flowPrice">¥{{ $filters.unitPrice(orderInfo.order.flowPrice) }}</span>
            </li>
          </ul>
        </div>
      </el-card>
    </div>


    <el-dialog v-model="sellerRemarkModal" title="编辑备注" width="530px">
      <el-form ref="modifyRemarkFormRef" :model="modifyRemarkForm" label-width="100px">
        <el-form-item label="订单备注" prop="sellerRemark">
          <el-input v-model="modifyRemarkForm.sellerRemark" maxlength="20" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="sellerRemarkModal = false">关闭</el-button>
        <el-button type="primary" @click="modifyRemarkSubmit">确认</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="addressModal" title="修改收件信息" width="530px">
      <el-form ref="addressFormRef" :model="addressForm" label-width="100px" :rules="addressRule">
        <el-form-item label="收件人" prop="consigneeName">
          <el-input v-model="addressForm.consigneeName" maxlength="20" />
        </el-form-item>
        <el-form-item label="联系方式" prop="consigneeMobile">
          <el-input v-model="addressForm.consigneeMobile" maxlength="11" />
        </el-form-item>
        <el-form-item label="地址信息" prop="consigneeAddressPath">
          <span>{{ addressForm.consigneeAddressPath || addr }}</span>
          <el-button size="small" style="margin-left: 8px" @click="$refs.map.open()">修改</el-button>
        </el-form-item>
        <el-form-item label="详细地址" prop="consigneeDetail">
          <el-input v-model="addressForm.consigneeDetail" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addressModal = false">关闭</el-button>
        <el-button type="primary" @click="editAddressSubmit">修改</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="orderLogModal" title="订单日志" width="60%">
      <div class="order-log-div">
        <el-table v-loading="loading" border :data="orderInfo.orderLogs || []" style="width: 100%">
          <el-table-column prop="operatorName" label="操作者" min-width="120" />
          <el-table-column prop="operatorType" label="操作类型" min-width="100" />
          <el-table-column prop="createTime" label="时间" width="180" />
          <el-table-column prop="message" label="日志" min-width="200" show-overflow-tooltip />
        </el-table>
      </div>
      <template #footer>
        <el-button @click="handelCancel">取消</el-button>
      </template>
    </el-dialog>

    <OrderFulfillDialog
      ref="fulfillDialogRef"
      :sn="sn"
      :order-status="orderInfo.order?.orderStatus || ''"
      :allow-operation="allowOperation"
      :order-items="data"
      :order-packages="orderPackages"
      :default-split-from-route="route.query.fulfillMode === 'SPLIT'"
      @refresh-packages="getOrderPackages"
      @fulfilled="refreshFulfillAfterSubmit"
    />

    <OrderPrintDialog v-model="printModal" :order-info="orderInfo" />

    <OrderLogisticsDialog
      v-model="logisticsModal"
      :sn="sn"
      :package-trace-list="packageTraceList"
      :logistics-info="logisticsInfo"
    />

    <el-dialog v-model="faceSheetModal" title="打印电子面单" width="500px">
      <el-form
        ref="faceSheetFormRef"
        :model="faceSheetForm"
        :rules="faceSheetFormValidate"
        label-width="90px"
      >
        <el-form-item label="物流公司" prop="logisticsId">
          <el-select v-model="faceSheetForm.logisticsId" placeholder="请选择" style="width: 250px">
            <el-option
              v-for="(item, i) in checkedLogistics"
              :key="i"
              :label="item.name"
              :value="item.logisticsId"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="faceSheetModal = false">关闭</el-button>
        <el-button type="primary" @click="submitFaceSheet">打印</el-button>
      </template>
    </el-dialog>

    <OrderTakeDialog
      ref="orderTakeDialogRef"
      :sn="sn"
      :is-appointment-order="isAppointmentOrder"
      :default-verification-code="orderInfo.order?.verificationCode || ''"
      :appointment-verification="appointmentVerification"
      @refresh-verification="loadAppointmentVerification"
      @completed="getDataDetail"
    />

    <multipleMap ref="map" @callback="selectedRegion" />
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import * as API_Logistics from "@/api/logistics";
import * as RegExp from "@/libs/RegExp.js";

import multipleMap from "@/views/my-components/map/multiple-map";
import OrderDeliveryRecords from "./components/OrderDeliveryRecords.vue";
import OrderFulfillDialog from "./components/OrderFulfillDialog.vue";
import OrderLogisticsDialog from "./components/OrderLogisticsDialog.vue";
import OrderPrintDialog from "./components/OrderPrintDialog.vue";
import OrderTakeDialog from "./components/OrderTakeDialog.vue";
import vueQr from "vue-qr";
import { formatCardKeyStatus } from "@/constants/cardKey";
import {
  collectCardKeyFulfillLines,
  orderHasCardKeySection,
  cardKeyFulfillAlertType,
  resolveCardKeyFulfillMessage,
} from "@/constants/goodsType";
import { canShowShipButton } from "@/utils/orderFulfill";
import {
  formatAppointmentSlot,
  formatOrderPromotionText,
  isGiftOrderItem,
  mergePromotionDiscounts,
  parseOrderItemSpecs,
} from "@lilishop/shared/utils/orderDetail";
import { getAppointmentVerificationByOrderSn } from "@/api/appointment";
import { WORK_ORDER_STATUS_LABEL, parseFormAnswerGroups } from "@/constants/appointment";
import { Message } from "@/utils/message";

defineOptions({ name: "orderDetail" });

const route = useRoute();
const router = useRouter();

// 模板 ref（与表单 data 同名的改为 xxxRef，避免互相覆盖）
const modifyRemarkFormRef = ref(null);
const addressFormRef = ref(null);
const faceSheetFormRef = ref(null);
const fulfillDialogRef = ref(null);
const orderTakeDialogRef = ref(null);
const map = ref(null);

const typeList = ref([]);
const loading = ref(false);
const logisticsType = ref("KUAIDINIAO");
const someJSONdata = ref("");
const faceSheetForm = reactive({
  logisticsId: "",
});
const faceSheetFormValidate = {
  logisticsId: [{ required: true, message: "请选择物流公司" }],
};
const logisticsModal = ref(false);
const faceSheetModal = ref(false);
const logisticsInfo = ref({
  shipper: "",
});
const packageTraceList = ref([]);
const sellerRemarkModal = ref(false);
const addr = ref("");
const regionId = ref("");

const orderLogModal = ref(false);
const checkedLogistics = ref([]); // 电子面单物流公司集合
const allowOperation = ref({}); // 订单可操作选项
const sn = ref(""); // 订单编号
const orderInfo = ref({
  order: {
    priceDetailDTO: {},
  },
});
const modifyRemarkForm = reactive({
  sellerRemark: "",
});
const autoOpenFulfill = ref(true);
const orderPackages = ref([]);

const addressModal = ref(false);
const printModal = ref(false);
const appointmentVerification = ref({
  codes: [],
  totalCount: 0,
  verifiedCount: 0,
  workOrderStatus: "",
  workOrderVisible: false,
});
// 收件地址表单
const addressForm = reactive({
  consigneeName: "",
  consigneeMobile: "",
  consigneeDetail: "",
  consigneeAddressPath: "",
  consigneeAddressIdPath: "",
});
const addressRule = {
  consigneeName: [
    { required: true, message: "收货人姓名不能为空", trigger: "blur" },
  ],
  consigneeMobile: [
    { required: true, message: "联系方式不能为空", trigger: "blur" },
    {
      pattern: RegExp.mobile,
      trigger: "blur",
      message: "请输入正确的手机号",
    },
  ],
  consigneeDetail: [
    { required: true, message: "详细地址不能为空", trigger: "blur" },
  ],
};

const data = ref([]); // 表单数据

/** 电子卡券订单：隐藏物流/发货/售后，展示 orderItems[].cardKeys（FR-S-04 / FR-S-05） */
const isECouponOrder = computed(() => {
  const t = orderInfo.value?.order?.orderType;
  return t === "E_COUPON" || route.query.orderType === "E_COUPON";
});
const isVirtualOrder = computed(() => {
  const t = orderInfo.value?.order?.orderType;
  return t === "VIRTUAL" || route.query.orderType === "VIRTUAL";
});
const isAppointmentOrder = computed(() => {
  const t = orderInfo.value?.order?.orderType;
  // 详情未回时用路由 query 兜底
  return t === "APPOINTMENT" || route.query.orderType === "APPOINTMENT";
});
const isNonPhysicalOrder = computed(() => {
  return isVirtualOrder.value || isECouponOrder.value || isAppointmentOrder.value;
});
/** 实物订单才展示收货、配送、运费和发货记录 */
const showDelivery = computed(() => {
  return !isNonPhysicalOrder.value;
});
/** 实物订单始终展示发票；卡密、预约、虚拟仅在买家索取发票时展示 */
const showInvoice = computed(() => {
  const order = orderInfo.value && orderInfo.value.order;
  if (!order) return false;
  if (order.needReceipt == true) return true;
  return showDelivery.value;
});
const appointmentWorkOrderStatusText = computed(() => {
  return (
    WORK_ORDER_STATUS_LABEL[appointmentVerification.value.workOrderStatus] ||
    appointmentVerification.value.workOrderStatus ||
    "—"
  );
});
const appointmentSlotText = computed(() =>
  formatAppointmentSlot(appointmentVerification.value)
);
const appointmentFormGroups = computed(() => {
  return parseFormAnswerGroups(appointmentVerification.value?.formAnswerJson);
});
const hasCardKeySection = computed(() => {
  return orderHasCardKeySection({
    orderItems: data.value,
    isECouponOrder: isECouponOrder.value,
  });
});
const cardKeyFulfillLines = computed(() => {
  return collectCardKeyFulfillLines(data.value);
});
const canShip = computed(() => {
  return canShowShipButton(allowOperation.value, orderInfo.value?.order);
});
const canOrderTake = computed(() => {
  if (isAppointmentOrder.value) {
    const order = orderInfo.value?.order;
    if (!order || order.orderStatus !== "TAKE") return false;
    return (
      (appointmentVerification.value.verifiedCount || 0) <
      (appointmentVerification.value.totalCount || 0)
    );
  }
  if (allowOperation.value.take) return true;
  const order = orderInfo.value?.order;
  if (!order) return false;
  const isVirtual =
    route.query.orderType === "VIRTUAL" || order.orderType === "VIRTUAL";
  return isVirtual && order.orderStatus === "TAKE";
});

watch(
  () => route.query,
  () => {
    router.go(0);
  }
);

onMounted(() => {
  sn.value = route.query.sn;
  getDataDetail();
  getLogisticsSetting();
  getOrderPackages();
});

onBeforeRouteLeave((to, from, next) => {
  if (to.name === "orderList" || to.name === "virtualOrderList") {
    to.meta.keepAlive = true;
  }
  next();
});

function lineCardKeyRows(line) {
  return line.cardKeys || [];
}
function copyText(text, label = "内容") {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(String(text))
      .then(() => {
        Message.success(`${label}已复制`);
      })
      .catch(() => {
        fallbackCopyText(String(text), label);
      });
  } else {
    fallbackCopyText(String(text), label);
  }
}

function fallbackCopyText(text, label = "内容") {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  Message.success(`${label}已复制`);
}

function copySn() {
  copyText(orderInfo.value?.order?.sn, "订单号");
}
function copyCardKey(row) {
  const text = `卡号：${row.cardNo || ""}\n卡密：${row.cardSecret || ""}`;
  copyText(text, "卡密信息");
}
function isGiftItem(row) {
  return isGiftOrderItem(row);
}
function getPromotionText(row) {
  return formatOrderPromotionText(row);
}
function openFulfill(presetMode) {
  fulfillDialogRef.value?.open(presetMode);
}
function refreshFulfillAfterSubmit() {
  loading.value = true;
  return Promise.all([
    API_Order.getOrderDetail(sn.value).then((res) => {
      if (res.success) {
        orderInfo.value = res.result;
        allowOperation.value = res.result.allowOperationVO;
        data.value = res.result.orderItems;
        typeList.value = mergePromotionDiscounts(
          res.result.order.priceDetailDTO?.discountPriceDetail
        );
      }
    }),
    getOrderPackages(),
  ]).finally(() => {
    loading.value = false;
  });
}
function getOrderPackages() {
  return API_Order.getPackage(sn.value).then((res) => {
    if (res.success) {
      orderPackages.value = Array.isArray(res.result) ? res.result : [];
    }
  });
}

// 获取订单详情
function getDataDetail() {
  loading.value = true;
  API_Order.getOrderDetail(sn.value)
    .then((res) => {
      if (res.success) {
        orderInfo.value = res.result;
        allowOperation.value = res.result.allowOperationVO;
        data.value = res.result.orderItems || [];
        typeList.value = mergePromotionDiscounts(
          res.result.order.priceDetailDTO?.discountPriceDetail
        );
        if (isAppointmentOrder.value) {
          loadAppointmentVerification();
        }
        if (
          autoOpenFulfill.value &&
          canShip.value &&
          (route.query.openFulfill || route.query.fulfillMode)
        ) {
          autoOpenFulfill.value = false;
          nextTick(() => openFulfill(route.query.fulfillMode));
        }
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function modifyRemark() {
  modifyRemarkForm.sellerRemark = orderInfo.value.order.sellerRemark || "";
  sellerRemarkModal.value = true;
}
function modifyRemarkSubmit() {
  modifyRemarkFormRef.value.validate((valid) => {
    if (valid) {
      API_Order.modifyOrderRemark(sn.value, modifyRemarkForm).then((res) => {
        if (res.success) {
          Message.success("编辑订单备注成功");
          sellerRemarkModal.value = false;
          getDataDetail();
        }
      });
    }
  });
}
function checkLogistics() {
  logisticsModal.value = true;
  if (orderPackages.value.length > 0) {
    logisticsList();
  } else {
    logistics();
  }
}
function logisticsList() {
  API_Order.getPackage(sn.value).then((res) => {
    if (res.success && res.result != null) {
      packageTraceList.value = res.result;
    }
  });
}
function logistics() {
  API_Order.getTraces(sn.value).then((res) => {
    if (res.success && res.result != null) {
      logisticsInfo.value = res.result;
    }
  });
}
function toPrint() {
  API_Logistics.getCheckedOn().then((res) => {
    if (res.success) {
      checkedLogistics.value = res.result;
      faceSheetModal.value = true;
    }
  });
}
function sfPrint() {
  API_Order.getOrderFaceSheet(sn.value, faceSheetForm).then((res) => {
    if (res.success) {
      const headers = {
        "X-Auth-token": res.result.token,
      };
      API_Logistics.getShunFengFaceSheet(res.result.url, headers).then((sheetRes) => {
        const blob = new Blob([sheetRes], {
          type: "application/pdf;charset=utf-8",
        });
        if ("download" in document.createElement("a")) {
          const link = document.createElement("a");
          link.download = `${orderInfo.value.order.sn}.pdf`;
          link.style.display = "none";
          link.href = URL.createObjectURL(blob);
          document.body.appendChild(link);
          link.click();
          URL.revokeObjectURL(link.href);
          document.body.removeChild(link);
        } else {
          navigator.msSaveBlob(blob, `${orderInfo.value.order.sn}.pdf`);
        }
      });
    }
  });
}
function toPrints(printWindow) {
  faceSheetModal.value = false;
  if (!someJSONdata.value) {
    printWindow && printWindow.close();
    return;
  }
  const win = printWindow || window.open("", "_blank");
  if (!win) {
    Message.error("无法打开打印窗口，请允许浏览器弹窗");
    return;
  }
  win.document.write(someJSONdata.value);
  win.document.close();
  win.focus();
  Message.success("电子面单发货成功");
  getDataDetail();
  getOrderPackages();
}
function submitFaceSheet() {
  faceSheetFormRef.value.validate((valid) => {
    if (valid) {
      const printWindow = window.open("", "_blank");
      API_Order.getOrderFaceSheet(sn.value, faceSheetForm)
        .then((res) => {
          if (res.success && res.result.printTemplate) {
            someJSONdata.value = res.result.printTemplate;
            toPrints(printWindow);
          } else {
            printWindow && printWindow.close();
            Message.error("电子面单发货失败！");
          }
        })
        .catch(() => {
          printWindow && printWindow.close();
          Message.error("电子面单发货失败！");
        });
    }
  });
}
function getLogisticsSetting() {
  API_Logistics.getLogisticsSetting().then((res) => {
    if (res.success) {
      logisticsType.value = res.result;
    }
  });
}
function selectedRegion(val) {
  if (val.type === "select") {
    const paths = val.data.map((item) => item.name).join(",");
    const ids = val.data.map((item) => item.id).join(",");
    addr.value = paths;
    regionId.value = ids;
    addressForm.consigneeAddressPath = paths;
    addressForm.consigneeAddressIdPath = ids;
  } else {
    addr.value = val.data.addr;
    regionId.value = val.data.addrId;
    addressForm.consigneeAddressPath = val.data.addr;
    addressForm.consigneeAddressIdPath = val.data.addrId;
  }
}
// 订单日志
function orderLog() {
  orderLogModal.value = true;
}
// 订单日志取消
function handelCancel() {
  orderLogModal.value = false;
}
function loadAppointmentVerification() {
  getAppointmentVerificationByOrderSn(sn.value)
    .then((res) => {
      if (res.success && res.result) {
        appointmentVerification.value = res.result;
      }
    })
    .catch(() => {});
}
function orderTake() {
  orderTakeDialogRef.value?.open();
}
// 打印发货单
function printOrder() {
  printModal.value = true;
}
// 弹出修改收货地址框
function editAddress() {
  addressModal.value = true;
  addr.value = orderInfo.value.order.consigneeAddressPath;
  regionId.value = orderInfo.value.order.consigneeAddressIdPath;
  addressForm.consigneeName = orderInfo.value.order.consigneeName;
  addressForm.consigneeMobile = orderInfo.value.order.consigneeMobile;
  addressForm.consigneeDetail = orderInfo.value.order.consigneeDetail;
  addressForm.consigneeAddressPath = orderInfo.value.order.consigneeAddressPath;
  addressForm.consigneeAddressIdPath = orderInfo.value.order.consigneeAddressIdPath;
}
// 修改收货地址
function editAddressSubmit() {
  if (regionId.value == "") {
    Message.error("请选择地址");
    return;
  }
  addressForm.consigneeAddressPath = addr.value;
  addressForm.consigneeAddressIdPath = regionId.value;
  addressFormRef.value.validate((valid) => {
    if (valid) {
      API_Order.editOrderConsignee(sn.value, addressForm).then((res) => {
        if (res.success) {
          Message.success("收货地址修改成功");
          addressModal.value = false;
          getDataDetail();
        }
      });
    }
  });
}
</script>

<style lang="scss" src="./orderDetail.scss"></style>
