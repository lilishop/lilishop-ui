<template>
  <div class="order-detail" v-if="order.order">
    <UserCenterLayout>
      <!-- 顶部状态与进度 -->
      <section class="status-section">
        <div class="status-top">
          <div class="status-main">
            <button type="button" class="back-link" @click="goBackOrderList">‹ 返回我的订单</button>
            <div class="status-headline">
              <h1 class="status-title" :class="statusToneClass">{{ order.orderStatusValue }}</h1>
              <button
                v-if="progressList.length"
                type="button"
                class="log-trigger"
                @click="logDrawerVisible = true"
              >
                订单记录 ({{ progressList.length }}) ›
              </button>
            </div>
            <div class="status-meta">
              <span>订单号 {{ order.order.sn }}</span>
              <button type="button" class="inline-action" @click="copyText(order.order.sn)">复制</button>
              <span class="meta-dot" aria-hidden="true">·</span>
              <span>下单时间 {{ order.order.createTime }}</span>
              <template v-if="order.order.orderStatus === 'CANCELLED' && order.order.cancelReason">
                <span class="meta-dot" aria-hidden="true">·</span>
                <span>取消原因：{{ order.order.cancelReason }}</span>
              </template>
            </div>
          </div>

          <div
            v-if="hasStatusActions"
            class="status-actions"
          >
            <el-button
              v-if="order.allowOperationVO.pay"
              type="primary"
              size="small"
              @click="goPay(order.order.sn)"
            >
              去支付
            </el-button>
            <el-button
              v-if="order.allowOperationVO.rog"
              type="primary"
              size="small"
              @click="received(order.order.sn)"
            >
              确认收货
            </el-button>
            <el-button
              v-if="hasLogisticsEntry"
              size="small"
              @click="logisticsList()"
            >
              查看物流
            </el-button>
            <el-button
              v-if="order.allowOperationVO.cancel"
              size="small"
              @click="handleCancelOrder(order.order.sn)"
            >
              取消订单
            </el-button>
          </div>
        </div>

        <!-- 简洁横向进度条 -->
        <ol
          v-if="timelineSteps.length"
          class="order-timeline"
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

        <div v-if="order.order.verificationCode && !isECouponOrder" class="verify-strip">
          <span class="verify-label">核验码</span>
          <span class="verify-code">{{ order.order.verificationCode }}</span>
          <button type="button" class="inline-action" @click="copyText(order.order.verificationCode)">复制</button>
        </div>
      </section>

      <!-- 基础信息紧凑分栏汇总 -->
      <section class="info-summary" :class="{ 'is-two-col': infoColumnCount === 2 }">
        <div
          v-if="order.order.deliveryMethod === 'LOGISTICS' && !isNonPhysicalOrder"
          class="info-col"
        >
          <h2 class="info-col-title">收货信息</h2>
          <dl class="info-dl">
            <div class="info-item">
              <dt>收货人</dt>
              <dd>{{ order.order.consigneeName }} {{ $filters.secrecyMobile(order.order.consigneeMobile) }}</dd>
            </div>
            <div class="info-item">
              <dt>收货地址</dt>
              <dd>{{ $filters.unitAddress(order.order.consigneeAddressPath) }} {{ order.order.consigneeDetail }}</dd>
            </div>
            <div v-if="order.order.remark" class="info-item">
              <dt>买家备注</dt>
              <dd>{{ order.order.remark }}</dd>
            </div>
          </dl>
        </div>

        <div v-else-if="order.order.deliveryMethod === 'SELF_PICK_UP'" class="info-col">
          <h2 class="info-col-title">自提点信息</h2>
          <dl class="info-dl">
            <div class="info-item">
              <dt>自提点</dt>
              <dd>{{ order.order.storeAddressPath }}</dd>
            </div>
            <div class="info-item">
              <dt>联系方式</dt>
              <dd>{{ order.order.storeAddressMobile }}</dd>
            </div>
          </dl>
        </div>

        <div v-if="!order.order.verificationCode && !isNonPhysicalOrder" class="info-col">
          <h2 class="info-col-title">配送信息</h2>
          <dl class="info-dl">
            <div class="info-item">
              <dt>配送方式</dt>
              <dd>{{ displayDeliveryMethodValue }}</dd>
            </div>
            <div v-if="order.order.deliveryMethod === 'LOGISTICS' && !isNoDeliveryOrder" class="info-item">
              <dt>配送状态</dt>
              <dd>{{ order.deliverStatusValue }}</dd>
            </div>
            <template v-if="isNoDeliveryOrder">
              <div v-if="noDeliveryShipTime" class="info-item">
                <dt>发货时间</dt>
                <dd>{{ noDeliveryShipTime }}</dd>
              </div>
              <div v-if="noDeliveryRemark" class="info-item">
                <dt>配送说明</dt>
                <dd>{{ noDeliveryRemark }}</dd>
              </div>
            </template>
            <template v-else-if="orderPackage.length > 0">
              <div class="info-item">
                <dt>包裹进度</dt>
                <dd>
                  共 {{ orderPackage.length }} 个包裹
                  <button type="button" class="inline-action" @click="logisticsList()">查看物流 ›</button>
                </dd>
              </div>
            </template>
            <template v-else-if="logistics">
              <div class="info-item">
                <dt>快递单号</dt>
                <dd>
                  {{ logistics.shipper || "物流" }} {{ logistics.logisticCode || "-" }}
                  <button type="button" class="inline-action" @click="logisticsList()">查看轨迹 ›</button>
                </dd>
              </div>
            </template>
          </dl>
        </div>

        <div class="info-col">
          <h2 class="info-col-title">付款与发票</h2>
          <dl class="info-dl">
            <div class="info-item">
              <dt>支付方式</dt>
              <dd>{{ order.paymentMethodValue || "-" }}</dd>
            </div>
            <div class="info-item">
              <dt>付款状态</dt>
              <dd>{{ order.payStatusValue || "-" }}</dd>
            </div>
            <div v-if="order.order.payStatus === 'PAID'" class="info-item">
              <dt>发票信息</dt>
              <dd>
                <template v-if="hasValidReceipt()">
                  <span>{{ formatReceiptType(order.receipt) }} · {{ formatReceiptHeaderType(order.receipt) }}</span>
                  <button
                    v-if="Number(order.receipt.receiptStatus) === 1"
                    type="button"
                    class="inline-action"
                    @click="viewReceiptInvoice(order.receipt)"
                  >
                    查看发票
                  </button>
                </template>
                <span v-else class="muted-value">未开发票</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- 仅在存在有效发票时补充完整抬头与税号明细 -->
      <section v-if="order.order.payStatus === 'PAID' && hasValidReceipt()" class="detail-section receipt-detail">
        <div class="section-head">
          <h2 class="section-title">发票明细</h2>
          <button
            v-if="Number(order.receipt.receiptStatus) === 1"
            type="button"
            class="inline-action"
            @click="viewReceiptInvoice(order.receipt)"
          >
            查看电子发票 ›
          </button>
        </div>
        <div class="receipt-grid">
          <div class="receipt-kv">
            <span>发票类型</span>
            <strong>{{ formatReceiptType(order.receipt) }}</strong>
          </div>
          <div class="receipt-kv">
            <span>发票抬头</span>
            <strong>{{ formatReceiptHeaderType(order.receipt) }}</strong>
          </div>
          <div v-if="isPersonalReceipt(order.receipt) && order.receipt.personalName" class="receipt-kv">
            <span>个人名称</span>
            <strong>{{ order.receipt.personalName }}</strong>
          </div>
          <div v-if="order.receipt.companyName" class="receipt-kv">
            <span>单位名称</span>
            <strong>{{ order.receipt.companyName }}</strong>
          </div>
          <div v-if="order.receipt.taxpayerId" class="receipt-kv">
            <span>纳税人识别号</span>
            <strong>{{ order.receipt.taxpayerId }}</strong>
          </div>
          <div v-if="order.receipt.receiptContent" class="receipt-kv">
            <span>发票内容</span>
            <strong>{{ order.receipt.receiptContent }}</strong>
          </div>
          <div v-if="order.receipt.companyAddress" class="receipt-kv">
            <span>单位地址</span>
            <strong>{{ order.receipt.companyAddress }}</strong>
          </div>
          <div v-if="order.receipt.companyPhone" class="receipt-kv">
            <span>单位电话</span>
            <strong>{{ order.receipt.companyPhone }}</strong>
          </div>
          <div v-if="order.receipt.bankName" class="receipt-kv">
            <span>开户银行</span>
            <strong>{{ order.receipt.bankName }}</strong>
          </div>
          <div v-if="order.receipt.bankAccount" class="receipt-kv">
            <span>银行账号</span>
            <strong>{{ order.receipt.bankAccount }}</strong>
          </div>
          <div v-if="order.receipt.receiptPhone" class="receipt-kv">
            <span>收票人手机</span>
            <strong>{{ order.receipt.receiptPhone }}</strong>
          </div>
          <div v-if="order.receipt.receiptEmail" class="receipt-kv">
            <span>收票人邮箱</span>
            <strong>{{ order.receipt.receiptEmail }}</strong>
          </div>
        </div>
      </section>

      <!-- 卡密信息（当前订单 orderItems；满赠赠品卡密在赠品子单详情查看） -->
      <section v-if="hasCardKeySection" class="detail-section ecoupon-card-keys">
        <div class="section-head">
          <h2 class="section-title">卡密信息</h2>
          <el-button
            v-if="ecouponCardKeyRows.length"
            class="ecoupon-card-keys-pc"
            size="small"
            @click="copyAllCardKeys"
          >
            复制全部卡密
          </el-button>
        </div>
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
          <template v-else-if="line.cardKeys.length">
            <div class="ecoupon-card-keys-mobile">
              <el-button type="primary" @click="cardKeyDialogVisible = true">查看卡密</el-button>
            </div>
            <div class="ecoupon-card-keys-pc">
              <el-table border stripe :data="lineCardKeyRows(line)" style="width: 100%">
                <el-table-column type="index" label="序号" width="60" align="center" class-name="tabular-cell" />
                <el-table-column prop="cardNo" label="卡号" min-width="140" show-overflow-tooltip class-name="tabular-cell" />
                <el-table-column prop="cardSecret" label="卡密" min-width="120" show-overflow-tooltip class-name="tabular-cell" />
                <el-table-column prop="allocatedTime" label="发卡时间" width="175" class-name="tabular-cell" />
                <el-table-column label="操作" width="120" align="center">
                  <template #default="{ row }">
                    <el-button v-if="row" link type="primary" @click="copyCardKey(row)">复制</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </template>
        </div>
      </section>

      <!-- 商品清单与费用汇总 -->
      <section class="detail-section goods-section">
        <div class="section-head">
          <button type="button" class="shop-link-btn" @click="shopPage(order.order.storeId)">
            {{ order.order.storeName }} ›
          </button>
          <span class="goods-count-note">共 {{ order.order.goodsNum }} 件商品</span>
        </div>

        <div class="goods-list">
          <div
            v-for="(goods, goodsIndex) in order.orderItems"
            :key="goods.sn || goods.id || goodsIndex"
            class="goods-row"
          >
            <button
              type="button"
              class="goods-thumb-btn"
              :aria-label="goods.goodsName ? `查看 ${goods.goodsName} 详情` : '查看商品详情'"
              @click="goodsDetail(goods.skuId, goods.goodsId)"
            >
              <img
                class="goods-thumb"
                :src="goods.image"
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </button>

            <div class="goods-info">
              <button
                type="button"
                class="goods-name"
                @click="goodsDetail(goods.skuId, goods.goodsId)"
              >
                <span v-if="isGiftItem(goods)" class="gift-mark">赠品</span>
                {{ goods.goodsName }}
              </button>
              <p v-if="formatItemSpecs(goods.specs)" class="goods-specs">
                {{ formatItemSpecs(goods.specs) }}
              </p>
              <p v-if="goodsRefundNote(goods)" class="goods-refund-note">
                {{ goodsRefundNote(goods) }}
              </p>
            </div>

            <div class="goods-price">
              <template v-if="isGiftItem(goods)">
                <span class="unit-price gift-original-price">
                  ¥{{ $filters.unitPrice(goods.goodsPrice) }}
                </span>
                <span class="subtotal gift-subtotal">赠品 ¥0.00 × {{ goods.num }}</span>
              </template>
              <template v-else>
                <span class="unit-price">
                  ¥{{ $filters.unitPrice(goods.goodsPrice) }} × {{ goods.num }}
                </span>
                <span class="subtotal">¥{{ $filters.unitPrice(goods.goodsPrice * goods.num) }}</span>
              </template>
            </div>

            <div class="goods-actions">
              <template v-if="!isGiftItem(goods)">
                <el-button
                  v-if="canEvaluateGoods(goods)"
                  size="small"
                  @click="comment(order.order.sn, goodsIndex)"
                >
                  评价
                </el-button>
                <el-button
                  v-if="canApplyGoodsAfterSale(goods)"
                  size="small"
                  @click="applyAfterSale(goods.sn)"
                >
                  申请售后
                </el-button>
                <span
                  v-if="!canEvaluateGoods(goods) && !canApplyGoodsAfterSale(goods) && goodsFallbackStatus(goods)"
                  class="goods-state-text"
                >
                  {{ goodsFallbackStatus(goods) }}
                </span>
              </template>
              <template v-else>
                <span class="gift-action-tip">随单赠送</span>
              </template>
            </div>
          </div>
        </div>

        <div class="order-price">
          <div class="price-row">
            <span>商品总价（共 {{ order.order.goodsNum }} 件）</span>
            <span>¥{{ $filters.unitPrice(order.order.goodsPrice) }}</span>
          </div>
          <div v-if="!isECouponOrder" class="price-row">
            <span>运费</span>
            <span>
              {{ Number(order.order.freightPrice) > 0 ? `+¥${$filters.unitPrice(order.order.freightPrice)}` : "¥0.00" }}
            </span>
          </div>
          <div v-if="order.order.priceDetailDTO && order.order.priceDetailDTO.couponPrice" class="price-row">
            <span>优惠券</span>
            <span>-¥{{ $filters.unitPrice(order.order.priceDetailDTO.couponPrice || 0) }}</span>
          </div>
          <div v-if="order.order.priceDetailDTO && order.order.priceDetailDTO.giftCardPrice" class="price-row">
            <span>礼品卡抵扣</span>
            <span>-¥{{ $filters.unitPrice(order.order.priceDetailDTO.giftCardPrice || 0) }}</span>
          </div>
          <div v-if="order.order.discountPrice" class="price-row">
            <span>活动优惠</span>
            <span>-¥{{ $filters.unitPrice(order.order.discountPrice) }}</span>
          </div>
          <div v-if="order.order.priceDetailDTO && order.order.priceDetailDTO.updatePrice" class="price-row">
            <span>修改价格</span>
            <span>¥{{ $filters.unitPrice(order.order.priceDetailDTO.updatePrice) }}</span>
          </div>
          <div class="price-row is-total">
            <span>{{ order.order.payStatus === "PAID" ? "实付金额" : "应付金额" }}</span>
            <span class="actual-price">¥{{ $filters.unitPrice(order.order.flowPrice) }}</span>
          </div>
          <div v-if="totalRefundAmount > 0" class="price-row is-refund">
            <span>已退金额</span>
            <span class="refund-price">-¥{{ $filters.unitPrice(totalRefundAmount) }}</span>
          </div>
        </div>
      </section>

      <!-- 取消订单弹窗 -->
      <el-dialog v-model="cancelAvail" title="请选择取消订单原因" width="460px">
        <el-alert
          v-if="order.order?.pickupCardId"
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

      <!-- 物流信息右侧抽屉 -->
      <el-drawer
        v-model="logisticsModal"
        title="物流信息"
        direction="rtl"
        size="520px"
        class="detail-drawer"
      >
        <div class="drawer-body">
          <div class="drawer-order-meta">
            <span>订单号 {{ order.order.sn }}</span>
            <button type="button" class="inline-action" @click="copyText(order.order.sn)">复制</button>
          </div>

          <template v-if="orderPackage.length > 0">
            <div
              v-for="(packageItem, packageIndex) in orderPackage"
              :key="packageItem.id || packageItem.packageNo || packageIndex"
              class="package-block"
            >
              <div class="package-head">
                <span class="package-index">包裹 {{ packageIndex + 1 }}</span>
                <span class="package-mode">{{ getFulfillmentModeLabel(packageItem.fulfillmentMode) }}</span>
              </div>

              <dl class="package-dl">
                <template v-if="isNoDeliveryPackage(packageItem)">
                  <div class="package-kv">
                    <dt>配送方式</dt>
                    <dd>无需配送</dd>
                  </div>
                  <div v-if="packageItem.logisticsTime" class="package-kv">
                    <dt>发货时间</dt>
                    <dd>{{ packageItem.logisticsTime }}</dd>
                  </div>
                  <div v-if="packageItem.deliveryRemark" class="package-kv">
                    <dt>配送说明</dt>
                    <dd>{{ packageItem.deliveryRemark }}</dd>
                  </div>
                </template>
                <template v-else>
                  <div class="package-kv">
                    <dt>物流公司</dt>
                    <dd>{{ packageItem.logisticsName || "-" }}</dd>
                  </div>
                  <div class="package-kv">
                    <dt>快递单号</dt>
                    <dd>
                      <span>{{ packageItem.logisticsNo || "-" }}</span>
                      <button
                        v-if="packageItem.logisticsNo"
                        type="button"
                        class="inline-action"
                        @click="copyText(packageItem.logisticsNo)"
                      >
                        复制
                      </button>
                    </dd>
                  </div>
                </template>
              </dl>

              <div v-if="packageItem.orderPackageItemList && packageItem.orderPackageItemList.length" class="package-goods">
                <div class="package-sub-title">包裹商品</div>
                <div
                  v-for="(item, itemIdx) in packageItem.orderPackageItemList"
                  :key="itemIdx"
                  class="package-goods-row"
                >
                  <span class="package-goods-name">{{ item.goodsName }}</span>
                  <span class="package-goods-qty">× {{ item.deliverNumber }}</span>
                </div>
              </div>

              <div v-if="!isNoDeliveryPackage(packageItem)" class="package-traces">
                <div class="package-sub-title">物流轨迹</div>
                <ul v-if="packageItem.traces && packageItem.traces.traces && packageItem.traces.traces.length" class="trace-list">
                  <li v-for="(trace, traceIdx) in packageItem.traces.traces" :key="traceIdx" class="trace-item">
                    <div class="trace-text">{{ trace.AcceptStation || trace.remark }}</div>
                    <div class="trace-time">{{ trace.AcceptTime || trace.acceptTime }}</div>
                  </li>
                </ul>
                <div v-else class="trace-empty">暂无物流轨迹信息</div>
              </div>
            </div>
          </template>

          <div v-else-if="logistics" class="package-block">
            <dl class="package-dl">
              <div class="package-kv">
                <dt>物流公司</dt>
                <dd>{{ logistics.shipper || "-" }}</dd>
              </div>
              <div class="package-kv">
                <dt>快递单号</dt>
                <dd>
                  <span>{{ logistics.logisticCode || "-" }}</span>
                  <button
                    v-if="logistics.logisticCode"
                    type="button"
                    class="inline-action"
                    @click="copyText(logistics.logisticCode)"
                  >
                    复制
                  </button>
                </dd>
              </div>
            </dl>
            <div class="package-traces">
              <div class="package-sub-title">物流轨迹</div>
              <ul v-if="logistics.traces && logistics.traces.length" class="trace-list">
                <li v-for="(trace, traceIdx) in logistics.traces" :key="traceIdx" class="trace-item">
                  <div class="trace-text">{{ trace.AcceptStation }}</div>
                  <div class="trace-time">{{ trace.AcceptTime }}</div>
                </li>
              </ul>
              <div v-else class="trace-empty">暂无物流轨迹信息</div>
            </div>
          </div>

          <div v-else class="trace-empty">暂无物流信息</div>
        </div>
      </el-drawer>

      <!-- 订单操作记录右侧抽屉 -->
      <el-drawer
        v-model="logDrawerVisible"
        title="订单记录"
        direction="rtl"
        size="460px"
        class="detail-drawer"
      >
        <div class="drawer-body">
          <div class="drawer-order-meta">
            <span>订单号 {{ order.order.sn }}</span>
          </div>
          <ul v-if="progressList.length" class="trace-list">
            <li
              v-for="(progress, index) in reversedProgressList"
              :key="index"
              class="trace-item"
              :class="{ 'is-latest': index === 0 }"
            >
              <div class="trace-text">{{ progress.message }}</div>
              <div class="trace-time">{{ progress.createTime }}</div>
            </li>
          </ul>
          <div v-else class="trace-empty">暂无订单记录</div>
        </div>
      </el-drawer>

      <!-- 移动端查看卡密 -->
      <el-dialog v-model="cardKeyDialogVisible" title="卡密信息" width="92%" class="card-key-mobile-dialog">
        <div v-for="(row, idx) in ecouponCardKeyRows" :key="idx" class="card-key-mobile-item">
          <p><strong>卡号：</strong>{{ row.cardNo }}</p>
          <p><strong>卡密：</strong>{{ row.cardSecret }}</p>
          <el-button size="small" link type="primary" @click="copyCardKey(row)">复制</el-button>
        </div>
        <template #footer>
          <el-button @click="copyAllCardKeys">复制全部</el-button>
          <el-button type="primary" @click="cardKeyDialogVisible = false">关闭</el-button>
        </template>
      </el-dialog>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import {
  orderDetail,
  getTraces,
  sureReceived,
  cancelOrder,
  getPackage,
} from "@/api/order.js";
import { afterSaleReason, receiptDetail } from "@/api/member";
import {
  isECouponOrder as checkECouponOrder,
  collectCardKeyFulfillLines,
  orderHasCardKeySection,
  flattenOrderCardKeys,
  cardKeyFulfillAlertType,
  resolveCardKeyFulfillMessage,
} from "@/constants/goodsType";
import {
  isNoDeliveryPackage,
  isNoDeliveryOrder as checkNoDeliveryOrder,
  getFulfillmentModeLabel,
} from "@/utils/orderFulfill";

