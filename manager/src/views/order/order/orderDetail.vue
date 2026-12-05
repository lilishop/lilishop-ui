<template>
  <div class="order-detail-page">
    <div class="page-heading">
      <div>
        <h1>订单详情</h1>
        <p>查看订单信息、商品明细与履约进度</p>
      </div>
      <el-button class="back-btn" :icon="ArrowLeft" @click="goBack">返回列表</el-button>
    </div>
    <!-- 顶部一体化状态与履约进度卡片 -->
    <el-card shadow="never" class="top-overview-card">
      <!-- 第一层：返回导航 + 核心状态/单号 + 操作按钮组 -->
      <div class="overview-header">
        <div class="header-left">
          <el-tag
            :type="getOrderStatusTagType(orderInfo.order.orderStatus)"
            effect="light"
             class="main-status-tag"
          >
            {{ orderInfo.orderStatusValue || "加载中..." }}
          </el-tag>
          <div class="sn-title-group">
            <span class="sn-label">订单号：</span>
            <span class="sn-value font-mono">{{ orderInfo.order.sn || sn }}</span>
            <el-tooltip content="复制订单编号" placement="top">
              <el-button
                link
                type="primary"
                :icon="CopyDocument"
                class="copy-icon-btn"
                aria-label="复制订单编号"
                @click="copyText(orderInfo.order.sn || sn, '订单编号')"
              />
            </el-tooltip>
          </div>
          <div class="meta-tags">
            <el-tag v-if="orderInfo.order.clientType" size="small" type="info" effect="plain">
              {{ clientTypeWay(orderInfo.order.clientType) }}
            </el-tag>
            <el-tag v-if="orderInfo.paymentMethodValue" size="small" type="success" effect="plain">
              {{ orderInfo.paymentMethodValue }}
            </el-tag>
          </div>
        </div>

        <div class="header-actions">
          <el-button v-if="allowOperation.editConsignee" size="default" plain type="primary" @click="editAddress">
            修改收件信息
          </el-button>
          <el-button v-if="allowOperation.cancel" size="default" plain type="warning" @click="orderCancel">
            取消订单
          </el-button>
          <el-button
            v-if="isAppointmentOrder && canPlatformRefund"
            size="default"
            plain
            type="danger"
            @click="openPlatformRefund"
          >
            平台退款
          </el-button>
          <el-button
            v-if="isAppointmentOrder && canNoShowRefund"
            size="default"
            plain
            type="danger"
            @click="openNoShowRefund"
          >
            爽约退款
          </el-button>
          <el-button v-if="orderInfo.order.orderStatus === 'UNPAID'" size="default" type="primary" @click="confirmPrice">
            确认收款
          </el-button>
          <el-button size="default" plain :icon="Tickets" @click="orderLogDrawer = true">订单日志</el-button>
          <el-button
            v-if="!isNonPhysicalOrder"
            size="default"
            plain
            type="primary"
            :icon="Printer"
            @click="printOrder"
          >
            打印发货单
          </el-button>
        </div>
      </div>

      <!-- 第二层：紧凑型横向履约步骤条 -->
      <div class="fulfillment-stepper">
        <div
          v-for="(step, sIdx) in orderSteps"
          :key="sIdx"
          class="step-item"
          :class="getStepStateClass(sIdx)"
        >
          <div class="step-node">
            <div class="step-circle">
              <el-icon v-if="isStepFinished(sIdx)"><Check /></el-icon>
              <span v-else>{{ sIdx + 1 }}</span>
            </div>
            <div class="step-text">
              <div class="step-title">{{ step.title }}</div>
              <div class="step-desc">{{ step.desc }}</div>
            </div>
          </div>
          <div v-if="sIdx < orderSteps.length - 1" class="step-connector"></div>
        </div>
      </div>
    </el-card>

    <!-- 中部：三列等高核心信息面板 -->
    <el-row :gutter="16" class="info-grid-row">
      <!-- 1. 订单与买家信息 -->
      <el-col :xs="24" :sm="24" :md="8">
        <el-card shadow="never" class="section-card equal-card">
          <template #header>
            <div class="card-title">
              <el-icon><User /></el-icon>
              <span>订单与买家信息</span>
            </div>
          </template>

          <div class="kv-list">
            <div class="kv-row">
              <span class="kv-label">买家账号</span>
              <div class="kv-val">
                <el-tooltip
                  :content="orderInfo.order.memberName || '匿名买家'"
                  placement="top"
                  :disabled="!orderInfo.order.memberName || orderInfo.order.memberName.length < 20"
                >
                  <span class="member-name-text font-bold">{{ orderInfo.order.memberName || "匿名买家" }}</span>
                </el-tooltip>
              </div>
            </div>

            <div class="kv-row">
              <span class="kv-label">成交店铺</span>
              <div class="kv-val font-bold text-dark">{{ orderInfo.order.storeName || "-" }}</div>
            </div>

            <div class="kv-row">
              <span class="kv-label">下单时间</span>
              <div class="kv-val font-mono">{{ orderInfo.order.createTime || "-" }}</div>
            </div>

            <div class="kv-row">
              <span class="kv-label">支付状态</span>
              <div class="kv-val">
                <el-tag
                  size="small"
                  :type="orderInfo.order.payStatus === 'PAID' ? 'success' : 'warning'"
                  effect="light"
                >
                  {{ orderInfo.order.payStatus === "PAID" ? "已付款" : "待付款" }}
                </el-tag>
                <span v-if="orderInfo.paymentMethodValue" class="sub-pay-method">
                  （{{ orderInfo.paymentMethodValue }}）
                </span>
              </div>
            </div>

            <div class="kv-row">
              <span class="kv-label">应付总额</span>
              <div class="kv-val text-danger font-bold font-mono">
                ¥ {{ unitPrice(orderInfo.order.flowPrice) }}
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 2. 收货与配送信息 -->
      <el-col :xs="24" :sm="24" :md="8">
        <el-card shadow="never" class="section-card equal-card">
          <template #header>
            <div class="card-title justify-between">
              <div class="flex-title">
                <el-icon><Location /></el-icon>
                <span>收货与配送信息</span>
              </div>
              <el-button
                v-if="allowOperation.editConsignee"
                link
                type="primary"
                size="small"
                :icon="Edit"
                @click="editAddress"
              >
                修改
              </el-button>
            </div>
          </template>

          <div class="kv-list">
            <template v-if="!isECouponOrder && orderInfo.order.deliveryMethod !== 'SELF_PICK_UP'">
              <div class="kv-row">
                <span class="kv-label">收货人</span>
                <div class="kv-val font-bold">{{ orderInfo.order.consigneeName || "-" }}</div>
              </div>

              <div class="kv-row">
                <span class="kv-label">联系电话</span>
                <div class="kv-val">
                  <span class="font-mono">{{ orderInfo.order.consigneeMobile || "-" }}</span>
                  <el-tooltip v-if="orderInfo.order.consigneeMobile" content="复制手机号" placement="top">
                    <el-button
                      link
                      type="primary"
                      :icon="CopyDocument"
                      aria-label="复制手机号"
                      @click="copyText(orderInfo.order.consigneeMobile, '手机号')"
                    />
                  </el-tooltip>
                </div>
              </div>

              <div class="kv-row">
                <span class="kv-label">收货地址</span>
                <div class="kv-val address-val">
                  {{ formatAddress(orderInfo.order.consigneeAddressPath, orderInfo.order.consigneeDetail) }}
                </div>
              </div>
            </template>

            <div v-else-if="orderInfo.order.deliveryMethod === 'SELF_PICK_UP'" class="kv-row">
              <span class="kv-label">履约方式</span>
              <div class="kv-val font-bold text-success">买家自提</div>
            </div>

            <div v-if="!isNonPhysicalOrder" class="kv-row">
              <span class="kv-label">配送方式</span>
              <div class="kv-val">{{ orderInfo.deliveryMethodValue || "-" }}</div>
            </div>

            <div class="kv-row">
              <span class="kv-label">买家留言</span>
              <div class="kv-val" :class="{ 'text-gray': !orderInfo.order.remark }">
                {{ orderInfo.order.remark || "暂无买家留言" }}
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 3. 发票与扩展信息 -->
      <el-col :xs="24" :sm="24" :md="8">
        <el-card shadow="never" class="section-card equal-card">
          <template #header>
            <div class="card-title">
              <el-icon><Document /></el-icon>
              <span>{{ isAppointmentOrder ? "发票与预约信息" : "发票与备注信息" }}</span>
            </div>
          </template>

          <div class="kv-list">
            <template v-if="orderInfo.order.needReceipt">
              <div class="kv-row">
                <span class="kv-label">开票状态</span>
                <div class="kv-val">
                  <el-tag size="small" :type="orderInfo.receipt?.receiptStatus === 1 ? 'success' : 'info'">
                    {{ orderInfo.receipt?.receiptStatus === 1 ? "已开票" : "未开票" }}
                  </el-tag>
                </div>
              </div>

              <div class="kv-row">
                <span class="kv-label">发票抬头</span>
                <div class="kv-val font-bold">{{ orderInfo.receipt?.receiptTitle || "-" }}</div>
              </div>

              <div v-if="orderInfo.receipt?.taxpayerId" class="kv-row">
                <span class="kv-label">纳税人识别号</span>
                <div class="kv-val font-mono">{{ orderInfo.receipt.taxpayerId }}</div>
              </div>

              <div class="kv-row">
                <span class="kv-label">发票内容</span>
                <div class="kv-val">{{ orderInfo.receipt?.receiptContent || "-" }}</div>
              </div>

              <div class="kv-row">
                <span class="kv-label">发票金额</span>
                <div class="kv-val text-danger font-bold font-mono">
                  ¥ {{ Number(orderInfo.receipt?.receiptPrice || 0).toFixed(2) }}
                </div>
              </div>
            </template>

            <template v-else>
              <div class="kv-row">
                <span class="kv-label">是否开票</span>
                <div class="kv-val">
                  <el-tag size="small" type="info" effect="plain">未申请开票</el-tag>
                </div>
              </div>
              <div class="kv-row">
                <span class="kv-label">发票抬头</span>
                <div class="kv-val text-gray">-</div>
              </div>
              <div class="kv-row">
                <span class="kv-label">发票内容</span>
                <div class="kv-val text-gray">-</div>
              </div>
            </template>

            <div class="kv-row">
              <span class="kv-label">商家备注</span>
              <div class="kv-val" :class="{ 'text-gray': !orderInfo.order.sellerRemark }">
                {{ orderInfo.order.sellerRemark || "暂无商家备注" }}
              </div>
            </div>

            <template v-if="isAppointmentOrder">
              <div v-if="appointmentSlotText" class="kv-row">
                <span class="kv-label">预约时段</span>
                <div class="kv-val font-bold text-primary">{{ appointmentSlotText }}</div>
              </div>
              <div
                v-for="(rows, gi) in appointmentFormGroups"
                :key="'form-' + gi"
                class="kv-row"
              >
                <span class="kv-label">{{ appointmentFormGroups.length > 1 ? `补充信息${gi + 1}` : "补充信息" }}</span>
                <div class="kv-val flex-col">
                  <div v-for="row in rows" :key="row.fieldKey" class="form-ans-line">
                    <span class="f-label">{{ row.fieldLabel }}：</span>
                    <span class="f-val">{{ row.value }}</span>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 底部：全宽商品清单与费用结算 -->
    <el-card shadow="never" class="section-card goods-section-card">
      <template #header>
        <div class="card-title justify-between">
          <div class="flex-title">
            <el-icon><Goods /></el-icon>
            <span>商品清单</span>
            <el-tag size="small" type="info" effect="plain" round class="count-badge">
              共 {{ data.length }} 种 / {{ totalGoodsNum }} 件
            </el-tag>
          </div>
        </div>
      </template>

      <el-table
        v-loading="loading"
        :data="data"
        class="goods-table"
        style="width: 100%"
      >
        <el-table-column label="商品信息" min-width="320">
          <template #default="{ row }">
            <div v-if="row" class="goods-item-cell">
              <el-image
                :src="row.image"
                :preview-src-list="[row.image]"
                preview-teleported
                lazy
                fit="cover"
                class="goods-thumb"
              />
              <div class="goods-info">
                <div class="goods-name">
                  <el-tag v-if="isGiftItem(row)" size="small" type="danger" effect="plain" class="mr_5">赠品</el-tag>
                  <span>{{ row.goodsName }}</span>
                </div>
                <div v-if="row.specs" class="goods-specs">
                  <span v-for="(val, key) in parseSpecs(row.specs)" :key="key" class="spec-tag">
                    {{ key }}: {{ val }}
                  </span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="优惠活动" min-width="140" align="center">
          <template #default="{ row }">
            <el-tag v-if="getPromotionText(row) !== '未参与'" size="small" type="warning">
              {{ getPromotionText(row) }}
            </el-tag>
            <span v-else class="text-gray">-</span>
          </template>
        </el-table-column>

        <el-table-column label="单价" width="150" align="center">
          <template #default="{ row }">
            <template v-if="isGiftItem(row)">
              <div class="font-mono text-gray" style="text-decoration: line-through;">¥ {{ Number(row.unitPrice || 0).toFixed(2) }}</div>
              <div class="text-danger font-bold">赠品 ¥ 0.00</div>
            </template>
            <span v-else class="font-mono font-bold">¥ {{ Number(row.unitPrice || 0).toFixed(2) }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="num" label="数量" width="110" align="center" />

        <el-table-column prop="returnGoodsNumber" label="已退款" width="110" align="center">
          <template #default="{ row }">
            <span :class="row.returnGoodsNumber > 0 ? 'text-danger font-bold' : 'text-gray'">
              {{ row.returnGoodsNumber || 0 }}
            </span>
          </template>
        </el-table-column>

        <el-table-column label="小计" width="160" align="right" header-align="center">
          <template #default="{ row }">
            <span class="text-danger font-bold font-mono pr_12">
              ¥ {{ Number(row.flowPrice || 0).toFixed(2) }}
            </span>
          </template>
        </el-table-column>
      </el-table>

      <!-- 电子卡券卡密列表 -->
      <div v-if="isECouponOrder" class="ecoupon-card-keys mt_16">
        <div class="sub-header-title">
          <el-icon><Tickets /></el-icon>
          <span>卡密发放明细</span>
        </div>
        <el-alert
          v-if="!ecouponCardKeyDelivered"
          type="info"
          show-icon
          :closable="false"
          title="卡密尚未发放"
          class="mb_10"
        />
        <el-table
          v-else-if="ecouponCardKeyRows.length"
          border
          size="small"
          :data="ecouponCardKeyRows"
          style="width: 100%"
        >
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="cardNo" label="卡号" min-width="140" show-overflow-tooltip />
          <el-table-column prop="cardSecret" label="卡密" min-width="120" show-overflow-tooltip />
          <el-table-column prop="allocatedTime" label="发卡时间" width="170" align="center" />
          <el-table-column label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag size="small" type="success">{{ formatCardKeyStatus(row.status || 'ALLOCATED') }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80" align="center">
            <template #default="{ row }">
              <el-button link type="primary" size="small" @click="copyCardKey(row)">复制</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 商品清单底部金额汇总与核算 -->
      <div class="goods-summary-footer">
        <div class="summary-rows">
          <div class="summary-item">
            <span class="label">商品总额</span>
            <span class="value font-mono">¥ {{ unitPrice(orderPriceDetail.goodsPrice || orderInfo.order.goodsPrice || 0) }}</span>
          </div>

          <div v-if="!isECouponOrder" class="summary-item">
            <span class="label">运费</span>
            <span class="value font-mono">+ ¥ {{ unitPrice(orderInfo.order.freightPrice || 0) }}</span>
          </div>

          <div v-if="orderPriceDetail.discountPrice > 0" class="summary-item">
            <span class="label">活动优惠抵扣</span>
            <span class="value text-success font-mono">- ¥ {{ unitPrice(orderPriceDetail.discountPrice) }}</span>
          </div>

          <div v-if="orderPriceDetail.couponPrice > 0" class="summary-item">
            <span class="label">优惠券抵扣</span>
            <span class="value text-success font-mono">- ¥ {{ unitPrice(orderPriceDetail.couponPrice) }}</span>
          </div>

          <div v-if="orderPriceDetail.giftCardPrice > 0" class="summary-item">
            <span class="label">礼品卡抵扣</span>
            <span class="value text-success font-mono">- ¥ {{ unitPrice(orderPriceDetail.giftCardPrice) }}</span>
          </div>

          <div v-if="orderPriceDetail.updatePrice" class="summary-item">
            <span class="label">人工改价调整</span>
            <span class="value font-mono">¥ {{ unitPrice(orderPriceDetail.updatePrice) }}</span>
          </div>

          <div v-if="orderPriceDetail.payPoint > 0" class="summary-item">
            <span class="label">使用积分抵扣</span>
            <span class="value font-mono">{{ orderPriceDetail.payPoint }} 积分</span>
          </div>

          <div class="summary-divider"></div>

          <div class="summary-item final-total">
            <span class="label">订单应付总额</span>
            <span class="final-price text-danger font-mono">
              ¥ {{ unitPrice(orderPriceDetail.flowPrice || orderInfo.order.flowPrice || 0) }}
            </span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 弹窗：取消订单 -->
    <el-dialog v-model="orderCancelModal" title="取消订单" width="480px" destroy-on-close>
      <el-form ref="orderCancelFormRef" :model="orderCancelForm" label-width="90px" :rules="orderCancelValidate">
        <el-form-item label="取消原因" prop="reason">
          <el-input v-model="orderCancelForm.reason" type="textarea" :rows="3" resize="none" placeholder="请输入取消订单的具体原因" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="orderCancelModal = false">关闭</el-button>
        <el-button type="primary" @click="orderCancelSubmit">确认取消</el-button>
      </template>
    </el-dialog>

    <!-- 弹窗：修改收件信息 -->
    <el-dialog v-model="addressModal" title="修改收货信息" width="540px" destroy-on-close>
      <el-form ref="addressFormRef" :model="addressForm" label-width="100px" :rules="addressRule">
        <el-form-item label="收件人姓名" prop="consigneeName">
          <el-input v-model="addressForm.consigneeName" maxlength="20" />
        </el-form-item>
        <el-form-item label="手机号码" prop="consigneeMobile">
          <el-input v-model="addressForm.consigneeMobile" maxlength="11" />
        </el-form-item>
        <el-form-item label="所在地区" prop="consigneeAddressPath">
          <div class="addr-select-line">
            <span>{{ addr || "未选择地区" }}</span>
            <el-button size="small" type="primary" plain @click="$refs.map.open()">选择地区</el-button>
          </div>
        </el-form-item>
        <el-form-item label="详细地址" prop="consigneeDetail">
          <el-input v-model="addressForm.consigneeDetail" placeholder="街道、门牌号等" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addressModal = false">关闭</el-button>
        <el-button type="primary" @click="editAddressSubmit">确认修改</el-button>
      </template>
    </el-dialog>

    <!-- 弹窗：打印发货单（标准出库发货单） -->
    <OrderPrintDialog
      v-model="printModal"
      :order-info="orderInfo"
      :order-price-detail="orderPriceDetail"
      :total-goods-num="totalGoodsNum"
    />

    <!-- 地图选择组件 -->
    <multipleMap ref="map" @callback="selectedRegion" />

    <!-- 预约订单退款弹窗 -->
    <el-dialog v-model="platformRefundModal" title="平台预约退款" width="500px">
      <el-form :model="platformRefundForm" label-width="95px">
        <el-form-item label="退款类型">
          <el-radio-group v-model="platformRefundForm.refundType">
            <el-radio label="UNSERVED">未服务退款</el-radio>
            <el-radio label="SERVED">已服务售后</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="退款金额">
          <el-input-number v-model="platformRefundForm.refundAmount" :min="0.01" :precision="2" />
        </el-form-item>
        <el-form-item label="退款原因">
          <el-input v-model="platformRefundForm.reason" type="textarea" :rows="3" placeholder="请输入退款原因说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="platformRefundModal = false">取消</el-button>
        <el-button type="primary" :loading="refundLoading" @click="submitPlatformRefund">确认退款</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="noShowRefundModal" title="上门爽约退款" width="500px">
      <el-form :model="noShowRefundForm" label-width="95px">
        <el-form-item label="退款金额">
          <el-input-number v-model="noShowRefundForm.refundAmount" :min="0.01" :precision="2" />
        </el-form-item>
        <el-form-item label="退款原因">
          <el-input v-model="noShowRefundForm.reason" type="textarea" :rows="3" placeholder="请输入爽约退款说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="noShowRefundModal = false">取消</el-button>
        <el-button type="primary" :loading="refundLoading" @click="submitNoShowRefund">确认退款</el-button>
      </template>
    </el-dialog>

    <!-- 右侧抽屉：订单流转日志 -->
    <OrderLogDrawer v-model="orderLogDrawer" :order-logs="orderInfo.orderLogs || []" />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import { platformRefund, noShowRefund, getAppointmentOrderDetail } from "@/api/appointment";
import * as RegExp from "@/libs/RegExp.js";

import multipleMap from "@/components/map/multiple-map";
import OrderLogDrawer from "./components/OrderLogDrawer.vue";
import OrderPrintDialog from "./components/OrderPrintDialog.vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { unitPrice, clientTypeWay } from "@/utils/filters";
import { formatCardKeyStatus } from "@/constants/cardKey";
import {
  buildOrderSteps,
  calcOrderItemsTotalNum,
  formatAppointmentSlot,
  formatConsigneeAddress,
  formatOrderPromotionText,
  getOrderStatusTagType,
  isGiftOrderItem,
  parseAppointmentFormGroups,
  parseOrderItemSpecs,
  parsePriceDetail,
  resolveOrderStepState,
} from "@lilishop/shared/utils/orderDetail";
import {
  Goods,
  Location,
  Document,
  Tickets,
  Printer,
  CopyDocument,
  ArrowLeft,
  User,
  Edit,
  Check,
} from "@element-plus/icons-vue";

defineOptions({ name: "orderDetail" });

const route = useRoute();
const router = useRouter();

const orderCancelFormRef = ref(null);
const addressFormRef = ref(null);
const map = ref(null);

const loading = ref(false);
const addr = ref("");
let regionId = "";

const allowOperation = ref({});
const sn = ref("");
const orderInfo = ref({
  order: {
    priceDetailDTO: {},
  },
  orderLogs: [],
});
const appointmentExt = ref({});
const orderLogDrawer = ref(false);

const orderCancelForm = reactive({ reason: "" });
const orderCancelModal = ref(false);

const orderCancelValidate = {
  reason: [{ required: true, message: "取消原因不能为空", trigger: "blur" }],
};

const addressModal = ref(false);
const printModal = ref(false);
const platformRefundModal = ref(false);
const noShowRefundModal = ref(false);
const refundLoading = ref(false);

const platformRefundForm = ref({
  refundType: "UNSERVED",
  refundAmount: 0,
  reason: "",
});
const noShowRefundForm = ref({
  refundAmount: 0,
  reason: "",
});

const addressForm = reactive({
  consigneeName: "",
  consigneeMobile: "",
  consigneeDetail: "",
  consigneeAddressPath: "",
  consigneeAddressIdPath: "",
});

const addressRule = {
  consigneeName: [{ required: true, message: "收货人姓名不能为空", trigger: "blur" }],
  consigneeMobile: [
    { required: true, message: "联系方式不能为空", trigger: "blur" },
    { pattern: RegExp.mobile, trigger: "blur", message: "请输入正确的手机号" },
  ],
  consigneeDetail: [{ required: true, message: "详细地址不能为空", trigger: "blur" }],
};

const data = ref([]);

const orderPriceDetail = computed(() =>
  parsePriceDetail(orderInfo.value?.order?.priceDetailDTO)
);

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
  return t === "APPOINTMENT" || route.query.orderType === "APPOINTMENT";
});
const isNonPhysicalOrder = computed(() => {
  return isVirtualOrder.value || isECouponOrder.value || isAppointmentOrder.value;
});

