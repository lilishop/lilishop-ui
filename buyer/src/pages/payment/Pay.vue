<template>
  <div class="pay-order">
    <BaseHeader></BaseHeader>
    <!-- LOGO 步骤条 -->
    <div class="width_1200 logo">
      <div>
        <router-link to="/" class="logo-link" aria-label="返回首页"><img :src="logoImg" alt="商城首页" decoding="async" /></router-link>
        <h1 class="pay-page-title">结算页</h1>
      </div>
      <div class="cart-steps" aria-label="结算步骤">
        <span :class="stepIndex == 1 ? 'active' : ''">1.我的购物车</span>
        <i class="icomoon icon-next" :class="stepIndex == 1 ? 'active-arrow' : ''" aria-hidden="true"></i>
        <span :class="stepIndex == 1 ? 'active' : ''" :aria-current="stepIndex == 1 ? 'step' : undefined">2.填写订单信息</span>
        <i class="icomoon icon-next" :class="stepIndex == 1 ? 'active-arrow' : ''" aria-hidden="true"></i>
        <span :class="stepIndex == 2 ? 'active' : ''" :aria-current="stepIndex == 2 ? 'step' : undefined">3.成功提交订单</span>
      </div>
    </div>
    <el-divider />
    <main class="content width_1200_auto">
      <!-- 收货地址 -->
      <!-- 收货地址（E_COUPON / VIRTUAL 免地址，见 isVirtualLikeCheckout） -->
      <section class="address" v-if="selectedDeliverMethod === 'LOGISTICS' && !isVirtualLikeCheckout">
        <div class="card-head">
          <h2>收货人信息</h2>
          <div class="card-head-links">
            <button type="button" class="card-head-action" @click="editAddress('')">新增</button>
            <button type="button" class="card-head-action" @click="goAddressManage">管理</button>
          </div>
        </div>
        <div class="address-manage">
          <div class="address-item" v-show="moreAddr ? true : index < 3"
            role="button" tabindex="0" :aria-pressed="selectedAddress.id === item.id"
            :class="selectedAddress.id === item.id ? 'border-red' : ''" @mouseenter="showEditBtn = index"
            @mouseleave="showEditBtn = ''" @click="selectAddress(item)"
            @keydown.enter.self.prevent="selectAddress(item)" @keydown.space.self.prevent="selectAddress(item)"
            v-for="(item, index) in addressList"
            :key="index">
            <div>
              <span>{{ item.name }}</span>
              <el-tag class="ml_10 address-default-tag" v-if="item.isDefault" type="danger" effect="dark">默认</el-tag>
              <el-tag
                class="ml_10 address-alias-tag"
                v-if="item.alias"
                type="warning"
                effect="dark"
              >{{ item.alias }}
              </el-tag>
            </div>
            <div>{{ item.mobile }}</div>
            <div>
              {{ $filters.unitAddress(item.consigneeAddressPath) }} {{ item.detail }}
            </div>
            <div class="edit-btn" :class="{ 'is-visible': showEditBtn === index }">
              <button type="button" class="addr-action-btn" @click.stop="editAddress(item.id)">修改</button>
              <button type="button" class="addr-action-btn ml_10" v-if="!item.isDefault" @click.stop="delAddress(item)">删除</button>
            </div>
            <div class="corner-icon" v-show="selectedAddress.id === item.id" aria-hidden="true">
              <div></div>
              <el-icon><Check /></el-icon>
            </div>
          </div>
        </div>
        <button type="button" class="more-addr" :aria-expanded="moreAddr" @click="moreAddr = !moreAddr" v-if="addressList.length > 3">
          {{ moreAddr ? "收起地址" : "更多地址" }}
          <el-icon v-show="!moreAddr" aria-hidden="true"><ArrowDown /></el-icon>
          <el-icon v-show="moreAddr" aria-hidden="true"><ArrowUp /></el-icon>
        </button>
      </section>

      <section class="address" v-if="selectedDeliverMethod === 'SELF_PICK_UP'">
        <div class="card-head">
          <h2>自提点信息</h2>
        </div>
        <div class="address-manage">
          <div class="address-item" v-show="storeMoreAddr ? true : index < 3"
            role="button" tabindex="0" :aria-pressed="selectedStoreAddress.id === item.id"
            :class="selectedStoreAddress.id === item.id ? 'border-red' : ''" @mouseenter="showEditBtn = index"
            @mouseleave="showEditBtn = ''" @click="selectStoreAddress(item)"
            @keydown.enter.prevent="selectStoreAddress(item)" @keydown.space.prevent="selectStoreAddress(item)"
            v-for="(item, index) in storeAddressList"
            :key="index">
            <div>
              <span>{{ item.addressName }}</span>
            </div>
            <div>{{ item.mobile }}</div>
            <div>
              {{ $filters.unitAddress(item.address) }} {{ item.detail }}
            </div>
            <div class="corner-icon" v-show="selectedStoreAddress.id === item.id" aria-hidden="true">
              <div></div>
              <el-icon><Check /></el-icon>
            </div>
          </div>
        </div>
        <button type="button" class="more-addr" :aria-expanded="storeMoreAddr" @click="storeMoreAddr = !storeMoreAddr" v-if="storeAddressList.length > 3">
          {{ storeMoreAddr ? "收起地址" : "更多地址" }}
          <el-icon v-show="!storeMoreAddr" aria-hidden="true"><ArrowDown /></el-icon>
          <el-icon v-show="storeMoreAddr" aria-hidden="true"><ArrowUp /></el-icon>
        </button>
      </section>
      <section class="goods-content" v-if="!isVirtualLikeCheckout">
        <div class="card-head mt_20 mb_20">
          <h2>配送方式</h2>
        </div>
        <div class="delivery-method">

          <button type="button" class="method-item"
            :aria-pressed="selectedDeliverMethod === item.value"
            :class="selectedDeliverMethod === item.value ? 'border-red' : ''" @mouseenter="showEditBtn = item.value"
            @mouseleave="showEditBtn = ''" @click="selectDeliverMethod(item)" v-for="(item, index) in shippingMethod"
            :key="index">
            <span>{{ item.label }}</span>
            <span class="corner-icon" v-show="selectedDeliverMethod === item.value" aria-hidden="true">
              <span></span>
              <el-icon><Check /></el-icon>
            </span>
          </button>
        </div>
      </section>
      <!-- 商品信息 -->
      <section class="goods-content">
        <div class="card-head mt_20 mb_20">
          <h2>商品信息</h2>
          <router-link to="/cart" class="card-head-link">返回购物车</router-link>
        </div>
        <div class="goods-msg" v-for="(shop, shopIndex) in goodsList" :key="shopIndex">
          <div v-if="shop.checked">
            <div class="shop-name">
              <span>
                <button type="button" class="shop-link-btn hover-color" @click="goShopPage(shop.storeId)">{{
                    shop.storeName
                }}</button>&nbsp;&nbsp;
              </span>
            </div>
            <div class="goods-head">
              <span>商品</span>
              <span>单价</span>
              <span>数量</span>
              <span>库存</span>
              <span>小计</span>
            </div>
            <div class="goods-list">
              <div class="goods-item" v-for="(goods, goodsIndex) in shop.checkedSkuList" :key="goodsIndex">
                <button type="button" class="goods-main goods-main-btn hover-color" @click="
                  goGoodsDetail(goods.goodsSku?.id, goods.goodsSku?.goodsId)
                ">
                  <img :src="goods.goodsSku?.thumbnail" alt="" width="72" height="72" loading="lazy" decoding="async" />
                  <span class="goods-name">{{ goods.goodsSku?.goodsName }}</span>
                </button>
                <span class="goods-price">{{ $filters.unitPrice(goods.purchasePrice, "¥") }}</span>
                <span>{{ goods.num }}</span>
                <span>{{ goods.goodsSku?.quantity > 0 ? "有货" : "无货" }}</span>
                <span class="goods-price">{{ $filters.unitPrice(goods.subTotal, "¥") }}</span>
              </div>
              <!-- 随单实物赠品行 -->
              <div
                class="goods-item gift-item"
                v-for="(gift, giftIndex) in getShopGifts(shop)"
                :key="'gift-' + (gift.skuId || giftIndex)"
              >
                <button type="button" class="goods-main goods-main-btn hover-color" @click="goGoodsDetail(gift.skuId, gift.goodsId)">
                  <img :src="gift.thumbnail || gift.image" alt="" width="72" height="72" loading="lazy" decoding="async" />
                  <span class="goods-name">
                    <el-tag size="small" type="danger" effect="plain" class="mr_5">赠品</el-tag>
                    {{ gift.goodsName || gift.name || '随单实物赠品' }}
                  </span>
                </button>
                <span class="goods-price gift-zero-price">¥0.00</span>
                <span>{{ gift.num || 1 }}</span>
                <span>有货</span>
                <span class="goods-price gift-zero-price">¥0.00</span>
              </div>
            </div>
            <div class="order-mark">
              <div v-if="isRemarkOpen(shop)" class="mark-field">
                <el-input
                  :ref="remarkInputRef(shop)"
                  v-model="shop.remark"
                  maxlength="60"
                  show-word-limit
                  aria-label="订单备注"
                  placeholder="选填，请先和商家协商一致"
                  @blur="closeRemark(shop)"
                />
                <span class="mark-tip">请勿填写有关支付、收货、发票方面的信息</span>
              </div>
              <button v-else-if="shop.remark" type="button" class="mark-link" @click="openRemark(shop)">
                <span class="mark-label">订单备注</span>
                <span class="mark-text">{{ shop.remark }}</span>
              </button>
              <button v-else type="button" class="mark-link" @click="openRemark(shop)">添加订单备注</button>
            </div>
          </div>
        </div>
      </section>
      <!-- 发票信息（E_COUPON 虚拟型结算不开发票） -->
      <section class="invoice" v-if="!isECouponCheckout">
        <div class="card-head mt_20 mb_20">
          <h2>发票信息</h2>
        </div>
        <div class="inovice-content">
          <template v-if="hasInvoiceInfo">
            <span>{{ invoiceDisplayTitle }}</span>
            <span>{{ invoiceData.receiptContent }}</span>
          </template>
          <span v-else>不开发票</span>
          <button type="button" class="invoice-edit-btn" @click="editInvoice">编辑</button>
        </div>
      </section>
      <!-- 优惠券 -->
      <section class="invoice">
        <div class="card-head mt_20 mb_20">
          <h2 class="relative">优惠券</h2>
        </div>
        <div v-if="couponList.length === 0" class="pay-empty">无可用优惠券</div>
        <ul v-else class="pay-coupon-list">
          <li
            v-for="(item, index) in couponList"
            class="pay-coupon-cell"
            :key="index"
          >
            <button
              type="button"
              class="pay-coupon"
              :class="{ 'is-used': usedCouponId.includes(item.id) }"
              :aria-pressed="usedCouponId.includes(item.id)"
              @click="useCoupon(item.id, !usedCouponId.includes(item.id))"
            >
              <div class="pay-coupon-price">
                <template v-if="item.couponType === 'PRICE'">¥{{ $filters.unitPrice(item.price) }}</template>
                <template v-else>{{ item.discount }}折</template>
              </div>
              <div class="pay-coupon-info">
                <p>{{ item.consumeThreshold > 0 ? '满' + item.consumeThreshold + '元可用' : '无门槛使用' }}</p>
                <p>使用范围：{{ useScope(item.scopeType, item.storeName) }}</p>
                <p>有效期：{{ item.endTime }}</p>
              </div>
            </button>
          </li>
        </ul>
      </section>
      <!-- 礼品卡 -->
      <section class="invoice">
        <div class="card-head mt_20 mb_20">
          <h2>
            礼品卡
            <span class="pay-gcc-deduct">
              (已抵扣 <span class="pay-gcc-deduct-num">{{ $filters.unitPrice(giftCardDeductAmount, "¥") }}</span>)
            </span>
          </h2>
          <button type="button" class="pay-gcc-help" @click="giftCardNoticeModal = true">
            使用说明 <el-icon aria-hidden="true"><Help /></el-icon>
          </button>
        </div>
        <div class="pay-gcc-body">
          <div class="pay-gcc-panel">
            <div class="pay-gcc-grid-wrap">
              <div v-if="giftCardList.length === 0" class="pay-gcc-empty">暂无可用礼品卡</div>
              <div v-else class="pay-gcc-cards">
                <button
                  type="button"
                  v-for="(item, index) in giftCardList"
                  :key="item.id || index"
                  class="pay-gcc-item"
                  :class="{ 'is-selected': isGiftCardSelected(item) }"
                  :aria-pressed="isGiftCardSelected(item)"
                  @click="toggleGiftCard(item)"
                >
                  <div class="pay-gcc-item-inner">
                    <div class="pay-gcc-pattern" aria-hidden="true" />
                    <div class="pay-gcc-item-main">
                      <div class="pay-gcc-top-row">
                        <div class="pay-gcc-left">
                          <div class="pay-gcc-name">{{ item.giftCardName || "礼品卡" }}</div>
                          <div class="pay-gcc-face">面值{{ formatGiftFaceValue(item.faceValue) }}元</div>
                        </div>
                        <div class="pay-gcc-right-meta">
                          <div class="pay-gcc-type">现金卡</div>
                          <div class="pay-gcc-valid">{{ formatGiftExpire(item) }}</div>
                        </div>
                      </div>
                      <div class="pay-gcc-balance-row">
                        <span class="pay-gcc-amt">¥{{ item.balance != null ? $filters.unitPrice(item.balance) : "0.00" }}</span>
                        <span class="pay-gcc-bal-label">余额</span>
                      </div>
                      <div class="pay-gcc-no">{{ item.cardNo }}</div>
                    </div>
                  </div>
                  <div v-if="isGiftCardSelected(item)" class="pay-gcc-corner" aria-hidden="true">
                    <el-icon><Check /></el-icon>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- 订单价格 -->
      <div class="order-price" aria-live="polite">
        <div>
          <span>{{ totalNum }}件商品，总商品金额：</span><span>{{ $filters.unitPrice(priceDetailDTO.goodsPrice, "¥") }}</span>
        </div>
        <div v-if="priceDetailDTO.freightPrice > 0">
          <span>运费：</span><span>{{ $filters.unitPrice(priceDetailDTO.freightPrice, "¥") }}</span>
        </div>
        <div v-if="priceDetailDTO.discountPrice > 0">
          <span>优惠金额：</span><span>-{{ $filters.unitPrice(priceDetailDTO.discountPrice, "¥") }}</span>
        </div>
        <div v-if="priceDetailDTO.couponPrice > 0">
          <span>优惠券金额：</span><span>-{{ $filters.unitPrice(priceDetailDTO.couponPrice, "¥") }}</span>
        </div>
        <div v-if="giftCardDeductAmount > 0">
          <span>礼品卡抵扣：</span><span>-{{ $filters.unitPrice(giftCardDeductAmount, "¥") }}</span>
        </div>

        <div v-if="$route.query.way === 'POINTS'">
          <span>应付积分：</span><span class="actrual-price">{{ priceDetailDTO.payPoint }}</span>
        </div>
        <div v-else>
          <span>应付金额：</span><span class="actrual-price">{{ $filters.unitPrice(priceDetailDTO.flowPrice, "¥") }}</span>
        </div>
      </div>
      <!-- 底部支付栏 -->
      <div class="order-footer">
        <button type="button" class="pay ml_20" :disabled="submitting" @click="pay">提交订单</button>
        <div class="pay-address" v-if="!isVirtualLikeCheckout && addressList.length && selectedDeliverMethod === 'LOGISTICS'">
          配送至：{{ $filters.unitAddress(selectedAddress.consigneeAddressPath) }}
          {{ selectedAddress.detail }}&nbsp;&nbsp;收货人：{{
              selectedAddress.name
          }}&nbsp;&nbsp;{{ selectedAddress.mobile }}
        </div>
        <div class="pay-address" v-if="!isVirtualLikeCheckout && storeAddressList.length && selectedStoreAddress.address && selectedDeliverMethod === 'SELF_PICK_UP'">
          自提地点：{{ selectedStoreAddress.address }} &nbsp;&nbsp;联系方式：{{ selectedStoreAddress.mobile }}
        </div>
      </div>
    </main>
    <BaseFooter></BaseFooter>
    <!-- 添加发票模态框 -->
    <invoice-modal ref="invModal" :invoiceData="invoiceData" @change="getInvMsg" />
    <!-- 选择地址模态框 -->
    <address-manage ref="address" :id="addrId" @change="addrChange"></address-manage>
    <el-dialog v-model="giftCardNoticeModal" title="礼品卡使用说明" width="520">
      <p class="pay-gcc-notice-p">
        请在礼品卡有效期内使用；结算时勾选礼品卡即可按规则抵扣订单金额，可与优惠券等活动叠加规则以平台说明为准。放弃勾选或取消抵扣将恢复对应余额。
      </p>
      <div class="pay-gcc-notice-foot">
        <el-button type="primary" @click="giftCardNoticeModal = false">我知道了</el-button>
      </div></el-dialog>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal, Spin } from "@/utils/message";