/**
 * 订单详情：E_COUPON 展示 orderItems[].cardKeys，屏蔽售后/物流（FR-B-03 / FR-B-04）。
 * 移动端已完成订单用 Dialog 查看卡密（原型 P-09 / D-01）。
 */
defineOptions({ name: "order-detail" });

const route = useRoute();
const router = useRouter();

const order = ref({});
const progressList = ref([]);
const logistics = ref("");
const cardKeyDialogVisible = ref(false);
const cancelParams = reactive({
  orderSn: "",
  reason: "",
});
const cancelAvail = ref(false);
const cancelReason = ref([]);
const orderPackage = ref([]);
const packageTraceList = ref([]);
const logisticsModal = ref(false);
const logDrawerVisible = ref(false);

/** 电子卡券订单：无物流/核验码，卡密数据来自 API-B-01 orderItems[].cardKeys */
const isECouponOrder = computed(() => checkECouponOrder(order.value?.order?.orderType));
const isVirtualOrder = computed(() => order.value?.order?.orderType === "VIRTUAL");
const isNonPhysicalOrder = computed(() => isVirtualOrder.value || isECouponOrder.value);

/** 是否展示卡密区块（仅当前订单 orderItems） */
const hasCardKeySection = computed(() =>
  orderHasCardKeySection({
    orderItems: order.value.orderItems,
    isECouponOrder: isECouponOrder.value,
  })
);
const cardKeyFulfillLines = computed(() => collectCardKeyFulfillLines(order.value.orderItems));
const ecouponCardKeyRows = computed(() => flattenOrderCardKeys(order.value.orderItems, false));

