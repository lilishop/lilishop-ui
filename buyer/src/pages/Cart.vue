<template>
  <div class="cart" @click="couponAvailable = false">
    <TopBar></TopBar>
    <!-- LOGO 搜索 -->
    <div class="width_1200 logo">
      <div>
        <router-link to="/" class="logo-link" aria-label="返回首页"><img :src="logoImg" alt="商城首页" decoding="async" /></router-link>
        <h1 class="cart-page-title">
          购物车(<span>{{ goodsTotal }}</span>)
        </h1>
      </div>
      <div class="cart-steps" aria-label="购物步骤">
        <span :class="stepIndex == 0 ? 'active' : ''" :aria-current="stepIndex == 0 ? 'step' : undefined">1.我的购物车</span>
        <i class="icomoon icon-next" :class="stepIndex == 0 ? 'active-arrow' : ''" aria-hidden="true"></i>
        <span :class="stepIndex == 1 ? 'active' : ''" :aria-current="stepIndex == 1 ? 'step' : undefined">2.填写订单信息</span>
        <i class="icomoon icon-next" :class="stepIndex == 1 ? 'active-arrow' : ''" aria-hidden="true"></i>
        <span :class="stepIndex == 2 ? 'active' : ''" :aria-current="stepIndex == 2 ? 'step' : undefined">3.成功提交订单</span>
      </div>
    </div>
    <el-divider />
    <!-- 购物车主体 -->
    <main class="cart-content width_1200 center">
      <!-- 购物车商品列表 -->
      <div class="cart-goods">
        <div class="cart-goods-table">
        <div v-if="cartList.length > 0" class="cart-goods-title">
          <div class="width_60 cart-col-check">
            <el-checkbox
              v-model="allChecked"
              @change="changeChecked(allChecked, 'all')"
              >全选</el-checkbox
            >
          </div>
          <div class="goods-title">商品</div>
          <div class="width_150">单价（元）</div>
          <div class="width_100">数量</div>
          <div class="width_150">小计</div>
          <div class="cart-ops-col">操作</div>
        </div>
        <div v-if="!isLoggedIn" class="cart-empty cart-empty--guest">
          <p class="cart-empty-title">您尚未登录，登录后可同步购物车中的商品</p>
          <div class="cart-empty-actions">
            <el-button type="danger" @click="goLogin">立即登录</el-button>
            <el-button @click="router.push('/')">随便逛逛</el-button>
          </div>
        </div>
        <div v-else-if="cartList.length === 0" class="cart-empty">
          <p class="cart-empty-title">购物车空空如也</p>
          <div class="cart-empty-actions">
            <el-button type="danger" @click="router.push('/')">去选购</el-button>
          </div>
        </div>
        <div v-else class="cart-goods-list-box">
          <div
            class="cart-shop-group"
            v-for="(shop, index) in cartList"
            :key="index"
          >
            <div class="shop-name">
              <div class="width_60 cart-col-check">
                <el-checkbox
                  v-model="shop.checked"
                  :aria-label="'选择店铺 ' + shop.storeName"
                  @change="changeChecked(shop.checked, 'shop', shop.storeId)"
                ></el-checkbox>
              </div>
              <div class="shop-info">
                <button type="button" class="go-shop-page" @click="goShopPage(shop.storeId)">{{
                  shop.storeName
                }}</button>
              <div v-if="shop.couponList.length" class="shop-coupon-wrap" @click.stop>
                <button
                  type="button"
                  class="shop-coupon"
                  :class="couponAvailable === index ? 'shop-coupon-show' : ''"
                  :aria-expanded="couponAvailable === index"
                  aria-label="查看店铺优惠券"
                  @click.stop="showCoupon(shop.id, index)"
                ></button>
                <!-- 优惠券模态框 -->
                <div v-if="couponAvailable === index" class="shop-coupon-popover">
                  <div
                    class="coupon-item"
                    v-for="(item, couponIndex) in shop.couponList"
                    :key="couponIndex"
                  >
                    <span v-if="item.couponType === 'PRICE'"
                      >¥{{ item.price }}</span>
                    <span v-if="item.couponType === 'DISCOUNT'"
                      >{{ item.couponDiscount }}折</span>
                    <span>{{ item.consumeThreshold > 0 ? '满' + item.consumeThreshold + '元可用' : '无门槛使用' }}</span>
                    <el-button
                      class="coupon-btn"
                      size="small"
                      type="primary"
                      @click="receiveShopCoupon(item)"
                      :disabled="item.disabled"
                      >{{ item.disabled ? "已领取" : "领取" }}</el-button
                    >
                  </div>
                </div>
              </div>
              <div class="promotion-notice">{{ shop.promotionNotice }}</div>
              </div>
            </div>
            <template v-for="(goods, goodsIndex) in shop.skuList" :key="goods.goodsSku?.id || goodsIndex">
              <div class="goods-item">
              <div class="width_60 cart-col-check">
                <el-checkbox
                  v-model="goods.checked"
                  :aria-label="'选择商品 ' + goods.goodsSku.goodsName"
                  @change="
                    changeChecked(goods.checked, 'goods', goods.goodsSku.id)
                  "
                ></el-checkbox>
              </div>
              <button
                type="button"
                class="goods-title goods-title-btn"
                @click="
                  goGoodsDetail(goods.goodsSku.id, goods.goodsSku.goodsId)
                "
              >
                <div class="cart-goods-thumb">
                  <GoodsThumb :src="goods.goodsSku.thumbnail" :alt="goods.goodsSku.goodsName" />
                </div>
                <div>
                  <p>
                    {{ goods.goodsSku.goodsName }}
                  </p>
                  <div class="promotion" v-if="getSeckill(goods)">
                    <span>秒杀</span>
                    <promotion
                      :time="getSeckill(goods).endTime"
                      type="cart"
                    ></promotion>
                  </div>
                  <div class="promotion" v-if="getFullDiscount(goods)">
                    <span>{{ getFullDiscountTag(goods) }}</span>
                  </div>
                  <div class="promotion" v-if="getSingleReduction(goods)">
                    <span>单品立减</span>
                    <p v-if="getSingleReduction(goods).fullMinus">
                      每件立减{{ getSingleReduction(goods).fullMinus }}元
                    </p>
                  </div>
                </div>
              </button>
              <div class="width_150 cart-col-price">
                {{ $filters.unitPrice(goods.purchasePrice, "¥") }}
              </div>
              <div class="width_100 cart-col-qty">
                <el-input-number
                  :min="1"
                  :max="Math.max(Number(goods.goodsSku.quantity) || 1, Number(goods.num) || 1)"
                  :precision="0"
                  size="small"
                  :aria-label="goods.goodsSku.goodsName + ' 购买数量'"
                  v-model="goods.num"
                  @change="changeNum(goods.num, goods.goodsSku.id)"
                ></el-input-number>
                <div class="cart-qty-stock">
                  {{ goods.goodsSku.quantity > 0 ? "有货" : "无货" }}
                </div>
              </div>
              <div class="width_150 cart-col-subtotal">
                {{ $filters.unitPrice(goods.subTotal, "¥") }}
              </div>
              <div class="cart-ops-col">
                <div v-if="!goods.errorMessage" class="cart-ops">
                  <el-button
                    size="small"
                    class="cart-del-btn"
                    @click="delGoods(goods.goodsSku.id)"
                    >删除</el-button
                  >
                  <el-button
                    size="small"
                    class="cart-collect-btn"
                    :class="{ 'is-collected': goods.isCollected }"
                    @click="handleCollect(goods)"
                    >{{ goods.isCollected ? "已收藏" : "收藏" }}</el-button
                  >
                </div>
              </div>
              <div class="error-goods" v-if="goods.errorMessage">
                <div>{{ goods.errorMessage }}</div>
                <el-button type="primary" @click="delGoods(goods.goodsSku.id)"
                  >删除</el-button
                >
              </div>
            </div>
            </template>
          </div>
        </div>
        </div>
        <!-- 底部支付栏（仅购物车有商品时展示，未勾选商品时结算按钮置灰） -->
        <div v-if="cartList.length > 0" class="cart-goods-footer">
          <div>
            <div class="width_60 cart-col-check">
              <el-checkbox
                v-model="allChecked"
                @change="changeChecked(allChecked, 'all')"
                >全选</el-checkbox
              >
            </div>
            <button type="button" class="width_100 handle-btn" @click="delGoods()">
              删除选中商品
            </button>
            <!-- <div class="width_100 handle-btn" @click="collectGoods">移到我的收藏</div> -->
            <button type="button" class="width_100 handle-btn" @click="clearCart">
              清空购物车
            </button>
          </div>
          <div>
            <div class="selected-count" aria-live="polite">
              已选择<span>{{ checkedNum }}</span>件商品
            </div>
            <div class="ml_20 save-price">
              已节省<span>{{ $filters.unitPrice(priceDetailDTO.discountPrice, "¥") }}</span>
            </div>
            <div class="ml_20 total-price">
              总价（不含运费）：
              <div>{{ $filters.unitPrice(priceDetailDTO.flowPrice, "¥") }}</div>
            </div>
            <button
              type="button"
              class="pay ml_20"
              :class="{ 'pay--disabled': checkedNum === 0 }"
              :disabled="checkedNum === 0"
              @click="pay"
            >去结算</button>
          </div>
        </div>
      </div>
      <div v-if="loading && cartList.length === 0" class="cart-skeleton-box" aria-busy="true">
        <el-skeleton :rows="5" animated />
      </div>
    </main>
    <BaseFooter class="footer"></BaseFooter>
  </div>