import { ArrowDown, ArrowUp, Check, Help } from "@element-plus/icons-vue";
import invoiceModal from "@/components/invoiceModal";
import addressManage from "@/components/addressManage";
import { memberAddress, delMemberAddress } from "@/api/address";
import {
  cartGoodsPay,
  createTrade,
  selectAddr,
  selectCoupon,
  selectGiftCard,
  setShipMethod,
  setStoreAddressId,
  shippingMethodList,
} from "@/api/cart";
import { getStoreAddress } from "@/api/shopentry.js";
import { isECoupon, shouldSkipPaymentPage } from "@/constants/goodsType";
import { useAppStore } from "@/stores/app";
import {
  buildCreateTradePayload,
  calcGiftCardDeductAmount,
  calcTotalSkuQuantity,
  extractSelectedCouponMap,
  extractSelectedGiftCardIds,
  filterAvailableShippingMethods,
  formatCouponUseScope,
  formatGiftExpire,
  formatGiftFaceValue,
  getShopGiftItems,
  resolveInvoiceDisplay,
  resolveUsedCouponIds,
} from "./helpers/payHelper.mjs";

defineOptions({ name: "Pay" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const logoImg = computed(() => appStore.logoImg);

const invModal = ref(null);
const address = ref(null);

const selectedStoreAddress = ref({});
const stepIndex = ref(1); // 顶部步骤条状态
const showEditBtn = ref(""); // 鼠标移入显示编辑按钮
const remarkEditing = ref({}); // 正在填写备注的店铺
const goodsType = ref(""); // 商品类型
const storeMoreAddr = ref(false);
const invoiceData = ref({});
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 100,
});
const shippingMethod = ref([]);
const storeAddressList = ref([]);
const selectedDeliverMethod = ref("LOGISTICS");
const addressList = ref([]); // 地址列表
const selectedAddress = ref({}); // 所选地址
const goodsList = ref([]); // 商品列表
const skuList = ref([]); // 商品sku列表
const priceDetailDTO = ref({}); // 商品价格
const totalNum = ref(0); // 购买数量
const addrId = ref(""); // 编辑地址传入的id
const moreAddr = ref(false); // 更多地址
const couponList = ref([]); // 可用优惠券列表
const usedCouponId = ref([]); // 已使用优惠券id
const selectedCoupon = ref({}); // 已选优惠券对象
const storeId = ref(""); // 店铺Id
const giftCardList = ref([]); // TradeDTO.canUseGiftCards
const giftCardNoticeModal = ref(false);
const giftCardDeductItems = ref([]); // 已选礼品卡抵扣明细（TradeDTO.giftCardDeductItems）
const tradeGiftCardDeductTotal = ref(null); // TradeDTO.giftCardDeductTotal
const selectedGiftCardCredentialIds = ref([]); // 已选凭证 id，与 deductItems 同步
const submitting = ref(false); // 提交订单防重复点击锁
// 各店铺备注输入框组件实例，key 为 remarkKey(shop)
const remarkInputRefs = {};