/** 商家以无需配送方式发货（包裹 fulfillmentMode=NO_DELIVERY） */
const isNoDeliveryOrder = computed(() => checkNoDeliveryOrder(orderPackage.value));
const displayDeliveryMethodValue = computed(() => {
  if (isNoDeliveryOrder.value) return "无需配送";
  return order.value?.deliveryMethodValue || "-";
});
const noDeliveryPackages = computed(() => (orderPackage.value || []).filter(isNoDeliveryPackage));
const noDeliveryRemark = computed(() => {
  const pkg = noDeliveryPackages.value.find((p) => p.deliveryRemark);
  return pkg?.deliveryRemark || "";
});
const noDeliveryShipTime = computed(() => {
  const pkg = noDeliveryPackages.value[0];
  return pkg?.logisticsTime || "";
});

/** 是否有可展示的物流抽屉入口 */
const hasLogisticsEntry = computed(() => {
  if (isNonPhysicalOrder.value) return false;
  return Boolean(
    order.value?.allowOperationVO?.showLogistics ||
      orderPackage.value.length > 0 ||
      logistics.value
  );
});

/** 顶部是否存在任意主次操作按钮 */
const hasStatusActions = computed(() => {
  const allow = order.value?.allowOperationVO || {};
  return Boolean(allow.pay || allow.rog || allow.cancel || hasLogisticsEntry.value);
});