const totalGoodsNum = computed(() => calcOrderItemsTotalNum(data.value));

// 订单履约步骤（带时间节点与状态）
const orderSteps = computed(() => buildOrderSteps(orderInfo.value?.order));

const appointmentSlotText = computed(() =>
  formatAppointmentSlot(appointmentExt.value)
);

const appointmentFormGroups = computed(() =>
  parseAppointmentFormGroups(appointmentExt.value?.formAnswerJson)
);

const canPlatformRefund = computed(() => {
  const order = orderInfo.value?.order;
  return order && order.payStatus === "PAID" && order.orderStatus !== "CANCELLED";
});
const canNoShowRefund = computed(() => canPlatformRefund.value);

const ecouponCardKeyDelivered = computed(() => {
  return (data.value || []).some((item) => item.cardKeyDelivered);
});
const ecouponCardKeyRows = computed(() => {
  const rows = [];
  (data.value || []).forEach((item) => {
    (item.cardKeys || []).forEach((ck) => {
      rows.push({ ...ck });
    });
  });
  return rows;
});

function isStepFinished(sIdx) {
  return resolveOrderStepState(orderInfo.value?.order?.orderStatus, sIdx).finished;
}

function getStepStateClass(sIdx) {
  return resolveOrderStepState(orderInfo.value?.order?.orderStatus, sIdx).stateClass;
}