</template>

<script>
export default {
  name: "Cart",
  beforeRouteEnter(to, from, next) {
    window.scrollTo(0, 0);
    next();
  },
};
</script>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import Promotion from "@/components/goodsDetail/Promotion";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import * as APICart from "@/api/cart";
import * as APIMember from "@/api/member";
import { isECoupon } from "@/constants/goodsType";
import storage from "@/plugins/storage.js";
import { useAppStore } from "@/stores/app";

const router = useRouter();
const appStore = useAppStore();

const logoImg = computed(() => appStore.logoImg);
const isLoggedIn = computed(() =>
  Boolean(storage.getItem("accessToken") && storage.getItem("userInfo"))
);

/** 引导游客前往登录页并在登录后返回购物车 */
function goLogin() {
  router.push({
    path: "/login",
    query: { rePath: "/cart" },
  });
}

const couponAvailable = ref(false); // 展示优惠券
const stepIndex = ref(0); // 当前处于哪一步，购物车==0，填写订单信息==1，成功提交订单==2
const goodsTotal = ref(0); // 商品数量
const checkedNum = ref(0); // 选中数量
const allChecked = ref(false); // 全选
const loading = ref(false); // 加载状态
const cartList = ref([]); // 购物车列表
const couponList = ref([]); // 优惠券列表
const priceDetailDTO = ref({}); // 价格明细
const skuList = ref([]); // sku列表