/** 状态标题语义色调 */
const statusToneClass = computed(() => {
  const status = order.value?.order?.orderStatus;
  if (status === "COMPLETED") return "is-success";
  if (status === "CANCELLED") return "is-muted";
  if (status === "UNPAID") return "is-danger";
  return "is-progress";
});

/** 基础信息分栏数量：无收货/配送信息的虚拟或卡券订单自适应为两列或单列 */
const infoColumnCount = computed(() => {
  const cur = order.value?.order;
  if (!cur) return 3;
  let count = 1;
  if (
    (cur.deliveryMethod === "LOGISTICS" && !isNonPhysicalOrder.value) ||
    cur.deliveryMethod === "SELF_PICK_UP"
  ) {
    count += 1;
  }
  if (!cur.verificationCode && !isNonPhysicalOrder.value) {
    count += 1;
  }
  return count;
});

/** 订单全量操作日志按最新在前排列，用于右侧抽屉展示 */
const reversedProgressList = computed(() => progressList.value.slice().reverse());

/** 汇总所有已支付子订单的累计退款金额 */
const totalRefundAmount = computed(() => {
  const cur = order.value?.order;
  if (!cur || cur.payStatus !== "PAID" || !Array.isArray(order.value?.orderItems)) return 0;
  return order.value.orderItems.reduce((sum, item) => sum + (Number(item?.refundPrice) || 0), 0);
});