function formatAddress(path, detail) {
  return formatConsigneeAddress(path, detail);
}

function parseSpecs(specs) {
  return parseOrderItemSpecs(specs);
}

function isGiftItem(row) {
  return isGiftOrderItem(row);
}

function getPromotionText(row) {
  return formatOrderPromotionText(row);
}

function copyText(text, label = "内容") {
  if (!text) return;
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      ElMessage.success(`${label}已复制到剪贴板`);
    });
  } else {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    ElMessage.success(`${label}已复制到剪贴板`);
  }
}

function copyCardKey(row) {
  const text = `卡号：${row.cardNo || ""}\n卡密：${row.cardSecret || ""}`;
  copyText(text, "卡密信息");
}

function goBack() {
  router.back();
}

function confirmPrice() {
  ElMessageBox.confirm(
    "您确定要线下收款吗？该操作涉及库存变更，提交后请稍候刷新列表",
    "确认线下收款",
    { type: "warning" }
  )
    .then(() => {
      API_Order.orderPay(sn.value).then((res) => {
        if (res.success) {
          ElMessage.success("收款成功");
          getDataList();
        }
      });
    })
    .catch(() => {});
}

function getDataList() {
  loading.value = true;
  API_Order.orderDetail(sn.value)
    .then((res) => {
      if (res.success && res.result) {
        orderInfo.value = res.result;
        allowOperation.value = res.result.allowOperationVO || {};
        data.value = res.result.orderItems || [];
        if (isAppointmentOrder.value) {
          loadAppointmentExt();
        }
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function loadAppointmentExt() {
  getAppointmentOrderDetail(sn.value)
    .then((res) => {
      if (res.success) {
        appointmentExt.value = res.result || {};
      }
    })
    .catch(() => {
      appointmentExt.value = {};
    });
}

function selectedRegion(val) {
  if (val.type === "select") {
    addr.value = val.data.map((item) => item.name).join(",");
    regionId = val.data.map((item) => item.id).join(",");
  } else {
    addr.value = val.data.addr;
    regionId = val.data.addrId;
  }
}

function orderCancel() {
  orderCancelModal.value = true;
}

function orderCancelSubmit() {
  orderCancelFormRef.value.validate((valid) => {
    if (valid) {
      API_Order.orderCancel(sn.value, orderCancelForm).then((res) => {
        if (res.success) {
          ElMessage.success("取消成功");
          getDataList();
        }
        orderCancelModal.value = false;
      });
    }
  });
}

function openPlatformRefund() {
  platformRefundForm.value = {
    refundType: "UNSERVED",
    refundAmount: orderInfo.value?.order?.flowPrice || 0,
    reason: "",
  };
  platformRefundModal.value = true;
}

function submitPlatformRefund() {
  if (!platformRefundForm.value.reason) {
    ElMessage.warning("请填写退款原因");
    return;
  }
  refundLoading.value = true;
  platformRefund(sn.value, platformRefundForm.value)
    .then((res) => {
      if (res.success) {
        ElMessage.success("退款成功");
        platformRefundModal.value = false;
        getDataList();
      }
    })
    .finally(() => {
      refundLoading.value = false;
    });
}

function openNoShowRefund() {
  noShowRefundForm.value = {
    refundAmount: orderInfo.value?.order?.flowPrice || 0,
    reason: "",
  };
  noShowRefundModal.value = true;
}

function submitNoShowRefund() {
  if (!noShowRefundForm.value.reason) {
    ElMessage.warning("请填写退款原因");
    return;
  }
  refundLoading.value = true;
  noShowRefund(sn.value, noShowRefundForm.value)
    .then((res) => {
      if (res.success) {
        ElMessage.success("退款成功");
        noShowRefundModal.value = false;
        getDataList();
      }
    })
    .finally(() => {
      refundLoading.value = false;
    });
}

function printOrder() {
  printModal.value = true;
}

function editAddress() {
  addressModal.value = true;
  addr.value = orderInfo.value.order.consigneeAddressPath;
  regionId = orderInfo.value.order.consigneeAddressIdPath;
  addressForm.consigneeName = orderInfo.value.order.consigneeName;
  addressForm.consigneeMobile = orderInfo.value.order.consigneeMobile;
  addressForm.consigneeDetail = orderInfo.value.order.consigneeDetail;
  addressForm.consigneeAddressPath = orderInfo.value.order.consigneeAddressPath;
  addressForm.consigneeAddressIdPath = orderInfo.value.order.consigneeAddressIdPath;
}

function editAddressSubmit() {
  if (!regionId) {
    ElMessage.error("请选择地区");
    return;
  }
  addressForm.consigneeAddressPath = addr.value;
  addressForm.consigneeAddressIdPath = regionId;
  addressFormRef.value.validate((valid) => {
    if (valid) {
      API_Order.editOrderConsignee(sn.value, addressForm).then((res) => {
        if (res.success) {
          ElMessage.success("收货地址修改成功");
          addressModal.value = false;
          getDataList();
        }
      });
    }
  });
}

watch(
  () => route.query,
  () => {
    sn.value = route.query.sn;
    getDataList();
  }
);

onMounted(() => {
  sn.value = route.query.sn;
  getDataList();
});
</script>

<style lang="scss" scoped src="./orderDetail.scss"></style>