// 跳转商品详情
function goGoodsDetail(skuId, goodsId) {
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
// 同步购物车商品收藏状态
async function syncCartCollectionStatus() {
  if (!storage.getItem("userInfo") || !cartList.value.length) return;
  const skuIds = [];
  cartList.value.forEach((shop) => {
    (shop.skuList || []).forEach((goods) => {
      goods.isCollected = false;
      if (goods.goodsSku && goods.goodsSku.id) {
        skuIds.push(goods.goodsSku.id);
      }
    });
  });
  const uniqueSkuIds = [...new Set(skuIds)];
  await Promise.all(
    uniqueSkuIds.map(async (skuId) => {
      try {
        const res = await APIMember.isCollection("GOODS", skuId);
        if (res.success && res.result) {
          cartList.value.forEach((shop) => {
            (shop.skuList || []).forEach((goods) => {
              if (goods.goodsSku && goods.goodsSku.id === skuId) {
                goods.isCollected = true;
              }
            });
          });
        }
      } catch (e) {
        // 单个查询失败不影响其他商品
      }
    })
  );
}
// 收藏 / 取消收藏商品
function handleCollect(goods) {
  const skuId = goods.goodsSku && goods.goodsSku.id;
  if (!skuId) return;
  if (goods.isCollected) {
    Modal.confirm({
      title: "取消收藏",
      content: "确定取消收藏该商品吗？",
      onOk: () => {
        return APIMember.cancelCollect("GOODS", skuId).then((res) => {
          if (res.success) {
            goods.isCollected = false;
            Message.success("取消收藏成功");
          }
        });
      },
      onCancel: () => {},
    });
    return;
  }
  Modal.confirm({
    title: "收藏",
    content: "商品收藏后可在个人中心我的收藏查看",
    onOk: () => {
      return APIMember.collectGoods("GOODS", skuId).then((res) => {
        if (res.success) {
          goods.isCollected = true;
          Message.success("收藏商品成功");
        }
      });
    },
    onCancel: () => {},
  });
}
// 删除商品
function delGoods(id) {
  const idArr = [];
  if (!id) {
    const list = cartList.value;
    list.forEach((shop) => {
      shop.skuList.forEach((goods) => {
        if (goods.checked) {
          idArr.push(goods.goodsSku.id);
        }
      });
    });
  } else {
    idArr.push(id);
  }
  if (!idArr.length) {
    Message.warning("请先选择要删除的商品");
    return;
  }
  Modal.confirm({
    title: "删除",
    content: id ? "确定要删除该商品吗？" : `确定要删除已选中的 ${idArr.length} 件商品吗？`,
    onOk: () => {
      return APICart.delCartGoods({ skuIds: idArr.toString() }).then((res) => {
        if (res.success) {
          Message.success("删除成功");
          getCartList();
        } else {
          Message.error(res.message);
        }
      });
    },
  });
}
// 清空购物车
function clearCart() {
  Modal.confirm({
    title: "提示",
    content: "确定要清空购物车吗？清空后不可恢复",
    onOk: () => {
      APICart.clearCart().then((res) => {
        if (res.success) {
          Message.success("清空购物车成功");
          getCartList();
        } else {
          Message.error(res.message);
        }
      });
    },
  });
}
// 获取商品绑定的秒杀活动
function getSeckill(goods) {
  const map = goods?.promotionMap;
  if (map) {
    const key = Object.keys(map).find((k) => k.startsWith("SECKILL-"));
    if (key && map[key]) return map[key];
  }
  return Array.isArray(goods?.promotions)
    ? goods.promotions.find((p) => p && p.promotionType === "SECKILL") || null
    : null;
}
// 获取商品绑定的满额/多件优惠活动
function getFullDiscount(goods) {
  const map = goods?.promotionMap;
  if (map) {
    const key = Object.keys(map).find((k) => k.startsWith("FULL_DISCOUNT-"));
    if (key && map[key]) return map[key];
  }
  return Array.isArray(goods?.promotions)
    ? goods.promotions.find((p) => p && p.promotionType === "FULL_DISCOUNT") || null
    : null;
}
// 获取满额/多件优惠标签文本
function getFullDiscountTag(goods) {
  const fd = getFullDiscount(goods);
  if (!fd) return "满减";
  if (fd.activityType === "FULL_COUNT_MINUS") return "多件优惠";
  if (fd.activityType === "FULL_RATE") return "满折";
  if (fd.activityType === "FULL_GIFT") return "满赠";
  return "满减";
}
// 获取商品绑定的单品立减活动
function getSingleReduction(goods) {
  const map = goods?.promotionMap;
  if (map) {
    const key = Object.keys(map).find((k) => k.startsWith("SINGLE_REDUCTION-"));
    if (key && map[key]) return map[key];
  }
  return Array.isArray(goods?.promotions)
    ? goods.promotions.find((p) => p && p.promotionType === "SINGLE_REDUCTION") || null
    : null;
}
// 跳转支付页面
function pay() {
  if (!checkedNum.value) {
    Message.warning("请至少选择一件商品");
    return;
  }
  const hasECoupon = cartList.value.some((shop) =>
    (shop.skuList || []).some(
      (goods) => goods.checked && isECoupon(goods.goodsSku && goods.goodsSku.goodsType)
    )
  );
  if (hasECoupon) {
    Message.warning("电子卡券请使用立即购买，不可通过购物车结算");
    return;
  }
  router.push({ path: "/pay", query: { way: "CART" } });
}
// 展示优惠券
function showCoupon(storeId, index) {
  couponAvailable.value = index;
}
// 设置购买数量
function changeNum(val, id) {
  if (val) {
    APICart.setCartGoodsNum({ skuId: id, num: val }).then((res) => {
      if (res.success) {
        getCartList();
      }
    });
  }
}
// 设置商品选中状态
async function changeChecked(status, type, id) {
  const check = status ? 1 : 0;
  if (type === "all") {
    // 全选
    await APICart.setCheckedAll({ checked: check });
  } else if (type === "shop") {
    // 选中店铺所有商品
    await APICart.setCheckedSeller({ checked: check, storeId: id });
  } else {
    // 单个商品
    await APICart.setCheckedGoods({ checked: check, skuId: id });
  }

  getCartList();
}
// 领取优惠券
async function receiveShopCoupon(item) {
  let res = await APIMember.receiveCoupon(item.id);
  if (res.success) {
    item["disabled"] = true;
    Message.success("领取成功");
  } else {
    Message.error(res.message);
  }
}
// 购物车列表
async function getCartList() {
  loading.value = true;
  try {
    const res = await APICart.cartGoodsAll();
    if (res && res.success) {
      const nextCartList = Array.isArray(res.result?.cartList) ? res.result.cartList : [];
      const nextSkuList = Array.isArray(res.result?.skuList) ? res.result.skuList : [];
      cartList.value = nextCartList;
      priceDetailDTO.value = res.result?.priceDetailDTO || {};
      skuList.value = nextSkuList;
      checkedNum.value = 0;
      let totalQty = 0;
      let allCheckedVal = nextSkuList.length > 0;
      for (let i = 0; i < nextSkuList.length; i++) {
        const itemQty = Number(nextSkuList[i].num) || 0;
        totalQty += itemQty;
        if (nextSkuList[i].checked) {
          checkedNum.value += itemQty;
        } else {
          allCheckedVal = false;
        }
      }
      goodsTotal.value = totalQty;
      appStore.setCartNum(totalQty);
      storage.setItem("cartNum", totalQty);
      allChecked.value = allCheckedVal;

      // 并行拉取各店铺优惠券，单店失败不影响购物车主体展示
      await Promise.allSettled(
        nextCartList.map(async (shop) => {
          if (!Array.isArray(shop.couponList)) {
            shop.couponList = [];
          }
          const list = await APIMember.couponList({ storeId: shop.storeId });
          if (list && list.success && Array.isArray(list.result?.records)) {
            shop.couponList.push(...list.result.records);
          }
        })
      );
      syncCartCollectionStatus();
    }
  } catch (error) {
    // 异常提示由全局拦截器兜底
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  // 游客访问购物车时不发起需要鉴权的接口，避免触发 401 弹窗打断浏览
  if (!isLoggedIn.value) {
    cartList.value = [];
    goodsTotal.value = 0;
    return;
  }
  getCartList();
  APICart.cartCount().then((res) => {
    // 购物车商品数量
    if (res.success) goodsTotal.value = res.result;
  });
});
</script>

<style scoped lang="scss">
.cart-goods-thumb {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 6px;
  overflow: hidden;
  background: #f7f8fa;
}

.cart-skeleton-box {
  padding: 24px;
  margin-top: 12px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
}

.footer{
  margin-top: 10px;
}
/** logo 搜索 start **/
.logo {
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px auto 0;
  div:nth-child(1) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .logo-link {
      display: inline-flex;
      align-items: center;
      border-radius: 4px;

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }
    }
    img {
      width: 150px;
      height: auto;
      display: block;
    }
    .cart-page-title {
      width: 200px;
      color: #606266;
      font-size: 16px;
      font-weight: normal;
      margin: 0 20px;
      font-variant-numeric: tabular-nums;
      span {
        color: $theme_color;
      }
    }
  }
}
.cart-content {
  margin: 20px auto;
  width: 1200px;
  position: relative;
}
/** logo end */
/** step步骤条 */
.cart-steps {
  height: 30px;
  display: flex;
  align-items: center;
  gap: 12px;

  span {
    @include content_color($light_content_color);
    height: 30px;
    text-align: center;
    line-height: 30px;
    display: inline-block;
    padding: 0 15px;
    flex-shrink: 0;
  }

  .icon-next {
    flex-shrink: 0;
    font-size: 14px;
  }

  .active {
    border-radius: 50px;
    background-color: $theme_color;
    color: #fff;
  }

  .active-arrow {
    color: $theme_color;
  }
}
/** 商品列表 */
.cart-goods {
  .cart-goods-table {
    border: 1px solid #eee;
    background: #fff;
    padding: 0 8px;
  }
  &-title {
    height: 44px;
    background: #fff;
    color: #606266;
    font-size: 13px;
    display: flex;
    align-items: center;
    padding: 0 12px;
    border-bottom: 1px solid #f0f0f0;
    div:not(.cart-col-check) {
      text-align: center;
    }
    .goods-title {
      flex: 1;
    }
  }
  .cart-empty {
    width: 100%;
    text-align: center;
    min-height: 280px;
    padding: 96px 20px;
    box-sizing: border-box;

    .cart-empty-title {
      font-size: 16px;
      color: #4e5969;
      margin: 0 0 24px;
    }

    .cart-empty-actions {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
    }
  }
  .cart-goods-list-box {
    @include background_color($light_white_background_color);
  }
  .cart-col-check {
    width: 60px;
    min-width: 60px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    text-align: left;

    :deep(.el-checkbox) {
      margin-right: 0;
    }
  }
  .cart-shop-group {
    &:not(:last-child) {
      border-bottom: 1px solid #e0e0e0;
    }
    .shop-name {
      min-height: 48px;
      height: auto;
      display: flex;
      align-items: center;
      padding: 8px 12px;
      color: #171A26;
      font-size: 15px;
      font-weight: 600;
      position: relative;
      @include title_color($light_title_color);
      .shop-info {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        .promotion-notice {
          margin-left: auto;
        }
      }
      .go-shop-page {
        border: none;
        background: transparent;
        padding: 0;
        font: inherit;
        color: inherit;
        cursor: pointer;
        border-radius: 3px;

        &:hover {
          color: $theme_color;
        }

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: 2px;
        }
      }
      .customer-service {
        margin-left: 5px;
        color: #fcc217;
        cursor: pointer;
        &:hover {
          color: $theme_color;
        }
      }
      /** 优惠券 */
      .shop-coupon-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        margin-left: 8px;
      }
      .shop-coupon {
        width: 80px;
        height: 24px;
        flex-shrink: 0;
        border: none;
        padding: 0;
        cursor: pointer;
        background: url(../assets/images/cart-coupon-icons02.png) 0 0 no-repeat;

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: 2px;
        }
      }
      .shop-coupon-popover {
        position: absolute;
        top: 35px;
        left: 0;
        width: 300px;
        height: 300px;
        background-color: #fff;
        border: 1px solid $theme_color;
        z-index: 1;
        padding: 10px 20px;
        &::before {
          content: "";
          display: block;
          background: url(../assets/images/cart-coupon-icons02.png) 0 -58px no-repeat;
          width: 80px;
          height: 12px;
          position: absolute;
          top: -12px;
          left: 0;
        }
        .coupon-item {
          margin-bottom: 10px;
          span:nth-child(1) {
            border: 1px solid #e33937;
            display: inline-block;
            padding: 3px 10px;
            color: $theme_color;
            border-radius: 3px;
          }
          span:nth-child(2) {
            font-size: 14px;
            margin-left: 5px;
            color: #606266;
          }
          .coupon-btn {
            height: 28px;
            float: right;
            font-size: 14px;
          }
          &::after {
            display: block;
            content: "";
            clear: right;
          }
        }
      }
      .promotion-notice {
        text-align: right;
        font-size: 13px;
        color: #606266;
        font-weight: 400;
        flex-shrink: 0;
        margin-left: 10px;
      }
      .shop-coupon-show {
        background-position-y: -34px;
      }
    }
    .goods-item {
      position: relative;
      @extend .cart-goods-title;
      background: transparent;
      border-top: 1px solid #f0f0f0;
      padding: 16px 12px 28px;
      height: auto;
      .cart-col-check {
        padding-left: 20px;
        box-sizing: border-box;
      }
      > div:nth-child(1) {
        width: 60px;
      }
      > .goods-title-btn {
        border: none;
        background: transparent;
        padding: 0 0 0 20px;
        font: inherit;
        text-align: left;
        cursor: pointer;
        display: flex;
        box-sizing: border-box;
        position: relative;
        border-radius: 4px;

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: 2px;
        }

        img {
          width: 72px;
          height: 72px;
          border-radius: 4px;
          object-fit: cover;
          background: #f5f5f5;
          flex-shrink: 0;
        }
        > div > p {
          color: #171A26;
          font-size: 15px;
          line-height: 22px;
          text-align: left;
          margin-left: 12px;
          &:hover {
            color: $theme_color;
          }
        }
      }
      .cart-col-price,
      .cart-col-subtotal {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        text-align: center;
        color: #171A26;
        font-size: 15px;
        font-variant-numeric: tabular-nums;
      }
      .cart-col-subtotal {
        color: $theme_color;
        font-weight: 600;
      }
      .cart-col-qty {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;

        :deep(.el-input-number) {
          width: 100%;
        }

        .cart-qty-stock {
          font-size: 14px;
          position: absolute;
          top: calc(100% + 4px);
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          line-height: 1.2;
          color: #606266;
          font-size: 13px;
        }
      }
      .num-input {
        width: 60px;
        border: 1px solid #999;
        border-radius: 5px;
        padding: 0 5px;
        &:focus {
          outline-color: $theme_color;
        }
      }
      .error-goods {
        position: absolute;
        inset: 0;
        background-color: rgba($color: #999, $alpha: 0.5);
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 30px 0 150px;
        box-sizing: border-box;
        color: #000;
      }
    }
  }
  &-footer {
    @extend .cart-goods-title;
    position: sticky;
    bottom: 0;
    height: 64px;
    border-top: 1px solid #f0f0f0;
    margin-top: 0;
    padding: 0 0 0 12px;
    line-height: 64px;
    justify-content: space-between;
    color: #171A26;
    font-size: 14px;
    > div {
      display: flex;
    }
    .selected-count {
      font-variant-numeric: tabular-nums;
      span {
        color: $theme_color;
      }
    }

    .save-price {
      font-variant-numeric: tabular-nums;
      span {
        color: #000;
      }
    }
    .total-price div {
      color: $theme_color;
      font-size: 22px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .pay {
      border: none;
      padding: 0;
      font-family: inherit;
      background-color: $theme_color;
      width: 160px;
      font-size: 16px;
      color: #fff;
      height: 100%;
      line-height: 64px;
      cursor: pointer;

      &:hover {
        opacity: 0.92;
      }

      &:focus-visible {
        outline: 2px solid #171A26;
        outline-offset: -3px;
      }
    }
  }
  .handle-btn {
    border: none;
    background: transparent;
    padding: 0 4px;
    font-family: inherit;
    font-size: 14px;
    color: #606266;
    cursor: pointer;
    border-radius: 3px;
    &:hover {
      color: $theme_color;
    }
    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}
.like {
  width: 1200px;
  margin: 10px auto;
  // padding: 20px 0;
  @include white_background_color();
}
.likeGoods,
.shop-nav-container {
  width: 1200px;
  margin: 0 auto;
}
.el-divider {
  background: $theme_color;
  height: 2px;
}
.width_150 {
  width: 150px;
}
.width_60 {
  width: 60px;
}
.promotion {
  display: flex;
  align-items: center;
  margin-top: 6px;
  line-height: 1.4;
  > span {
    display: inline-block;
    border: 1px solid $theme_color;
    color: $theme_color;
    font-size: 12px;
    line-height: 18px;
    border-radius: 2px;
    padding: 0 6px;
  }
  > p {
    font-size: 12px;
    line-height: 20px;
    margin: 0 0 0 8px;
    color: #606266;
  }
}
.cart-goods-footer > div {
  display: flex;
  align-items: center;
  overflow: hidden;
}
.total-price {
  display: flex;
  align-items: center;
}

.cart-ops-col {
  width: 130px;
  min-width: 130px;
  flex-shrink: 0;
}

.cart-ops {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: nowrap;
}

.cart-del-btn,
.cart-collect-btn {
  height: auto !important;
  margin: 0 !important;
  padding: 0 4px !important;
  border: none !important;
  background: transparent !important;
  color: #171A26 !important;
  font-size: 14px !important;

  &:hover,
  &:focus {
    color: $theme_color !important;
    background: transparent !important;
  }
}

.cart-collect-btn.is-collected {
  color: $theme_color !important;
}

.pay--disabled {
  background: #d9dce3 !important;
  color: #ffffff !important;
  cursor: not-allowed !important;
}
</style>
<style>
.el-input-number .el-input__inner {
  text-align: center;
}

</style>