/**
 * 从订单日志中按关键词匹配最早或最晚节点时间，用于补齐主表缺少的时间戳
 * @param {string} keyword 日志关键词
 * @param {boolean} latest 是否取最后一条匹配记录
 * @returns {string} 匹配到的时间字符串
 */
function findLogTime(keyword, latest = false) {
  const list = progressList.value || [];
  const matches = list.filter((item) => item?.message && String(item.message).includes(keyword));
  if (!matches.length) return "";
  return (latest ? matches[matches.length - 1] : matches[0]).createTime || "";
}

/** 面向买家的简洁横向进度节点（提交订单 → 付款成功 → 商家发货 → 交易完成） */
const timelineSteps = computed(() => {
  const cur = order.value?.order;
  if (!cur) return [];
  const status = cur.orderStatus;
  const isPaid = cur.payStatus === "PAID";

  if (status === "CANCELLED") {
    return [
      { key: "created", label: "提交订单", time: cur.createTime, state: "done" },
      {
        key: "cancelled",
        label: "订单已关闭",
        time: cur.updateTime || findLogTime("取消", true) || findLogTime("关闭", true),
        state: "muted",
      },
    ];
  }

  const paidTime = cur.paymentTime || (isPaid ? findLogTime("付款") : "");
  const isShipped =
    ["DELIVERED", "PARTS_DELIVERED", "COMPLETED", "TAKE", "STAY_PICKED_UP"].includes(status) ||
    orderPackage.value.length > 0;
  const firstPackageTime = orderPackage.value[0]?.logisticsTime || "";
  const shipTime = cur.logisticsTime || firstPackageTime || (isShipped ? findLogTime("发货") : "");
  const isCompleted = status === "COMPLETED";
  const completeTime = cur.completeTime || (isCompleted ? findLogTime("完成", true) : "");

  const fulfillLabel = isNonPhysicalOrder.value
    ? "订单履约"
    : cur.deliveryMethod === "SELF_PICK_UP"
    ? "备货待提"
    : "商家发货";

  return [
    { key: "created", label: "提交订单", time: cur.createTime, state: "done" },
    {
      key: "paid",
      label: "付款成功",
      time: paidTime,
      state: isPaid ? "done" : "current",
    },
    {
      key: "shipped",
      label: fulfillLabel,
      time: shipTime,
      state: isShipped ? "done" : isPaid ? "current" : "pending",
    },
    {
      key: "completed",
      label: "交易完成",
      time: completeTime,
      state: isCompleted ? "done" : isShipped ? "current" : "pending",
    },
  ];
});