const invoiceDisplay = computed(() => resolveInvoiceDisplay(invoiceData.value));
const hasInvoiceInfo = computed(() => invoiceDisplay.value.hasInvoiceInfo);
const invoiceDisplayTitle = computed(() => invoiceDisplay.value.displayTitle);

const giftCardDeductAmount = computed(() =>
  calcGiftCardDeductAmount({
    tradeGiftCardDeductTotal: tradeGiftCardDeductTotal.value,
    giftCardDeductItems: giftCardDeductItems.value,
    priceDetailDTO: priceDetailDTO.value,
  })
);
/** 电子卡券结算：免地址、隐藏发票；优惠券/礼品卡/促销明细可用（M-02） */
const isECouponCheckout = computed(() => {
  return isECoupon(goodsType.value);
});
/** 虚拟型结算（核销虚拟 + 电子卡券）：均不需要收货地址 */
const isVirtualLikeCheckout = computed(() => {
  return goodsType.value === "VIRTUAL_GOODS" || isECouponCheckout.value;
});

onMounted(() => {
  init();
});

// 初始化数据
function init() {
  getGoodsDetail();
  getDistribution();
}
function goAddressManage() {
  // 跳转地址管理页面
  router.push("/home/MyAddress");
}
function getAddress() {
  // 获取收货地址列表
  memberAddress(searchForm)
    .then((res) => {
      if (res.success) {
        addressList.value = res.result?.records || [];
        addressList.value.forEach((e, index) => {
          if (e.id === selectedAddress.value.id && index > 2) {
            moreAddr.value = true;
          }
        });
      }
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示，地址列表保持为空，可正常新增地址
      console.warn("获取收货地址列表失败", err);
    });
}
// 获取配送方式列表
async function getDistribution() {
  try {
    const shopRes = await shippingMethodList({ way: route.query.way });
    if (shopRes.success) {
      shippingMethod.value = filterAvailableShippingMethods(shopRes.result);
    }
  } catch (err) {
    // 网络/登录异常已由 request 层统一提示，配送方式保持为空不影响页面其余模块
    console.warn("获取配送方式列表失败", err);
  }
}

