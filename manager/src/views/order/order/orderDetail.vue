<template>
  <div class="order-detail-page" v-loading="loading">
    <!-- 顶部单行紧凑头栏 -->
    <div class="detail-top-bar">
      <div class="top-bar-left">
        <el-button link class="back-link" @click="goBack">返回</el-button>
        <span class="top-divider" />
        <div class="sn-block">
          <span class="sn-value font-mono">{{ orderInfo.order.sn || sn }}</span>
          <button
            v-if="orderInfo.order.sn || sn"
            type="button"
            class="copy-inline-btn"
            @click="copyText(orderInfo.order.sn || sn, '订单号')"
          >
            复制
          </button>
        </div>
        <span :class="['status-indicator', `is-${getOrderStatusTagType(orderInfo.order.orderStatus)}`]">
          <span class="status-dot" />
          <span>{{ orderInfo.orderStatusValue || "加载中..." }}</span>
        </span>
        <span class="top-meta-text">{{ headerMetaText }}</span>
      </div>

      <div class="top-bar-actions">
        <el-button v-if="allowOperation.editConsignee" plain @click="editAddress">
          修改收件信息
        </el-button>
        <el-button v-if="allowOperation.cancel" plain type="warning" @click="orderCancel">
          取消订单
        </el-button>
        <el-button
          v-if="isAppointmentOrder && canPlatformRefund"
          plain
          type="danger"
          @click="openPlatformRefund"
        >
          平台退款
        </el-button>
        <el-button
          v-if="isAppointmentOrder && canNoShowRefund"
          plain
          type="danger"
          @click="openNoShowRefund"
        >
          爽约退款
        </el-button>
        <el-button v-if="orderInfo.order.orderStatus === 'UNPAID'" type="primary" @click="confirmPrice">
          确认收款
        </el-button>
        <el-button plain @click="orderLogDrawer = true">订单日志</el-button>
        <el-button
          v-if="!isNonPhysicalOrder"
          plain
          type="primary"
          @click="printOrder"
        >
          打印发货单
        </el-button>
      </div>
    </div>

    <!-- 主内容区：左主右辅 2 栏布局 -->
    <div class="detail-main-grid">
      <!-- 左侧主栏：商品与履约 + 费用结算 -->
      <div class="detail-primary-col">
        <!-- 1. 商品与履约（拆包时按包裹归组展示） -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">商品与履约</h2>
            <span class="section-meta">{{ fulfillmentSummaryText }}</span>
          </div>

          <div class="detail-card-body no-pad">
            <!-- 拆包展示模式 -->
            <template v-if="packageGroups.length > 0">
              <div
                v-for="(group, gIdx) in packageGroups"
                :key="group.key"
                class="package-group"
              >
                <div class="package-group-bar">
                  <div class="pkg-bar-left">
                    <span class="pkg-title">{{ group.title }}</span>
                    <template v-if="!group.isPending">
                      <span class="pkg-sep">·</span>
                      <span class="pkg-carrier">{{ group.pkg.logisticsName || "快递发货" }}</span>
                      <template v-if="group.pkg.logisticsNo">
                        <span class="pkg-sep">·</span>
                        <span class="pkg-no font-mono">
                          {{ group.pkg.logisticsNo }}
                          <button
                            type="button"
                            class="copy-inline-btn"
                            @click="copyText(group.pkg.logisticsNo, '物流单号')"
                          >
                            复制
                          </button>
                        </span>
                      </template>
                      <template v-if="group.pkg.logisticsTime">
                        <span class="pkg-sep">·</span>
                        <span class="pkg-time font-mono">{{ group.pkg.logisticsTime }} 发货</span>
                      </template>
                    </template>
                    <template v-else>
                      <span class="pkg-sep">·</span>
                      <span class="pkg-pending-tip">商家尚未发货</span>
                    </template>
                  </div>
                  <div v-if="!group.isPending" class="pkg-bar-right">
                    <el-button link type="primary" size="small" @click="openPackageLogistics(group.pkg, gIdx)">
                      查看物流
                    </el-button>
                  </div>
                </div>

                <div class="item-list">
                  <div v-for="(item, idx) in group.items" :key="item.rowKey || idx" class="order-item-row">
                    <div class="item-main">
                      <el-image
                        v-if="item.image"
                        :src="item.image"
                        :preview-src-list="[item.image]"
                        preview-teleported
                        lazy
                        fit="cover"
                        class="item-thumb"
                      />
                      <div v-else class="item-thumb item-thumb-empty">无图</div>
                      <div class="item-info">
                        <div class="item-name">
                          <span v-if="item.isGift" class="gift-prefix">[赠品]</span>
                          <span>{{ item.goodsName }}</span>
                        </div>
                        <div v-if="item.specsText" class="item-specs">{{ item.specsText }}</div>
                        <div v-if="item.promotionText || item.refundText" class="item-sub-notes">
                          <span v-if="item.promotionText" class="note-promo">{{ item.promotionText }}</span>
                          <span v-if="item.refundText" class="note-refund">{{ item.refundText }}</span>
                        </div>
                      </div>
                    </div>
                    <div class="item-price-col font-mono">
                      <template v-if="item.isGift">
                        <span class="strike-price">¥{{ unitPrice(item.unitPrice) }}</span>
                        <span class="gift-zero">¥0.00</span>
                      </template>
                      <span v-else>¥{{ unitPrice(item.unitPrice) }}</span>
                      <span class="item-qty">× {{ item.displayQty }}</span>
                    </div>
                    <div class="item-subtotal-col font-mono">
                      ¥{{ unitPrice(item.displaySubtotal) }}
                    </div>
                  </div>
                </div>
              </div>
            </template>

            <!-- 非拆包模式（待付款 / 待发货 / 虚拟 / 卡券 / 预约 / 单运单兜底） -->
            <template v-else>
              <div v-if="fallbackSinglePackage" class="package-group-bar">
                <div class="pkg-bar-left">
                  <span class="pkg-title">{{ fallbackSinglePackage.logisticsName || "快递发货" }}</span>
                  <template v-if="fallbackSinglePackage.logisticsNo">
                    <span class="pkg-sep">·</span>
                    <span class="pkg-no font-mono">
                      {{ fallbackSinglePackage.logisticsNo }}
                      <button
                        type="button"
                        class="copy-inline-btn"
                        @click="copyText(fallbackSinglePackage.logisticsNo, '物流单号')"
                      >
                        复制
                      </button>
                    </span>
                  </template>
                  <template v-if="fallbackSinglePackage.logisticsTime">
                    <span class="pkg-sep">·</span>
                    <span class="pkg-time font-mono">{{ fallbackSinglePackage.logisticsTime }} 发货</span>
                  </template>
                </div>
                <div class="pkg-bar-right">
                  <el-button link type="primary" size="small" @click="openPackageLogistics(fallbackSinglePackage, 0)">
                    查看物流
                  </el-button>
                </div>
              </div>

              <div v-if="flatOrderItems.length > 0" class="item-list">
                <div v-for="(item, idx) in flatOrderItems" :key="item.rowKey || idx" class="order-item-row">
                  <div class="item-main">
                    <el-image
                      v-if="item.image"
                      :src="item.image"
                      :preview-src-list="[item.image]"
                      preview-teleported
                      lazy
                      fit="cover"
                      class="item-thumb"
                    />
                    <div v-else class="item-thumb item-thumb-empty">无图</div>
                    <div class="item-info">
                      <div class="item-name">
                        <span v-if="item.isGift" class="gift-prefix">[赠品]</span>
                        <span>{{ item.goodsName }}</span>
                      </div>
                      <div v-if="item.specsText" class="item-specs">{{ item.specsText }}</div>
                      <div v-if="item.promotionText || item.refundText" class="item-sub-notes">
                        <span v-if="item.promotionText" class="note-promo">{{ item.promotionText }}</span>
                        <span v-if="item.refundText" class="note-refund">{{ item.refundText }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="item-price-col font-mono">
                    <template v-if="item.isGift">
                      <span class="strike-price">¥{{ unitPrice(item.unitPrice) }}</span>
                      <span class="gift-zero">¥0.00</span>
                    </template>
                    <span v-else>¥{{ unitPrice(item.unitPrice) }}</span>
                    <span class="item-qty">× {{ item.displayQty }}</span>
                  </div>
                  <div class="item-subtotal-col font-mono">
                    ¥{{ unitPrice(item.displaySubtotal) }}
                  </div>
                </div>
              </div>
              <div v-else class="empty-items-text">暂无商品明细</div>
            </template>

            <!-- 电子卡券卡密发放明细 -->
            <div v-if="isECouponOrder" class="ecoupon-card-keys">
              <div class="sub-header-title">卡密发放明细</div>
              <el-alert
                v-if="!ecouponCardKeyDelivered"
                type="info"
                show-icon
                :closable="false"
                title="卡密尚未发放"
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
                    <span class="card-key-status">{{ formatCardKeyStatus(row.status || "ALLOCATED") }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="80" align="center">
                  <template #default="{ row }">
                    <el-button link type="primary" size="small" @click="copyCardKey(row)">复制</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </section>

        <!-- 2. 费用结算（财务账单式） -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">费用结算</h2>
            <span :class="['pay-status-meta', orderInfo.order.payStatus === 'PAID' ? 'is-paid' : 'is-unpaid']">
              <span class="status-dot" />
              <span>
                {{ orderInfo.order.payStatus === "PAID" ? "已付款" : "待付款" }}
                <template v-if="orderInfo.paymentMethodValue"> · {{ orderInfo.paymentMethodValue }}</template>
              </span>
            </span>
          </div>

          <div class="detail-card-body">
            <div class="settlement-ledger">
              <div class="ledger-row">
                <span class="ledger-label">商品总额</span>
                <span class="ledger-value font-mono">¥{{ unitPrice(orderPriceDetail.goodsPrice || orderInfo.order.goodsPrice || 0) }}</span>
              </div>

              <div v-if="!isECouponOrder" class="ledger-row">
                <span class="ledger-label">运费</span>
                <span class="ledger-value font-mono">+ ¥{{ unitPrice(orderInfo.order.freightPrice || 0) }}</span>
              </div>

              <div v-if="orderPriceDetail.discountPrice > 0" class="ledger-row">
                <span class="ledger-label">活动优惠</span>
                <span class="ledger-value is-discount font-mono">- ¥{{ unitPrice(orderPriceDetail.discountPrice) }}</span>
              </div>

              <div v-if="orderPriceDetail.couponPrice > 0" class="ledger-row">
                <span class="ledger-label">优惠券抵扣</span>
                <span class="ledger-value is-discount font-mono">- ¥{{ unitPrice(orderPriceDetail.couponPrice) }}</span>
              </div>

              <div v-if="orderPriceDetail.giftCardPrice > 0" class="ledger-row">
                <span class="ledger-label">礼品卡抵扣</span>
                <span class="ledger-value is-discount font-mono">- ¥{{ unitPrice(orderPriceDetail.giftCardPrice) }}</span>
              </div>

              <div v-if="orderPriceDetail.updatePrice" class="ledger-row">
                <span class="ledger-label">人工改价</span>
                <span class="ledger-value font-mono">¥{{ unitPrice(orderPriceDetail.updatePrice) }}</span>
              </div>

              <div v-if="orderPriceDetail.payPoint > 0" class="ledger-row">
                <span class="ledger-label">积分抵扣</span>
                <span class="ledger-value font-mono">{{ orderPriceDetail.payPoint }} 积分</span>
              </div>

              <div class="ledger-divider" />

              <template v-if="totalRefundPrice > 0">
                <div class="ledger-row">
                  <span class="ledger-label">买家实付</span>
                  <span class="ledger-value font-mono">¥{{ unitPrice(orderFlowPrice) }}</span>
                </div>
                <div class="ledger-row">
                  <span class="ledger-label">已退款金额</span>
                  <span class="ledger-value is-refund font-mono">- ¥{{ unitPrice(totalRefundPrice) }}</span>
                </div>
                <div class="ledger-divider" />
                <div class="ledger-row is-emphasis">
                  <span class="ledger-label">订单实收净额</span>
                  <span class="ledger-final-value font-mono">¥{{ unitPrice(netPaidPrice) }}</span>
                </div>
              </template>

              <template v-else>
                <div class="ledger-row is-emphasis">
                  <span class="ledger-label">订单实付总额</span>
                  <span class="ledger-final-value font-mono">¥{{ unitPrice(orderFlowPrice) }}</span>
                </div>
              </template>
            </div>
          </div>
        </section>
      </div>

      <!-- 右侧信息栏：履约进度 + 买家与收货 + 备注与发票 -->
      <aside class="detail-side-col">
        <!-- 1. 履约进度（紧凑纵向时间轴） -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">履约进度</h2>
          </div>
          <div class="detail-card-body">
            <div class="vertical-stepper">
              <div
                v-for="(step, sIdx) in orderSteps"
                :key="sIdx"
                class="v-step-item"
                :class="getStepStateClass(sIdx)"
              >
                <div class="v-step-axis">
                  <span class="v-step-dot" />
                  <span v-if="sIdx < orderSteps.length - 1" class="v-step-line" />
                </div>
                <div class="v-step-content">
                  <div class="v-step-title">{{ step.title }}</div>
                  <div v-if="step.desc" class="v-step-desc font-mono">{{ step.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. 买家与收货信息 -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">买家与收货</h2>
            <el-button
              v-if="allowOperation.editConsignee"
              link
              type="primary"
              size="small"
              @click="editAddress"
            >
              修改
            </el-button>
          </div>
          <div class="detail-card-body">
            <div class="side-kv-list">
              <div class="side-kv-row">
                <span class="side-kv-label">买家账号</span>
                <span class="side-kv-val is-strong">{{ orderInfo.order.memberName || "匿名买家" }}</span>
              </div>
              <div class="side-kv-row">
                <span class="side-kv-label">成交店铺</span>
                <span class="side-kv-val">{{ orderInfo.order.storeName || "—" }}</span>
              </div>

              <div class="side-divider" />

              <template v-if="!isECouponOrder && orderInfo.order.deliveryMethod !== 'SELF_PICK_UP'">
                <div class="side-kv-row">
                  <span class="side-kv-label">收货人</span>
                  <span class="side-kv-val is-strong">{{ orderInfo.order.consigneeName || "—" }}</span>
                </div>
                <div class="side-kv-row">
                  <span class="side-kv-label">联系电话</span>
                  <span class="side-kv-val font-mono">
                    {{ orderInfo.order.consigneeMobile || "—" }}
                    <button
                      v-if="orderInfo.order.consigneeMobile"
                      type="button"
                      class="copy-inline-btn"
                      @click="copyText(orderInfo.order.consigneeMobile, '手机号')"
                    >
                      复制
                    </button>
                  </span>
                </div>
                <div class="side-kv-row">
                  <span class="side-kv-label">收货地址</span>
                  <span class="side-kv-val">
                    {{ formatAddress(orderInfo.order.consigneeAddressPath, orderInfo.order.consigneeDetail) }}
                  </span>
                </div>
              </template>

              <div v-else-if="orderInfo.order.deliveryMethod === 'SELF_PICK_UP'" class="side-kv-row">
                <span class="side-kv-label">履约方式</span>
                <span class="side-kv-val is-strong">到店自提</span>
              </div>

              <div v-if="!isNonPhysicalOrder" class="side-kv-row">
                <span class="side-kv-label">配送方式</span>
                <span class="side-kv-val">{{ deliveryMethodLabel }}</span>
              </div>

              <div class="side-kv-row">
                <span class="side-kv-label">买家留言</span>
                <span :class="['side-kv-val', !orderInfo.order.remark ? 'is-muted' : '']">
                  {{ orderInfo.order.remark || "无" }}
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. 备注与发票（预约订单合并展示预约信息） -->
        <section class="detail-card">
          <div class="detail-card-header">
            <h2 class="section-title">{{ isAppointmentOrder ? "预约与发票" : "备注与发票" }}</h2>
          </div>
          <div class="detail-card-body">
            <div class="side-kv-list">
              <div class="side-kv-row">
                <span class="side-kv-label">商家备注</span>
                <span :class="['side-kv-val', !orderInfo.order.sellerRemark ? 'is-muted' : '']">
                  {{ orderInfo.order.sellerRemark || "无" }}
                </span>
              </div>

              <template v-if="orderInfo.order.needReceipt">
                <div class="side-divider" />
                <div class="side-kv-row">
                  <span class="side-kv-label">开票状态</span>
                  <span :class="['side-kv-val', orderInfo.receipt?.receiptStatus === 1 ? 'is-success' : '']">
                    {{ orderInfo.receipt?.receiptStatus === 1 ? "已开票" : "待开票" }}
                  </span>
                </div>
                <div class="side-kv-row">
                  <span class="side-kv-label">发票抬头</span>
                  <span class="side-kv-val is-strong">{{ orderInfo.receipt?.receiptTitle || "—" }}</span>
                </div>
                <div v-if="orderInfo.receipt?.taxpayerId" class="side-kv-row">
                  <span class="side-kv-label">税号</span>
                  <span class="side-kv-val font-mono">{{ orderInfo.receipt.taxpayerId }}</span>
                </div>
                <div class="side-kv-row">
                  <span class="side-kv-label">发票内容</span>
                  <span class="side-kv-val">{{ orderInfo.receipt?.receiptContent || "—" }}</span>
                </div>
                <div class="side-kv-row">
                  <span class="side-kv-label">发票金额</span>
                  <span class="side-kv-val font-mono">
                    ¥{{ unitPrice(orderInfo.receipt?.receiptPrice || 0) }}
                  </span>
                </div>
              </template>

              <div v-else class="side-kv-row">
                <span class="side-kv-label">开票信息</span>
                <span class="side-kv-val is-muted">未申请开票</span>
              </div>

              <template v-if="isAppointmentOrder">
                <div class="side-divider" />
                <div v-if="appointmentSlotText" class="side-kv-row">
                  <span class="side-kv-label">预约时段</span>
                  <span class="side-kv-val is-strong">{{ appointmentSlotText }}</span>
                </div>
                <div
                  v-for="(rows, gi) in appointmentFormGroups"
                  :key="'form-' + gi"
                  class="side-kv-row"
                >
                  <span class="side-kv-label">{{ appointmentFormGroups.length > 1 ? `补充信息${gi + 1}` : "补充信息" }}</span>
                  <div class="side-kv-val flex-col">
                    <div v-for="row in rows" :key="row.fieldKey" class="form-ans-line">
                      <span class="f-label">{{ row.fieldLabel }}：</span>
                      <span class="f-val">{{ row.value }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </section>
      </aside>
    </div>

    <!-- 抽屉：包裹物流轨迹 -->
    <el-drawer
      v-model="logisticsDrawer"
      :title="activePackageTitle"
      direction="rtl"
      size="460px"
      append-to-body
    >
      <div class="logistics-drawer-body" v-loading="logisticsLoading">
        <div v-if="activePackage" class="logistics-summary-card">
          <div class="logistics-carrier-row">
            <span class="logistics-carrier-name">{{ activePackage.logisticsName || "快递发货" }}</span>
            <el-button link type="primary" size="small" @click="refreshActivePackageTraces">刷新轨迹</el-button>
          </div>
          <div class="logistics-meta-row" v-if="activePackage.logisticsNo">
            <span class="logistics-meta-label">物流单号</span>
            <span class="logistics-meta-value font-mono">
              {{ activePackage.logisticsNo }}
              <el-button link type="primary" size="small" @click="copyText(activePackage.logisticsNo, '物流单号')">复制</el-button>
            </span>
          </div>
          <div class="logistics-meta-row" v-if="activePackage.logisticsTime">
            <span class="logistics-meta-label">发货时间</span>
            <span class="logistics-meta-value font-mono">{{ activePackage.logisticsTime }}</span>
          </div>
          <div class="logistics-meta-row" v-if="activePackage.itemsText">
            <span class="logistics-meta-label">包含商品</span>
            <span class="logistics-meta-value">{{ activePackage.itemsText }}</span>
          </div>
        </div>

        <div class="logistics-trace-section">
          <div class="logistics-trace-title">物流轨迹</div>
          <el-timeline v-if="activePackageTraces.length > 0" class="logistics-timeline">
            <el-timeline-item
              v-for="(trace, tIdx) in activePackageTraces"
              :key="tIdx"
              :type="tIdx === 0 ? 'primary' : 'info'"
              :hollow="tIdx !== 0"
              :timestamp="trace.AcceptTime || trace.acceptTime"
              placement="top"
            >
              <div class="logistics-trace-text" :class="{ 'is-latest': tIdx === 0 }">
                {{ trace.AcceptStation || trace.acceptStation }}
              </div>
            </el-timeline-item>
          </el-timeline>
          <el-empty v-else description="暂无物流轨迹信息" :image-size="72" />
        </div>
      </div>
    </el-drawer>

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
const orderPackages = ref([]);
const logisticsDrawer = ref(false);
const logisticsLoading = ref(false);
const activePackage = ref(null);
const activePackageIndex = ref(0);
const activePackageTraces = ref([]);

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

const deliveryMethodLabel = computed(() => {
  const code = orderInfo.value?.order?.deliveryMethod;
  const map = {
    LOGISTICS: "快递发货",
    SELF_PICK_UP: "到店自提",
    LOCAL_TOWN_DELIVERY: "同城配送",
    VIRTUAL: "虚拟发货",
  };
  return map[code] || orderInfo.value?.deliveryMethodValue || "—";
});

/** 顶部单行纯文本元信息（下单时间 · 来源端 · 支付方式 · 成交店铺） */
const headerMetaText = computed(() => {
  const order = orderInfo.value?.order || {};
  const parts = [];
  if (order.createTime) parts.push(order.createTime);
  if (order.clientType) parts.push(clientTypeWay(order.clientType));
  if (orderInfo.value?.paymentMethodValue) parts.push(orderInfo.value.paymentMethodValue);
  if (order.storeName) parts.push(order.storeName);
  return parts.join(" · ");
});

const orderFlowPrice = computed(() =>
  Number(orderPriceDetail.value?.flowPrice ?? orderInfo.value?.order?.flowPrice ?? 0)
);

/** 汇总子订单已退款金额（以落库 refundPrice 为准） */
const totalRefundPrice = computed(() => {
  const total = (data.value || []).reduce((sum, item) => {
    const explicit = Number(item?.refundPrice || 0);
    return explicit > 0 ? sum + explicit : sum;
  }, 0);
  return Math.round(total * 100) / 100;
});

const netPaidPrice = computed(() =>
  Math.max(0, Math.round((orderFlowPrice.value - totalRefundPrice.value) * 100) / 100)
);

/** 格式化规格为纯文本，替代灰底胶囊标签 */
function formatSpecsInline(specs) {
  const parsed = parseOrderItemSpecs(specs);
  if (!parsed || typeof parsed !== "object") return "";
  return Object.entries(parsed)
    .map(([k, v]) => `${k}：${v}`)
    .join("  ");
}

/** 生成单品退款/退货纯文本提示 */
function formatItemRefundNote(item) {
  if (!item) return "";
  const refundAmt = Number(item.refundPrice || 0);
  const returnQty = Number(item.returnGoodsNumber || 0);
  if (item.isRefund === "REFUNDING") {
    return returnQty > 0 ? `退款中（${returnQty} 件）` : "退款中";
  }
  if (returnQty > 0 && refundAmt > 0) {
    return `已退 ${returnQty} 件 · ¥${unitPrice(refundAmt)}`;
  }
  if (refundAmt > 0) {
    return `已退 ¥${unitPrice(refundAmt)}`;
  }
  if (returnQty > 0) {
    return `已退 ${returnQty} 件`;
  }
  return "";
}

/** 构造统一的商品展示行对象 */
function buildItemView(orderItem, displayQty, showRefund = true, rowKey = "") {
  const isGift = isGiftOrderItem(orderItem);
  const promoText = formatOrderPromotionText(orderItem);
  const totalQty = Number(orderItem?.num || 0);
  const qty = Number(displayQty ?? totalQty);
  const flowPrice = Number(orderItem?.flowPrice || 0);
  const subtotal =
    totalQty > 0 && qty !== totalQty
      ? Math.round(((flowPrice * qty) / totalQty) * 100) / 100
      : flowPrice;
  return {
    rowKey: rowKey || orderItem?.sn || orderItem?.skuId || orderItem?.goodsName,
    image: orderItem?.image || "",
    goodsName: orderItem?.goodsName || "—",
    specsText: formatSpecsInline(orderItem?.specs),
    isGift,
    promotionText: promoText && promoText !== "未参与" ? promoText : "",
    refundText: showRefund ? formatItemRefundNote(orderItem) : "",
    unitPrice: Number(orderItem?.unitPrice || 0),
    displayQty: qty,
    displaySubtotal: subtotal,
  };
}

/** 归一化订单分包裹列表；若暂无分包裹记录但订单已有运单号则兜底展示主单物流 */
const displayPackages = computed(() => {
  if (Array.isArray(orderPackages.value) && orderPackages.value.length > 0) {
    return orderPackages.value.map((pkg) => {
      const items = Array.isArray(pkg.orderPackageItemList) ? pkg.orderPackageItemList : [];
      const itemsText = items
        .map((it) => `${it.goodsName || ""}${it.deliverNumber ? ` ×${it.deliverNumber}` : ""}`)
        .filter(Boolean)
        .join("、");
      return {
        ...pkg,
        itemsText,
        tracesList: Array.isArray(pkg.traces?.traces) ? pkg.traces.traces : [],
      };
    });
  }
  const order = orderInfo.value?.order;
  if (order?.logisticsNo) {
    return [
      {
        packageNo: order.sn,
        logisticsName: order.logisticsName || "快递发货",
        logisticsNo: order.logisticsNo,
        logisticsTime: order.logisticsTime || "",
        itemsText: "",
        tracesList: [],
        fallbackMainOrder: true,
      },
    ];
  }
  return [];
});

/** 将订单商品按实际发货包裹归组，未发货部分归入「待发货」分组，消除重复列商品 */
const packageGroups = computed(() => {
  const realPackages = displayPackages.value.filter(
    (pkg) => !pkg.fallbackMainOrder && Array.isArray(pkg.orderPackageItemList) && pkg.orderPackageItemList.length > 0
  );
  if (realPackages.length === 0) {
    return [];
  }

  const itemBySn = new Map();
  (data.value || []).forEach((item) => {
    if (item?.sn) itemBySn.set(item.sn, item);
  });

  const deliveredBySn = new Map();
  const refundShownForSn = new Set();

  const groups = realPackages.map((pkg, idx) => {
    const rows = pkg.orderPackageItemList.map((pkgItem, pIdx) => {
      const matched = itemBySn.get(pkgItem.orderItemSn);
      const qty = Number(pkgItem.deliverNumber || matched?.num || 0);
      if (pkgItem.orderItemSn) {
        deliveredBySn.set(pkgItem.orderItemSn, (deliveredBySn.get(pkgItem.orderItemSn) || 0) + qty);
      }
      if (matched) {
        const showRefund = !refundShownForSn.has(matched.sn);
        refundShownForSn.add(matched.sn);
        return buildItemView(matched, qty, showRefund, `${pkg.packageNo || idx}-${matched.sn}-${pIdx}`);
      }
      return {
        rowKey: `${pkg.packageNo || idx}-${pIdx}`,
        image: pkgItem.thumbnail || "",
        goodsName: pkgItem.goodsName || "—",
        specsText: "",
        isGift: false,
        promotionText: "",
        refundText: "",
        unitPrice: 0,
        displayQty: qty,
        displaySubtotal: 0,
      };
    });
    return {
      key: pkg.packageNo || pkg.logisticsNo || `pkg-${idx}`,
      title: realPackages.length > 1 ? `包裹 ${idx + 1}` : "已发货包裹",
      isPending: false,
      pkg,
      items: rows,
    };
  });

  // 若存在尚未发出或部分未发的商品，单独归到「待发货」组
  const pendingRows = [];
  (data.value || []).forEach((item) => {
    const delivered = deliveredBySn.get(item.sn) || 0;
    const remain = Math.max(0, Number(item.num || 0) - delivered);
    if (remain > 0) {
      const showRefund = !refundShownForSn.has(item.sn);
      refundShownForSn.add(item.sn);
      pendingRows.push(buildItemView(item, remain, showRefund, `pending-${item.sn}`));
    }
  });
  if (pendingRows.length > 0) {
    groups.push({
      key: "pending-items",
      title: "待发货",
      isPending: true,
      pkg: null,
      items: pendingRows,
    });
  }

  return groups;
});

const fallbackSinglePackage = computed(() =>
  packageGroups.value.length === 0 && displayPackages.value.length > 0 ? displayPackages.value[0] : null
);

const flatOrderItems = computed(() =>
  (data.value || []).map((item, idx) => buildItemView(item, item.num, true, item.sn || `item-${idx}`))
);

const fulfillmentSummaryText = computed(() => {
  const realPkgCount = packageGroups.value.filter((g) => !g.isPending).length;
  const base = `共 ${data.value.length} 种 · ${totalGoodsNum.value} 件`;
  return realPkgCount > 0 ? `${realPkgCount} 个包裹 · ${base}` : base;
});

const activePackageTitle = computed(() =>
  displayPackages.value.length > 1
    ? `包裹 ${activePackageIndex.value + 1} 物流详情`
    : "订单物流详情"
);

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

function getStepStateClass(sIdx) {
  return resolveOrderStepState(orderInfo.value?.order?.orderStatus, sIdx).stateClass;
}

function formatAddress(path, detail) {
  return formatConsigneeAddress(path, detail);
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
        loadOrderPackages();
        if (isAppointmentOrder.value) {
          loadAppointmentExt();
        }
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 拉取订单分包裹及物流轨迹列表 */
function loadOrderPackages() {
  if (!sn.value) {
    orderPackages.value = [];
    return Promise.resolve();
  }
  return API_Order.getOrderPackage(sn.value)
    .then((res) => {
      if (res?.success && Array.isArray(res.result)) {
        orderPackages.value = res.result;
      } else {
        orderPackages.value = [];
      }
    })
    .catch(() => {
      orderPackages.value = [];
    });
}

/** 打开右侧抽屉查看指定包裹物流轨迹 */
function openPackageLogistics(pkg, idx) {
  activePackage.value = pkg;
  activePackageIndex.value = idx;
  activePackageTraces.value = Array.isArray(pkg?.tracesList) ? pkg.tracesList : [];
  logisticsDrawer.value = true;
  if (pkg?.fallbackMainOrder && activePackageTraces.value.length === 0) {
    refreshActivePackageTraces();
  }
}

/** 刷新当前抽屉中的包裹物流轨迹 */
function refreshActivePackageTraces() {
  if (!activePackage.value || !sn.value) return;
  logisticsLoading.value = true;
  if (activePackage.value.fallbackMainOrder) {
    API_Order.getTraces(sn.value, {})
      .then((res) => {
        activePackageTraces.value = Array.isArray(res?.result?.traces) ? res.result.traces : [];
      })
      .finally(() => {
        logisticsLoading.value = false;
      });
    return;
  }
  loadOrderPackages()
    .then(() => {
      const latest =
        displayPackages.value.find(
          (item) =>
            (activePackage.value.packageNo && item.packageNo === activePackage.value.packageNo) ||
            (activePackage.value.logisticsNo && item.logisticsNo === activePackage.value.logisticsNo)
        ) || displayPackages.value[activePackageIndex.value];
      if (latest) {
        activePackage.value = latest;
        activePackageTraces.value = latest.tracesList || [];
      }
    })
    .finally(() => {
      logisticsLoading.value = false;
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