/**
 * 返回我的订单列表页
 */
function goBackOrderList() {
  router.push({ name: "MyOrder" });
}

/**
 * 将订单项 JSON 规格字段解析为简洁可读文案，跳过图片和无关字段
 * @param {string} rawSpecs 原始规格 JSON 或文本
 * @returns {string} 格式化后的规格文本
 */
function formatItemSpecs(rawSpecs) {
  if (!rawSpecs) return "";
  const trimmed = String(rawSpecs).trim();
  if (!trimmed.startsWith("{")) return trimmed;
  try {
    const obj = JSON.parse(trimmed);
    const parts = [];
    for (const [key, val] of Object.entries(obj)) {
      if (key === "images" || val === null || val === undefined) continue;
      if (typeof val === "object") continue;
      const text = String(val).trim();
      if (!text) continue;
      parts.push(`${key}：${text}`);
    }
    return parts.join(" / ");
  } catch {
    return "";
  }
}

/**
 * 组装商品行退款提示文案，仅在已支付订单且发生退款或退款中时展示
 * @param {object} goods 订单商品项
 * @returns {string} 退款提示文案
 */
function goodsRefundNote(goods) {
  if (!goods || order.value?.order?.payStatus !== "PAID") return "";
  const statusMap = {
    ALL_REFUND: "已全部退款",
    PART_REFUND: "已部分退款",
    REFUNDING: "退款处理中",
  };
  const label = statusMap[goods.isRefund];
  if (!label) return "";
  const refunded = Number(goods.refundPrice) || 0;
  return refunded > 0 ? `${label} · 已退 ¥${refunded.toFixed(2)}` : label;
}

/**
 * 当商品行无评价/售后操作按钮时，在操作列补齐清晰的状态说明避免留白错位
 * @param {object} goods 订单商品项
 * @returns {string} 状态文案
 */
function goodsFallbackStatus(goods) {
  if (!goods) return "";
  if (goods.isRefund === "ALL_REFUND") return "已全部退款";
  if (goods.isRefund === "REFUNDING") return "退款处理中";
  if (goods.commentStatus === "FINISHED") return "已评价";
  return "";
}

function lineCardKeyRows(line) {
  return line.cardKeys || [];
}

function copyCardKey(row) {
  const text = `卡号：${row.cardNo || ""}\n卡密：${row.cardSecret || ""}`;
  copyText(text);
}

function copyAllCardKeys() {
  const text = ecouponCardKeyRows.value
    .map((row, i) => `${i + 1}. 卡号：${row.cardNo || ""}  卡密：${row.cardSecret || ""}`)
    .join("\n");
  copyText(text || "");
}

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

function isVatSpecialReceipt(receipt) {
  if (!receipt) return false;
  const rt = receipt.receiptType != null ? String(receipt.receiptType).trim() : "";
  if (rt === "2" || rt === "增值税专用发票" || receipt.invoiceKind === "VAT_SPECIAL") {
    return true;
  }
  return false;
}