async function getStoreAddressList() {
  getStoreAddress(storeId.value, searchForm)
    .then((res) => {
      if (res.success) {
        storeAddressList.value = res.result?.records || [];
        storeAddressList.value.forEach((e, index) => {
          if (e.id === selectedAddress.value.id && index > 2) {
            storeMoreAddr.value = true;
          }
        });
      }
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示，自提点列表保持为空
      console.warn("获取自提点列表失败", err);
    });
}
function getGoodsDetail() {
  // 订单商品详情
  Spin.show();
  cartGoodsPay({ way: route.query.way })
    .then((res) => {
      Spin.hide();
      if (res.success) {
        const result = res.result || {};
        if (!result.checkedSkuList || result.checkedSkuList.length === 0) {
          const firstSku = result.skuList?.[0];
          if (firstSku) {
            Modal.warning({
              title: "购物车存在无效商品！",
              content:
                "[" +
                (firstSku.goodsSku?.goodsName || "") +
                "]" +
                (firstSku.errorMessage || ""),
            });
          }
          router.push({
            path: "/cart",
            replace: true,
          });
          return;
        }
        goodsList.value = result.cartList || [];
        priceDetailDTO.value = result.priceDetailDTO || {};
        skuList.value = result.skuList || [];
        if (skuList.value[0]?.goodsSku) {
          goodsType.value = skuList.value[0].goodsSku.goodsType;
        }
        storeId.value = goodsList.value[0]?.storeId || "";
        if (result.receiptVO) {
          invoiceData.value = result.receiptVO;
        }
        const notSupArea = result.notSupportFreight;
        selectedCoupon.value = extractSelectedCouponMap(result);
        if (notSupArea) {
          const content = notSupArea.map((e) => e.goodsSku?.goodsName || "");
          Modal.warning({
            title: "以下商品超出配送区域",
            content: content.toString(),
          });
        }
        if (result.memberAddress) {
          selectedAddress.value = result.memberAddress;
        }
        getAddress();
        getStoreAddressList();
        totalNum.value = calcTotalSkuQuantity(skuList.value);
        couponList.value = result.canUseCoupons || [];
        usedCouponId.value = resolveUsedCouponIds(
          couponList.value,
          selectedCoupon.value
        );
        giftCardDeductItems.value = Array.isArray(result.giftCardDeductItems)
          ? result.giftCardDeductItems
          : [];
        tradeGiftCardDeductTotal.value =
          result.giftCardDeductTotal != null &&
          result.giftCardDeductTotal !== ""
            ? Number(result.giftCardDeductTotal)
            : null;
        giftCardList.value = Array.isArray(result.canUseGiftCards)
          ? result.canUseGiftCards
          : [];
        selectedGiftCardCredentialIds.value =
          extractSelectedGiftCardIds(result);
      }
    })
    .catch((err) => {
      Spin.hide();
      // 网络/登录异常已由 request 层统一提示；这里兜底 404 与返回数据结构异常
      if (!err?.data || err?.data?.message) {
        Message.error(err?.data?.message || "结算数据加载失败，请稍后重试");
      }
      console.warn("获取结算数据失败", err);
    });
}
function toggleGiftCard(item) {
  if (!item || item.id == null || item.id === "") {
    return;
  }
  useGiftCard(item.id, !isGiftCardSelected(item));
}
function isGiftCardSelected(item) {
  if (!item || !selectedGiftCardCredentialIds.value.length) {
    return false;
  }
  const id = item.id != null ? String(item.id) : "";
  return Boolean(id && selectedGiftCardCredentialIds.value.includes(id));
}
function useGiftCard(credentialId, used) {
  const params = {
    way: route.query.way,
    used,
  };
  if (credentialId != null && credentialId !== "") {
    params.credentialId = String(credentialId);
  }
  selectGiftCard(params)
    .then((res) => {
      if (res.success) {
        init();
      }
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示
      console.warn("选择礼品卡失败", err);
    });
}
function remarkKey(shop) {
  return shop.storeId || shop.storeName;
}
function remarkInputRef(shop) {
  return (el) => {
    remarkInputRefs[remarkKey(shop)] = el;
  };
}
function isRemarkOpen(shop) {
  return !!remarkEditing.value[remarkKey(shop)];
}
function openRemark(shop) {
  const key = remarkKey(shop);
  remarkEditing.value = { ...remarkEditing.value, [key]: true };
  nextTick(() => {
    const input = remarkInputRefs[remarkKey(shop)];
    const target = Array.isArray(input) ? input[0] : input;
    target?.focus?.();
  });
}
function closeRemark(shop) {
  if (shop.remark) {
    shop.remark = String(shop.remark).trim();
  }
  const key = remarkKey(shop);
  remarkEditing.value = { ...remarkEditing.value, [key]: false };
}
function selectAddress(item) {
  // 选择地址
  const params = {
    way: route.query.way,
    shippingAddressId: item.id,
  };
  selectAddr(params)
    .then((res) => {
      if (res.success) {
        Message.success("选择收货地址成功");
        getGoodsDetail();
      }
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示
      console.warn("选择收货地址失败", err);
    });
}
function selectStoreAddress(item) {
  // 选择自提地址
  setStoreAddressId(item.id, route.query.way)
    .then((res) => {
      if (res.success) {
        Message.success("选择自提地址成功");
        selectedStoreAddress.value = item;
        getGoodsDetail();
      }
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示
      console.warn("选择自提地址失败", err);
    });
}
function selectDeliverMethod(item) {
  const params = {
    way: route.query.way,
    shippingMethod: item.value,
  };
  setShipMethod(params)
    .then((res) => {
      if (res.success) {
        selectedDeliverMethod.value = item.value;
        getGoodsDetail();
      }
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示
      console.warn("切换配送方式失败", err);
    });
}
function editAddress(id) {
  // 编辑地址
  addrId.value = id;
  address.value.show();
}
function addrChange() {
  // 添加，编辑地址回显
  getAddress();
}
function delAddress(item) {
  // 删除地址
  Modal.confirm({
    title: "提示",
    content: "你确定删除这个收货地址",
    onOk: () => {
      delMemberAddress(item.id)
        .then((res) => {
          if (res.success) {
            Message.success("删除成功");
            getAddress();
          }
        })
        .catch((err) => {
          // 网络/登录异常已由 request 层统一提示
          console.warn("删除收货地址失败", err);
        });
    },
    onCancel: () => {},
  });
}
function getShopGifts(shop) {
  return getShopGiftItems(shop);
}
function goGoodsDetail(skuId, goodsId) {
  // 跳转商品详情
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}
// 跳转店铺首页
function goShopPage(id) {
  router.push({
    path: "/merchant",
    query: { id },
  });
}
function useCoupon(id, used) {
  // 使用优惠券
  const params = {
    way: route.query.way,
    memberCouponId: id,
    used, // true 为使用，false 为弃用
  };
  selectCoupon(params)
    .then((res) => {
      if (res.success) init();
    })
    .catch((err) => {
      // 网络/登录异常已由 request 层统一提示
      console.warn("使用优惠券失败", err);
    });
}
function editInvoice() {
  // 编辑发票信息
  invModal.value.invoiceAvailable = true;
}
function getInvMsg(item) {
  // 获取发票信息
  if (item) {
    init();
    invModal.value.invoiceAvailable = false;
  }
}

function pay() {
  // 防止重复点击导致并发提交订单
  if (submitting.value) return;
  const params = buildCreateTradePayload({
    way: route.query.way,
    goodsList: goodsList.value,
  });

  submitting.value = true;
  Spin.show();
  createTrade(params)
    .then((res) => {
      if (res.success) {
        if (shouldSkipPaymentPage(res.result, params.way)) {
          router.push("/payDone");
          return;
        }
        router.push({
          path: "/payment",
          query: { orderType: "TRADE", sn: res.result.sn },
        });
      } else if (res.message) {
        Message.warning(res.message);
      }
    })
    .catch((err) => {
      // 网络错误已由 request 层统一提示，这里兜底 404 与返回结构异常等未被提示的错误
      if (!err?.data || err?.data?.message) {
        Message.error(
          err?.data?.message || err?.message || "提交订单失败，请稍后重试"
        );
      }
      console.warn("提交订单失败", err);
    })
    .finally(() => {
      submitting.value = false;
      Spin.hide();
    });
}
// 优惠券可用范围
function useScope(type, storeName) {
  return formatCouponUseScope(type, storeName);
}
</script>

<style scoped lang="scss" src="./pay.scss"></style>