function isPersonalReceipt(receipt) {
  return !isVatSpecialReceipt(receipt);
}

function formatReceiptType(receipt) {
  if (!receipt) return "";
  const rt = receipt.receiptType != null ? String(receipt.receiptType).trim() : "";
  if (rt === "电子普通发票" || rt === "增值税专用发票") return rt;
  return isVatSpecialReceipt(receipt) ? "增值税专用发票" : "电子普通发票";
}

function formatReceiptHeaderType(receipt) {
  if (!receipt) return "";
  if (isVatSpecialReceipt(receipt)) return "单位";
  if (receipt.taxpayerId) return "单位";
  return "个人";
}

function hasValidReceipt() {
  const receipt = order.value && order.value.receipt;
  if (!receipt) return false;
  const content = receipt.receiptContent ? String(receipt.receiptContent).trim() : "";
  const title = receipt.receiptTitle ? String(receipt.receiptTitle).trim() : "";
  const taxpayerId = receipt.taxpayerId ? String(receipt.taxpayerId).trim() : "";
  if (content === "不开发票") return false;
  return Boolean(content || title || taxpayerId);
}

function getInvoiceAddress(receipt) {
  if (!receipt) return "";
  return receipt.invoiceAddress || receipt.invoiceFileUrl || "";
}

function viewReceiptInvoice(receipt) {
  const invoiceAddress = getInvoiceAddress(receipt);
  if (!invoiceAddress) {
    Message.warning("暂无发票附件");
    return;
  }
  window.open(invoiceAddress, "_blank", "noopener,noreferrer");
}

function goodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

function shopPage(id) {
  router.push({
    path: "/merchant",
    query: { id },
  });
}

async function getDetail() {
  orderDetail(route.query.sn).then(async (res) => {
    if (res.success) {
      order.value = res.result;
      const receiptId =
        (res.result.order && res.result.order.receiptId) ||
        res.result.receiptId ||
        (res.result.receipt && res.result.receipt.id);
      if (receiptId) {
        const receiptRes = await receiptDetail(receiptId);
        if (receiptRes && receiptRes.success && receiptRes.result) {
          order.value["receipt"] = receiptRes.result;
        }
      }
      progressList.value = (res.result.orderLogs || []).slice().sort((a, b) => {
        return new Date(a.createTime).getTime() - new Date(b.createTime).getTime();
      });
      if (order.value.order.deliveryMethod === "LOGISTICS") {
        getOrderPackage(order.value.order.sn);
      }
    }
  });
}

function getOrderPackage(sn) {
  getPackage(sn)
    .then((res) => {
      if (res.success) {
        orderPackage.value = Array.isArray(res.result) ? res.result : [];
        if (!orderPackage.value.length) {
          traces();
        }
      } else {
        traces();
      }
    })
    .catch(() => {
      traces();
    });
}

function traces() {
  getTraces(route.query.sn).then((res) => {
    if (res.success) {
      logistics.value = res.result;
    }
  });
}

function logisticsList() {
  logisticsModal.value = true;
  packageTraceList.value = orderPackage.value;
}

function received(sn) {
  sureReceived(sn).then((res) => {
    if (res.success) {
      Message.success("确认收货成功");
      getDetail();
    }
  });
}

function goPay(sn) {
  router.push({
    path: "/payment",
    query: { orderType: "ORDER", sn },
  });
}

function isGiftItem(goods) {
  if (!goods) return false;
  return goods.promotionType === "GIFT" || (Number(goods.flowPrice) === 0 && goods.promotionType === "GIFT");
}

/** 订单完成且商品尚未评价时显示入口；赠品沿用原有不单独评价的规则。 */
function canEvaluateGoods(goods) {
  return (
    !isGiftItem(goods) &&
    order.value.order?.orderStatus === "COMPLETED" &&
    goods?.commentStatus === "UNFINISHED"
  );
}

/**
 * 售后入口遵循服务端商品售后状态，取消、未支付、全部退款、卡密及提货卡兑换订单不展示。
 * 虚拟核销商品仍可申请；最终可退金额和资格由售后接口校验。
 */
function canApplyGoodsAfterSale(goods) {
  const currentOrder = order.value.order;
  return (
    !isGiftItem(goods) &&
    !isECouponOrder.value &&
    currentOrder?.payStatus === "PAID" &&
    currentOrder.orderStatus !== "CANCELLED" &&
    !currentOrder.pickupCardId &&
    goods?.isRefund !== "ALL_REFUND" &&
    ["NOT_APPLIED", "PART_AFTER_SALE"].includes(goods?.afterSaleStatus)
  );
}

function applyAfterSale(sn) {
  router.push({ name: "ApplyAfterSale", query: { sn } });
}

function comment(sn, goodsIndex) {
  router.push({
    path: "/home/addEval",
    query: { sn, index: goodsIndex },
  });
}

function handleCancelOrder(sn) {
  cancelParams.orderSn = sn;
  afterSaleReason("CANCEL").then((res) => {
    if (res.success) {
      cancelReason.value = res.result;
      cancelAvail.value = true;
      cancelParams.reason = cancelReason.value[0]?.reason || "";
    }
  });
}

function sureCancel() {
  cancelOrder(cancelParams).then((res) => {
    if (res.success) {
      Message.success("取消订单成功");
      getDetail();
      cancelAvail.value = false;
    }
  });
}

onMounted(() => {
  getDetail();
});
</script>

<style lang="scss" scoped>
.order-detail {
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

.order-timeline {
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

.verify-strip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  padding: 8px 14px;
  border-radius: 8px;
  background: #f7f8fa;
  font-size: 13px;

  .verify-label {
    color: #6b7280;
  }

  .verify-code {
    color: #14171f;
    font-weight: 600;
    letter-spacing: 0.04em;
    font-variant-numeric: tabular-nums;
  }
}

.info-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 20px;

  &.is-two-col {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.info-col {
  padding: 16px 18px;
  border-radius: 10px;
  background: #f7f8fa;
  min-width: 0;
}

.info-col-title {
  margin: 0 0 10px;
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
  gap: 10px;
  font-size: 13px;
  line-height: 20px;

  dt {
    flex: 0 0 56px;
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

.muted-value {
  color: #8c929f;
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

.receipt-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 20px;
  padding: 14px 18px;
  border-radius: 10px;
  background: #f7f8fa;
}

.receipt-kv {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;

  span {
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
  }

  strong {
    color: #1f2430;
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
    word-break: break-word;
    font-variant-numeric: tabular-nums;
  }
}

.shop-link-btn {
  padding: 0;
  border: 0;
  background: transparent;
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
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

.goods-count-note {
  color: #8c929f;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

/* 覆盖全局 .goods-list 的 flex 布局，确保订单商品按行堆叠 */
.goods-list {
  display: block;
}

.goods-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) 140px 104px;
  column-gap: 16px;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid #f2f4f7;

  &:last-child {
    border-bottom: none;
  }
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
  background: #f5f6f8;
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

.gift-mark {
  display: inline-block;
  margin-right: 6px;
  color: $theme_color;
  font-size: 12px;
  font-weight: 600;
}

.goods-specs {
  margin: 4px 0 0;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
}

.goods-refund-note {
  margin: 5px 0 0;
  color: #c26a0a;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.goods-price {
  text-align: right;
  font-variant-numeric: tabular-nums;

  .unit-price {
    display: block;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
  }

  .subtotal {
    display: block;
    margin-top: 2px;
    color: #14171f;
    font-size: 14px;
    font-weight: 600;
    line-height: 22px;
  }
}

.gift-original-price {
  text-decoration: line-through;
}

.gift-subtotal {
  color: $theme_color;
  font-weight: 600;
}

.goods-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;

  .el-button {
    margin: 0;
    min-width: 88px;
  }
}

.goods-state-text,
.gift-action-tip {
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
  text-align: right;
}

.order-price {
  margin-top: 12px;
  padding-top: 16px;
  border-top: 1px solid #eef0f3;
  font-size: 13px;
  color: #6b7280;
  font-variant-numeric: tabular-nums;
}

.price-row {
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  line-height: 28px;

  > span:last-child {
    width: 148px;
    text-align: right;
    color: #14171f;
  }

  &.is-total {
    margin-top: 4px;
    padding-top: 6px;
    color: #14171f;
    font-size: 14px;
    font-weight: 500;
  }

  &.is-refund {
    color: #6b7280;
  }
}

.actual-price {
  color: $theme_color !important;
  font-weight: 600;
  font-size: 20px;
}

.refund-price {
  color: #15803d !important;
  font-weight: 600;
}

.drawer-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.drawer-order-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eef0f3;
  color: #5a606c;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.package-block {
  padding: 14px 16px;
  border-radius: 10px;
  background: #f7f8fa;
}

.package-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.package-index {
  color: #14171f;
  font-size: 14px;
  font-weight: 600;
}

.package-mode {
  color: #6b7280;
  font-size: 12px;
}

.package-dl {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.package-kv {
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
    color: #1f2430;
    font-variant-numeric: tabular-nums;
    word-break: break-all;

    .inline-action {
      margin-left: 8px;
    }
  }
}

.package-goods,
.package-traces {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e9ecf0;
}

.package-sub-title {
  margin-bottom: 8px;
  color: #5a606c;
  font-size: 12px;
  font-weight: 600;
}

.package-goods-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  line-height: 22px;
  color: #1f2430;
}

.package-goods-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.package-goods-qty {
  flex-shrink: 0;
  color: #6b7280;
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

.cancel-reason-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.dialog-footer {
  text-align: right;
}

.ecoupon-card-keys-mobile {
  display: none;
}

.ecoupon-fulfill-block + .ecoupon-fulfill-block {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed #e5e7eb;
}

.ecoupon-card-keys-pc {
  display: block;
}

.card-key-mobile-item {
  padding: 12px 0;
  border-bottom: 1px solid #eee;

  p {
    margin: 4px 0;
    word-break: break-all;
  }
}

:deep(.tabular-cell .cell) {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 1024px) {
  .info-summary,
  .receipt-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .status-top {
    flex-direction: column;
  }

  .status-actions {
    padding-top: 0;
    justify-content: flex-start;
  }

  .info-summary,
  .info-summary.is-two-col,
  .receipt-grid {
    grid-template-columns: 1fr;
  }

  .goods-row {
    grid-template-columns: 56px minmax(0, 1fr);
    row-gap: 8px;
  }

  .goods-price,
  .goods-actions {
    grid-column: 2;
    text-align: left;
    align-items: flex-start;
  }

  .ecoupon-card-keys-mobile {
    display: block;
  }

  .ecoupon-card-keys-pc {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .back-link,
  .log-trigger,
  .inline-action,
  .shop-link-btn,
  .goods-name {
    transition: none;
  }
}
</style>
