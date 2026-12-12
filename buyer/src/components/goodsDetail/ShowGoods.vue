<template>
  <div class="wrapper">
    <div class="item-detail-show">
      <!-- 详情左侧展示数据、图片，收藏、举报 -->
      <div class="item-detail-left">
        <!-- 大图、放大镜（视频商品首项为视频） -->
        <div class="item-detail-big-img" v-if="mediaList[mediaIndex]">
          <el-image
            v-show="!isCurrentVideo"
            :src="currentImg"
            :preview-src-list="imageOnlyList"
            :initial-index="currentImagePreviewIndex"
            preview-teleported
            fit="cover"
            style="width: 100%; height: 100%; cursor: zoom-in"
          />
          <div v-show="isCurrentVideo" class="goods-video-wrap">
            <div class="goods-video-bg" :style="videoBgStyle"></div>
            <div
              v-show="hasVideo"
              id="goodsVideoPlayer"
              class="goods-video-player"
            ></div>
          </div>
        </div>

        <div
          class="item-detail-img-row"
          :class="{ 'has-arrows': showThumbArrows }"
          role="group"
          aria-label="商品媒体相册"
        >
          <button
            v-if="showThumbArrows"
            type="button"
            class="thumb-nav-btn thumb-nav-prev"
            :disabled="!canPrevThumb"
            aria-label="查看上一张缩略图"
            @click="prevThumb"
          >
            <el-icon aria-hidden="true"><ArrowLeft /></el-icon>
          </button>
          <div class="item-detail-thumb-viewport">
            <div class="item-detail-thumb-track" :style="thumbTrackStyle">
              <button
                type="button"
                class="item-detail-img-small"
                :class="{ 'is-active': mediaIndex === index }"
                :aria-pressed="mediaIndex === index"
                :aria-label="item.type === 'video' ? '查看商品视频' : '查看商品主图 ' + (index + 1)"
                @mouseover="switchMedia(index)"
                @focus="switchMedia(index)"
                @click="switchMedia(index)"
                v-for="(item, index) in mediaList"
                :key="index"
              >
                <video
                  v-if="item.type === 'video'"
                  class="video-thumb"
                  :src="item.url"
                  muted
                  preload="metadata"
                  playsinline
                ></video>
                <img
                  v-else
                  :src="mediaThumb(item)"
                  alt=""
                  :width="showThumbArrows ? 80 : 92"
                  :height="showThumbArrows ? 80 : 92"
                  loading="lazy"
                  decoding="async"
                />
                <span v-if="item.type === 'video'" class="video-badge" aria-hidden="true">
                  <img :src="playIcon" alt="" width="22" height="22" />
                </span>
              </button>
            </div>
          </div>
          <button
            v-if="showThumbArrows"
            type="button"
            class="thumb-nav-btn thumb-nav-next"
            :disabled="!canNextThumb"
            aria-label="查看下一张缩略图"
            @click="nextThumb"
          >
            <el-icon aria-hidden="true"><ArrowRight /></el-icon>
          </button>
        </div>

        <div class="goodsConfig mt_10">
          <button
            type="button"
            class="collect-btn"
            :class="{ 'is-collected': isCollected }"
            :aria-pressed="isCollected"
            :disabled="collecting"
            @click="collect"
          >
            <el-icon class="collect-icon" aria-hidden="true"><StarFilled /></el-icon>
            <span class="collect-text">{{ isCollected ? '已收藏' : '收藏' }}</span>
          </button>
        </div>
      </div>
      <!-- 右侧商品信息、活动信息、操作展示 -->
      <div class="item-detail-right">
        <div class="item-detail-title">
          <div class="item-detail-title-row">
            <h1 class="item-detail-name">{{ skuDetail.goodsName }}</h1>
          </div>
        </div>
        <div class="sell-point">
          {{ skuDetail.sellingPoint }}
        </div>
        <!-- 限时秒杀 -->
        <Promotion
          v-if="promotionMap['SECKILL']"
          :time="promotionMap['SECKILL'].endTime"
        ></Promotion>
        <!-- 商品详细 价格 -->
        <div
          class="item-detail-price-row"
          :class="{ 'has-seckill-bar': !!promotionMap['SECKILL'] }"
        >
          <div class="item-price-left">
            <!-- 秒杀价格 -->
            <div
              class="item-price-row"
              v-if="skuDetail.promotionPrice && (promotionMap['SECKILL'] || promotionMap['SINGLE_REDUCTION'])"
            >
              <p>
                <span class="item-price-title" v-if="promotionMap['SECKILL']"
                  >秒杀价</span>
                <span class="item-price-title" v-else>立减价</span>
                <span class="item-price">{{ $filters.unitPrice(skuDetail.promotionPrice, "¥") }}</span>
                <span class="item-price-old">{{ $filters.unitPrice(skuDetail.price, "¥") }}</span>
              </p>
            </div>
            <!-- 商品原价 -->
            <div class="item-price-row" v-else>
              <span class="item-price">{{ $filters.unitPrice(skuDetail.price, "¥") }}</span>
            </div>
          </div>
          <div class="item-price-right">
            <div class="item-remarks-sum">
              <p>累计评价</p>
              <p>
                <span class="item-remarks-num"
                  >{{ skuDetail.commentNum || 0 }} 条</span>
              </p>
            </div>
          </div>
        </div>

        <!-- 独立促销与优惠模块 -->
        <div class="goods-promotions-box" v-if="hasPromotions">
          <!-- 优惠券展示 -->
          <div class="promo-item-row" v-if="promotionMap['COUPON'] && promotionMap['COUPON'].length">
            <span class="promo-title">优惠券</span>
            <div class="coupon-tags">
              <button
                type="button"
                class="item-coupon"
                v-for="(item, index) in promotionMap['COUPON'].slice(0, 6)"
                :key="index"
                @click="handleReceiveCoupon(item.id)"
              >
                <span v-if="item.couponType == 'PRICE'"
                  >{{ item.consumeThreshold > 0 ? '满' + item.consumeThreshold + '减' + item.price : '无门槛，立减' + item.price + '元' }}</span>
                <span v-if="item.couponType == 'DISCOUNT'"
                  >满{{ item.consumeThreshold }}打{{
                    item.couponDiscount
                  }}折</span>
              </button>

              <div class="dropdown" v-if="promotionMap['COUPON'].length > 6">
                <button type="button" class="dropdown-more" aria-haspopup="true">展开更多 ▾</button>
                <div class="dropdown-content">
                  <button
                    type="button"
                    class="item-coupon"
                    v-for="(item, index) in promotionMap['COUPON'].slice(6, promotionMap['COUPON'].length)"
                    :key="index"
                    @click="handleReceiveCoupon(item.id)"
                  >
                    <span v-if="item.couponType == 'PRICE'"
                      >{{ item.consumeThreshold > 0 ? '满' + item.consumeThreshold + '减' + item.price : '无门槛，立减' + item.price + '元' }}</span>
                    <span v-if="item.couponType == 'DISCOUNT'"
                      >满{{ item.consumeThreshold }}打{{
                        item.couponDiscount
                      }}折</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 促销活动行（满减/满折/满赠、单品立减） -->
          <div class="promo-item-row" v-if="promotionMap['FULL_DISCOUNT'] || promotionMap['SINGLE_REDUCTION']">
            <span class="promo-title">促&emsp;销</span>
            <div class="promo-content-column">
              <div class="promo-activity-entry" v-if="promotionMap['SINGLE_REDUCTION']">
                <span class="promo-badge">单品立减</span>
                <span class="promo-desc">每件立减{{ promotionMap['SINGLE_REDUCTION'].fullMinus }}元</span>
              </div>
              <!-- 满减/满折/满赠 -->
              <div class="promo-activity-entry" v-if="promotionMap['FULL_DISCOUNT']">
                <span class="promo-badge">{{ getFullDiscountTag(promotionMap['FULL_DISCOUNT']) }}</span>
                <span class="promo-desc">{{ formatFullDiscountDesc(promotionMap['FULL_DISCOUNT']) }}</span>
              </div>
            </div>
          </div>
        </div>
        <!-- 选择颜色 -->
        <div
          class="item-select item-spec"
          v-for="(sku, index) in formatList"
          :key="sku.name"
        >
          <div class="item-select-title">
            <p>{{ sku.name }}</p>
          </div>
          <div class="item-select-column">
            <div
              class="item-select-row"
              v-for="item in sku.values"
              :key="item.value"
            >
              <button
                type="button"
                class="item-select-box"
                :aria-pressed="item.value === currentSelceted[index]"
                @click="select(index, item.value)"
                :class="{
                  'item-select-box-active':
                    item.value === currentSelceted[index],
                }"
              >
                <span class="item-select-intro">
                  <span>{{ item.value }}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
        <div class="add-buy-car-box">
          <div class="item-select item-spec">
            <div class="item-select-title">
              <p>数量</p>
            </div>
            <div class="item-select-column">
              <div class="item-select-row">
                <el-input-number
                  :min="1"
                  :max="quantityMax"
                  :disabled="isOutOfStock"
                  v-model="count"
                  :precision="0"
                  aria-label="购买数量"
                  @blur="changeCount"
                ></el-input-number>
                <span class="inventory">（库存：{{ displayStock }}）</span>
              </div>
            </div>
          </div>
          <div
            class="item-select add-buy-car-row"
            v-if="$route.query.way === 'POINT' && skuDetail.authFlag === 'PASS'"
          >
            <div class="item-select-column">
              <div class="add-buy-car">
                <el-button
                  class="goods-action-btn is-solid"
                  :loading="loading"
                  :disabled="skuDetail.quantity === 0"
                  @click="pointPay"
                  >积分购买</el-button
                >
              </div>
            </div>
          </div>
          <div
            class="item-select add-buy-car-row"
            v-if="$route.query.way !== 'POINT' && skuDetail.authFlag === 'PASS'"
          >
            <div class="item-select-column">
              <div class="add-buy-car">
                <ArrivalNotice :sku="skuDetail" />
                <el-button
                  class="goods-action-btn"
                  v-if="!showArrivalNotice && !isECouponGoods && skuDetail.goodsType !== 'VIRTUAL_GOODS'"
                  :loading="loading"
                  :disabled="isOutOfStock"
                  @click="addShoppingCartBtn"
                  >加入购物车</el-button
                >
                <el-button
                  class="goods-action-btn is-solid"
                  v-if="!showArrivalNotice"
                  :loading="loading1"
                  :disabled="isOutOfStock"
                  @click="buyNow"
                  >立即购买</el-button
                >
                <el-alert
                  v-if="isECouponGoods"
                  class="e-coupon-after-sale-notice"
                  type="warning"
                  :closable="false"
                  show-icon
                  :title="eCouponAfterSaleHint()"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { ArrowLeft, ArrowRight, StarFilled } from '@element-plus/icons-vue';
import Promotion from "./Promotion.vue";
import ArrivalNotice from './ArrivalNotice.vue';
import DPlayer from "dplayer";
import storage from "@/plugins/storage.js";
import {
  collectGoods,
  isCollection,
  receiveCoupon,
  cancelCollect,
} from "@/api/member.js";
import { addCartGoods } from "@/api/cart.js";
import playIcon from "@/assets/iconfont/play.svg";
/** 卡密商品（E_COUPON）判定与库存工具，见 @/constants/goodsType */
import {
  canShowArrivalNotice,
  isECoupon,
  getECouponStock,
  getECouponMaxBuyNum,
  createEmptyPromotionMap,
  resolveECouponCartType,
  eCouponAfterSaleHint,
  E_COUPON_CART_BUY_NOW,
  E_COUPON_CART_POINTS,
} from "@/constants/goodsType";

defineOptions({ name: "ShowGoods" });

const props = defineProps({
  // 商品数据
  detail: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["handleClickSku"]);

const route = useRoute();
const router = useRouter();

const VISIBLE_THUMBS = 5; // 缩略图单行可见数量
const THUMB_SCROLL_STEP = 89; // 启用左右切换箭头时的单格滑动步长（80px 缩略图 + 9px 间距）

const count = ref(1); // 商品数量
const mediaIndex = ref(0); // 展示媒体下标（相册图片/视频）
const thumbOffset = ref(0); // 缩略图滑动起始下标
const currentSelceted = ref([]); // 当前商品sku
const mediaList = ref([]); // 媒体列表：视频项在前，其后为图片字符串
let dp = null; // DPlayer 实例，有视频时进页即创建（静音自动播放）
const skuDetail = ref({
  specList: [],
}); // sku详情
const goodsSpecList = ref(props.detail.specs); // 商品spec
const promotionMap = ref(createEmptyPromotionMap());
const formatList = ref([]); // 选择商品品类的数组
const loading = ref(false); // 加入购物车/积分购买 loading
const loading1 = ref(false); // 立即购买 loading
const isCollected = ref(false); // 是否收藏
const collecting = ref(false); // 收藏操作提交锁
const skuList = ref([]); // formatSku 中赋值（原 data 未声明）
let collectCheckSeq = 0;

// startCheckout 通过字符串 key 操作对应 loading
const loadings = { loading, loading1 };

const currentMedia = computed(() => mediaList.value[mediaIndex.value] || null);
const isCurrentVideo = computed(() => currentMedia.value?.type === "video");
const hasVideo = computed(() =>
  mediaList.value.some((item) => item.type === "video")
);
/** 仅包含图片地址的预览列表，供大图点击放大查看 */
const imageOnlyList = computed(() =>
  mediaList.value
    .filter((item) => item && item.type !== "video")
    .map((item) => (typeof item === "string" ? item : item.url))
    .filter(Boolean)
);
/** 当前大图在纯图片预览列表中的下标 */
const currentImagePreviewIndex = computed(() => {
  const idx = imageOnlyList.value.indexOf(currentImg.value);
  return idx >= 0 ? idx : 0;
});
// 视频两侧用封面的高斯模糊填充，避免竖视频出现黑边
const videoBgStyle = computed(() => {
  const video = mediaList.value.find((item) => item.type === "video");
  return video && video.poster
    ? { backgroundImage: `url("${video.poster}")` }
    : {};
});

const currentImg = computed(() => {
  const item = currentMedia.value;
  if (!item) return "";
  return item.type === "video" ? item.poster : item.url || item;
});

/** 缩略图数量超出单行容量时展示左右切换箭头 */
const showThumbArrows = computed(() => mediaList.value.length > VISIBLE_THUMBS);
/** 缩略图最大可向右滑动下标 */
const maxThumbOffset = computed(() =>
  Math.max(0, mediaList.value.length - VISIBLE_THUMBS)
);
const canPrevThumb = computed(() => thumbOffset.value > 0);
const canNextThumb = computed(() => thumbOffset.value < maxThumbOffset.value);
const thumbTrackStyle = computed(() => {
  if (!showThumbArrows.value || thumbOffset.value === 0) return {};
  return {
    transform: `translateX(-${thumbOffset.value * THUMB_SCROLL_STEP}px)`,
  };
});

/** 是否包含 PC 支持的促销/优惠（优惠券、满减/满折/满赠、单品立减） */
const hasPromotions = computed(() => {
  const hasCoupon = Array.isArray(promotionMap.value?.COUPON) && promotionMap.value.COUPON.length > 0;
  const hasFullDiscount = !!promotionMap.value?.FULL_DISCOUNT || !!promotionMap.value?.SINGLE_REDUCTION;
  return hasCoupon || hasFullDiscount;
});


/** 卡密商品：禁加购，仅立即购买；库存读 quantity（M-02 起支持促销） */
const isECouponGoods = computed(() => {
  return isECoupon(skuDetail.value.goodsType);
});

const displayStock = computed(() => {
  if (isECouponGoods.value) {
    return getECouponStock(skuDetail.value);
  }
  return Number(skuDetail.value.quantity) || 0;
});

const quantityMax = computed(() => {
  if (isECouponGoods.value) {
    return getECouponMaxBuyNum(skuDetail.value);
  }
  const qty = Number(skuDetail.value.quantity) || 0;
  return qty > 0 ? qty : 1;
});

const isOutOfStock = computed(() => {
  if (isECouponGoods.value) {
    return getECouponStock(skuDetail.value) <= 0;
  }
  return (Number(skuDetail.value.quantity) || 0) <= 0;
});

/** 与到货提醒共用资格规则，缺货登记及购买入口互斥，随当前SKU响应式更新。 */
const showArrivalNotice = computed(() => canShowArrivalNotice(skuDetail.value, route.query.way));

watch(
  () => props.detail,
  (val) => {
    if (!val || !val.data) return;
    skuDetail.value = val.data;
    goodsSpecList.value = Array.isArray(val.specs) ? val.specs : [];
    formatSku(goodsSpecList.value);
    if (val.data.goodsName) {
      document.title = val.data.goodsName;
    }
    syncCountWithQuantity();
    promotion();
    swiperGoodsImg();
    checkCollectStatus(val.data.id);
  },
  { deep: true, immediate: true }
);

// 天猫/淘宝风格：进页即在相册首位静音循环播放，用户可通过控制条开声音
function initVideoPlayer() {
  const video = mediaList.value[0];
  if (!video || video.type !== "video") return;
  nextTick(() => {
    if (dp) return;
    dp = new DPlayer({
      container: document.getElementById("goodsVideoPlayer"),
      autoplay: true,
      loop: true,
      muted: true,
      video: {
        url: video.url,
        pic: video.poster,
      },
    });
  });
}

/** 向左滑动缩略图列表一格 */
function prevThumb() {
  if (thumbOffset.value > 0) {
    thumbOffset.value -= 1;
  }
}

/** 向右滑动缩略图列表一格 */
function nextThumb() {
  if (thumbOffset.value < maxThumbOffset.value) {
    thumbOffset.value += 1;
  }
}

/** 确保指定下标的缩略图位于当前可见滑动窗口内 */
function ensureThumbVisible(index) {
  if (!showThumbArrows.value) {
    thumbOffset.value = 0;
    return;
  }
  if (index < thumbOffset.value) {
    thumbOffset.value = index;
  } else if (index >= thumbOffset.value + VISIBLE_THUMBS) {
    thumbOffset.value = Math.min(
      maxThumbOffset.value,
      index - VISIBLE_THUMBS + 1
    );
  }
}

// 悬停切换相册项：离开视频时暂停，回到视频时续播
function switchMedia(index) {
  ensureThumbVisible(index);
  if (index === mediaIndex.value) return;
  const leavingVideo = isCurrentVideo.value;
  mediaIndex.value = index;
  if (leavingVideo && dp) {
    dp.pause();
  } else if (isCurrentVideo.value && dp) {
    dp.play();
  }
}

// 缩略图：视频用封面，图片兼容字符串与 { url } 两种形态
function mediaThumb(item) {
  return item.type === "video" ? item.poster : item.url || item;
}

function destroyVideo() {
  if (dp) {
    dp.destroy();
    dp = null;
  }
}

function syncCountWithQuantity() {
  const qty = isECouponGoods.value
    ? getECouponStock(skuDetail.value)
    : Number(skuDetail.value.quantity) || 0;
  if (qty <= 0) {
    count.value = 1;
    return;
  }
  const max = isECouponGoods.value ? getECouponMaxBuyNum(skuDetail.value) : qty;
  if (count.value > max) {
    count.value = max;
  } else if (count.value < 1) {
    count.value = 1;
  }
}

function changeCount(val) {}

/** 提取单个 SKU 中除图片外的有效规格值列表 */
function getEffectiveSpecValues(specItem) {
  return Array.isArray(specItem?.specValues)
    ? specItem.specValues.filter((j) => j && j.specName !== "images")
    : [];
}

/** 切换规格时优先精确匹配，稀疏 SKU 组合不存在时平滑回退到包含当前点击规格的首个有效 SKU */
function select(index, value) {
  const prevSelected = [...currentSelceted.value];
  const nextSelected = [...currentSelceted.value];
  nextSelected[index] = value;

  const list = Array.isArray(goodsSpecList.value) ? goodsSpecList.value : [];
  let matchedSku = list.find((item) => {
    const specValues = getEffectiveSpecValues(item);
    return (
      specValues.length > 0 &&
      specValues.every((spec, n) => spec.specValue === nextSelected[n])
    );
  });

  if (!matchedSku) {
    // 稀疏 SKU 场景（如新颜色仅对应部分容量）自动切到该规格下首个有效组合，避免空指针报错
    matchedSku = list.find((item) => {
      const specValues = getEffectiveSpecValues(item);
      return specValues[index]?.specValue === value;
    });
  }

  if (!matchedSku || !matchedSku.skuId) {
    currentSelceted.value = prevSelected;
    Message.warning("该规格组合暂不可售");
    return;
  }

  currentSelceted.value = getEffectiveSpecValues(matchedSku).map(
    (spec) => spec.specValue
  );

  if (String(matchedSku.skuId) === String(skuDetail.value.id || "")) {
    return;
  }

  emit("handleClickSku", {
    skuId: matchedSku.skuId,
    goodsId: skuDetail.value.goodsId,
  });
}

function addShoppingCartBtn() {
  // FR-B-01：E_COUPON 禁止加购物车（后端亦返回 CARD_KEY_E_COUPON_CART_FORBIDDEN）
  if (isECouponGoods.value) {
    Message.warning("电子卡券请使用立即购买");
    return;
  }
  // 添加购物车
  const params = {
    num: count.value,
    skuId: skuDetail.value.id,
  };
  loading.value = true;
  addCartGoods(params)
    .then((res) => {
      loading.value = false;
      if (res.success) {
        router.push({
          path: "/shoppingCart",
          query: {
            skuId: skuDetail.value.id,
            goodsId: skuDetail.value.goodsId,
            thumbnail: skuDetail.value.thumbnail,
            goodsName: skuDetail.value.goodsName,
            count: count.value,
          },
        });
      } else {
        Message.warning(res.message);
      }
    })
    .catch(() => {
      loading.value = false;
    });
}

function buyNow() {
  startCheckout(E_COUPON_CART_BUY_NOW, "loading1");
}

function pointPay() {
  startCheckout(E_COUPON_CART_POINTS, "loading");
}

function getFullDiscountTag(fd) {
  if (!fd) return "满优惠";
  if (fd.activityType === "FULL_COUNT_MINUS") return "多件优惠";
  if (fd.activityType === "FULL_RATE") return "满折";
  if (fd.activityType === "FULL_GIFT") return "满赠";
  if (fd.activityType === "FULL_MINUS") return "满减";
  if (fd.fullRateFlag) return "满折";
  if (fd.giftFlag) return "满赠";
  return "满减";
}

function formatFullDiscountDesc(fd) {
  if (!fd) return "";
  let rules = fd.ruleList;
  if (!rules && fd.rulesJson) {
    try {
      rules = JSON.parse(fd.rulesJson);
    } catch (e) {
      rules = null;
    }
  }
  if (Array.isArray(rules) && rules.length > 0) {
    return rules
      .map((rule) => {
        if (fd.activityType === "FULL_COUNT_MINUS") return `满${rule.fullNum}件减${rule.fullMinus}元`;
        if (fd.activityType === "FULL_RATE") {
          return `满${rule.fullMoney}元打${rule.fullRate}折`;
        }
        if (fd.activityType === "FULL_GIFT") {
          const gifts = Array.isArray(rule.giftItems)
            ? rule.giftItems
                .map((g) => `${g.goodsName || "赠品"}x${g.num || 1}`)
                .join("、")
            : "赠品";
          return `满${rule.fullMoney}元送${gifts}`;
        }
        return `满${rule.fullMoney}元减${rule.fullMinus}元`;
      })
      .join("；");
  }
  if (fd.fullMinusFlag && fd.fullMinus) {
    return `满${fd.fullMoney}元，立减现金${fd.fullMinus}元`;
  }
  if (fd.fullRateFlag && fd.fullRate) {
    return `满${fd.fullMoney}元，立享${fd.fullRate}折`;
  }
  return fd.title || "";
}

function startCheckout(action, loadingKey) {
  const params = {
    num: count.value,
    skuId: skuDetail.value.id,
    cartType: "BUY_NOW",
  };
  if (skuDetail.value.goodsType === "VIRTUAL_GOODS") {
    params.cartType = "VIRTUAL";
  } else if (isECouponGoods.value) {
    params.cartType = resolveECouponCartType({
      routeWay: route.query.way,
      action,
    });
  }
  loadings[loadingKey].value = true;
  addCartGoods(params)
    .then((res) => {
      loadings[loadingKey].value = false;
      if (res.success) {
        router.push({
          path: "/pay",
          query: { way: params.cartType },
        });
      } else {
        Message.warning(res.message);
      }
    })
    .catch(() => {
      loadings[loadingKey].value = false;
    });
}

/**
 * 查询当前 SKU 的收藏状态（切换 SKU 时同步刷新）
 * @param {string|number} skuId 当前 SKU 编号
 */
function checkCollectStatus(skuId) {
  isCollected.value = false;
  if (!skuId || !storage.getItem("accessToken") || !storage.getItem("userInfo")) {
    return;
  }
  const seq = ++collectCheckSeq;
  isCollection("GOODS", skuId)
    .then((res) => {
      if (seq !== collectCheckSeq) return;
      isCollected.value = !!(res && res.success && res.result);
    })
    .catch(() => {
      // 收藏状态为可选数据，失败时静默
    });
}

/**
 * 切换商品收藏状态（带防连点锁与重复收藏兜底）
 */
async function collect() {
  if (collecting.value || !skuDetail.value?.id) return;
  if (!storage.getItem("accessToken") || !storage.getItem("userInfo")) {
    router.push({
      path: "/login",
      query: {
        rePath: route.path,
        query: JSON.stringify(route.query || {}),
      },
    });
    return;
  }
  collecting.value = true;
  try {
    if (isCollected.value) {
      const cancel = await cancelCollect("GOODS", skuDetail.value.id);
      if (cancel && cancel.success) {
        Message.success("取消收藏成功");
        isCollected.value = false;
      }
    } else {
      const res = await collectGoods("GOODS", skuDetail.value.id);
      if (res && (res.success || res.code === 200)) {
        isCollected.value = true;
        Message.success("收藏商品成功，可前往个人中心我的收藏查看");
      }
    }
  } catch (err) {
    const msg = err?.message || err?.data?.message || "";
    if (msg.includes("重复收藏")) {
      isCollected.value = true;
    }
  } finally {
    collecting.value = false;
  }
}

// 格式化数据
function formatSku(list) {
  let arr = [{}];
  list.forEach((item, index) => {
    item.specValues.forEach((spec, specIndex) => {
      let name = spec.specName;
      let values = {
        value: spec.specValue,
        quantity: item.quantity,
      };
      if (name === "images") {
        return;
      }

      arr.forEach((arrItem, arrIndex) => {
        if (
          arrItem.name === name &&
          arrItem.values &&
          !arrItem.values.find((i) => i.value === values.value)
        ) {
          arrItem.values.push(values);
        }

        let keys = arr.map((key) => {
          return key.name;
        });
        if (!keys.includes(name)) {
          arr.push({
            name: name,
            values: [values],
          });
        }
      });
    });
  });
  arr.shift();
  formatList.value = arr;

  const activeSkuId = String(skuDetail.value.id || route.query.skuId || "");
  let cur =
    list.find((i) => String(i.skuId) === activeSkuId) || list[0];
  if (cur) {
    currentSelceted.value = getEffectiveSpecValues(cur).map(
      (item) => item.specValue
    );
  }
  skuList.value = list;
}

/**
 * 领取商品优惠券（未登录时引导登录，捕获异常避免未处理 Promise 拒绝）
 * @param {string} id 优惠券 ID
 */
function handleReceiveCoupon(id) {
  if (!storage.getItem("accessToken") || !storage.getItem("userInfo")) {
    Message.warning("请先登录后领取优惠券");
    router.push({
      path: "/login",
      query: {
        rePath: route.path,
        query: JSON.stringify(route.query || {}),
      },
    });
    return;
  }
  receiveCoupon(id)
    .then((res) => {
      if (res && res.success) {
        Message.success("优惠券领取成功");
      } else if (res?.message) {
        Message.warning(res.message);
      }
    })
    .catch(() => {
      // 业务提示由全局请求拦截器处理
    });
}

/** 仅接收 PC 支持的促销类型，切换 SKU 时清理旧活动。 */
function promotion() {
  promotionMap.value = createEmptyPromotionMap();
  if (!props.detail || !props.detail.promotionMap) return false;
  const keysArr = Object.keys(props.detail.promotionMap);
  if (keysArr.length === 0) return false;

  for (let i = 0; i < keysArr.length; i++) {
    const key = keysArr[i].split("-")[0];
    if (key === "COUPON") {
      if (!Array.isArray(promotionMap.value.COUPON)) {
        promotionMap.value.COUPON = [];
      }
      promotionMap.value.COUPON.push(props.detail.promotionMap[keysArr[i]]);
    } else if (Object.prototype.hasOwnProperty.call(promotionMap.value, key)) {
      promotionMap.value[key] = props.detail.promotionMap[keysArr[i]];
    }
  }
}

// 相册里会混进规格 JSON，只留图片地址并去重；没有相册时用主图。有视频时视频排在相册第一项
function swiperGoodsImg() {
  destroyVideo();
  mediaIndex.value = 0;
  thumbOffset.value = 0;
  const source = skuDetail.value.goodsGalleryList || [];
  const gallery = Array.from(
    new Set(
      Array.from(source).filter((item) => {
        if (typeof item !== "string") return false;
        return item.indexOf('"url":') === -1 && item.indexOf('"status":') === -1;
      })
    )
  );
  const images = gallery.length
    ? gallery
    : skuDetail.value.original
      ? [skuDetail.value.original]
      : [];
  mediaList.value = [...images];
  if (skuDetail.value.goodsVideo) {
    mediaList.value.unshift({
      type: "video",
      url: skuDetail.value.goodsVideo,
      poster: images[0] || "",
    });
    initVideoPlayer();
  }
}

onMounted(() => {
  // 规格、标题与收藏状态已在 immediate watch(props.detail) 中初始化并随 SKU 切换保持同步
});

onBeforeUnmount(() => {
  destroyVideo();
});
</script>

<style scoped lang="scss">
/******************商品图片及购买详情开始******************/
.item-detail-see {
  width: 175px;
  margin-left: 30px;
}
.flex {
  display: flex;
}
.inventory {
  padding-left: 4px;
}

.wrapper {
  @include white_background_color();
}

.item-num {
  text-align: center;
  width: 100px;
}
.item-price-num {
  font-size: 16px;
  color: #666;
}

.item-detail-show {
  width: 1200px;
  margin: 0 auto;
  padding: 24px;
  display: flex;
  flex-direction: row;
  background: #fff;
  border-radius: 4px;
  box-sizing: border-box;
}

.item-detail-left {
  width: 500px;
  margin-right: 32px;
  flex-shrink: 0;
}

.item-detail-big-img {
  width: 500px;
  height: 500px;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 16px;
  background: #f5f5f5;

  :deep(.el-image),
  :deep(.el-image__inner) {
    width: 100%;
    height: 100%;
  }

  :deep(.el-image__inner) {
    object-fit: cover;
  }
}
.goods-video-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.goods-video-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: blur(28px) brightness(0.85);
  transform: scale(1.4);
}

.goods-video-player {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;

  /* 播放器默认黑底改为透明，露出毛玻璃背景 */
  :deep(.dplayer),
  :deep(.dplayer-video-wrap) {
    background: transparent;
  }
}

.video-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;

  img {
    width: 22px;
    height: 22px;
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.6));
  }
}

.video-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.item-detail-img-row {
  margin-top: 0;
  width: 500px;
  display: flex;
  align-items: center;

  &.has-arrows {
    gap: 8px;

    .item-detail-thumb-track {
      gap: 9px;
    }

    .item-detail-img-small {
      flex: 0 0 80px;
      width: 80px;
      height: 80px;
    }
  }
}

.item-detail-thumb-viewport {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.item-detail-thumb-track {
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  transition: transform 0.25s ease;
}

.thumb-nav-btn {
  flex: 0 0 24px;
  width: 24px;
  height: 80px;
  padding: 0;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  background: #fff;
  color: #606266;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;

  &:hover:not(:disabled) {
    border-color: $theme_color;
    color: $theme_color;
    background: #fff5f4;
  }

  &:disabled {
    color: #c0c4cc;
    border-color: #f0f0f0;
    background: #fafafa;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
}

.item-detail-img-small {
  position: relative;
  flex: 0 0 92px;
  width: 92px;
  height: 92px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  box-sizing: border-box;
  background: #f5f5f5;

  &.is-active {
    border-color: $theme_color;
  }

  &:focus-visible {
    border-color: $theme_color;
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
}

.item-detail-img-small img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}

/*商品选购详情*/
.item-detail-right {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.item-detail-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 0;
}

.item-detail-name {
  margin: 0;
  color: #171A26;
  font-weight: 400;
  font-size: 20px;
  line-height: 28px;
}

.item-detail-express {
  font-size: 14px;
  padding: 2px 3px;
  border-radius: 3px;
  background-color: $theme_color;
  color: #fff;
}

/*商品标签*/
.item-detail-tag {
  padding: 8px 0;
  font-size: 14px;
  color: $theme_color;
}

/*价格详情等*/
.item-detail-price-row {
  padding: 16px 20px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background: #f7f8fa;
  border-radius: 6px;

  &.has-seckill-bar {
    border-radius: 0 0 6px 6px;
  }
}

.item-price-left {
  display: flex;
  flex-direction: column;
}

.item-price-title {
  display: inline-block;
  width: 56px;
  margin-right: 12px;
  color: #6b7280;
  font-size: 14px;
  text-align: left;
}

.item-price-row {
  margin: 4px 0;

  > div,
  > p {
    display: flex;
    align-items: baseline;
    margin: 0;
  }
}

.item-price {
  color: $theme_color;
  font-size: 28px;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.item-price-old {
  color: #8c929f;
  text-decoration: line-through;
  font-size: 14px;
  margin-left: 10px;
  font-variant-numeric: tabular-nums;
}

/* 促销与优惠独立展示模块 */
.goods-promotions-box {
  margin-top: 12px;
  padding: 12px 20px;
  background: #fafafa;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.promo-item-row {
  display: flex;
  align-items: flex-start;
  line-height: 24px;
}

.promo-title {
  flex-shrink: 0;
  width: 56px;
  margin-right: 12px;
  color: #666;
  font-size: 14px;
  line-height: 24px;
  text-align: left;
}

.promo-content-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.promo-activity-entry {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  line-height: 22px;
}

.promo-badge {
  display: inline-block;
  padding: 1px 6px;
  font-size: 12px;
  line-height: 18px;
  color: $theme_color;
  background: rgba(235, 69, 73, 0.08);
  border: 1px solid $theme_color;
  border-radius: 2px;
  white-space: nowrap;
}

.promo-desc {
  font-size: 13px;
  color: #333;
  line-height: 22px;
  word-break: break-word;
}

.coupon-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dropdown {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  z-index: 999;
}

.dropdown-more {
  border: none;
  background: transparent;
  padding: 0 2px;
  font-family: inherit;
  font-size: 12px;
  color: #606266;
  line-height: 22px;
  white-space: nowrap;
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

.dropdown-content {
  display: none;
  position: absolute;
  top: 24px;
  left: 0;
  background-color: #fff;
  min-width: 220px;
  max-width: 320px;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  padding: 12px;
  flex-wrap: wrap;
  gap: 6px;
}
.dropdown:hover .dropdown-content,
.dropdown:focus-within .dropdown-content {
  display: flex;
}

.item-coupon {
  position: relative;
  padding: 2px 10px;
  font-family: inherit;
  color: $theme_color;
  font-size: 12px;
  line-height: 18px;
  background-color: #fff;
  border: 1px solid $theme_color;
  border-radius: 3px;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
  white-space: nowrap;

  &:hover {
    background-color: $theme_color;
    color: #fff;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}
.item-promotion {
  margin-right: 5px;
  padding: 3px;
  color: $theme_color;
  font-size: 14px;
  border: 1px solid $theme_color;
}

.item-price-right {
  display: flex;
  align-content: center;
  align-items: center;
}

.item-remarks-sum {
  min-width: 72px;
  text-align: center;
  padding: 0 4px 0 16px;
  border-left: 1px solid #eee;
}

.item-remarks-sum p {
  color: #606266;
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  margin: 0;
}

.item-remarks-num {
  line-height: 24px;
  color: #171A26;
  font-size: 16px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.item-select {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 15px;
}

.item-spec {
  flex-direction: column;
  align-items: flex-start;
  width: 100%;

  .item-select-title {
    width: auto;
    margin-right: 0;
    margin-bottom: 16px;
  }

  .item-select-column {
    width: 100%;
  }
}

.item-select-title {
  color: #666;
  font-size: 14px;
  margin-right: 16px;
  width: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;

  p {
    margin: 0;
  }
}

.item-select-column {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  flex: 1;
}

.item-select-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.item-select-box {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.item-select-box {
  min-height: 36px;
  padding: 0 16px;
  margin-right: 8px;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  font-family: inherit;
  cursor: pointer;
  color: #171A26;
  box-sizing: border-box;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.item-select-box:hover {
  border-color: $theme_color;
  color: $theme_color;
}

.item-select-box-active {
  border-color: $theme_color;
  background: #fff5f4;
  color: $theme_color;
}

.item-select-intro span {
  display: inline-block;
  margin: 0;
  padding: 8px 0;
  font-size: 14px;
  line-height: 20px;
}

.add-buy-car-box {
  width: 100%;
  margin-top: 8px;
  border-top: 1px solid #f0f0f0;
}

.e-coupon-after-sale-notice {
  width: fit-content;
  max-width: 420px;
  flex: 0 0 auto;
  padding: 4px 10px;

  :deep(.el-alert__content) {
    padding: 0;
  }

  :deep(.el-alert__title) {
    font-size: 14px;
    line-height: 1.5;
  }
}

.add-buy-car-row {
  margin-top: 25px;

  &.item-select {
    margin-top: 25px;
  }

  .item-select-column {
    flex: none;
    width: 100%;
  }
}

.add-buy-car {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 0;
  padding-left: 0;
  margin-left: 0;

  > * {
    margin: 0 8px 0 0;
  }

  > *:last-child {
    margin-right: 0;
  }

  .goods-action-btn {
    height: 40px;
    min-width: 140px;
    padding: 0 24px;
    border-radius: 4px;
    font-size: 16px;
    background: #fff !important;
    border: 1px solid $theme_color !important;
    color: $theme_color !important;

    &:hover,
    &:focus {
      background: #fff5f4 !important;
      border-color: $theme_color !important;
      color: $theme_color !important;
    }

    &.is-solid {
      background: $theme_color !important;
      color: #fff !important;

      &:hover,
      &:focus {
        background: $theme_color !important;
        color: #fff !important;
      }
    }

    &.is-disabled,
    &.is-disabled:hover,
    &.is-disabled:focus {
      opacity: 0.5;
    }
  }
}

.goodsConfig {
  display: flex;
  justify-content: space-between;

  .collect-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border: none;
    background: transparent;
    padding: 2px 10px 2px 2px;
    font: inherit;
    color: #606266;
    cursor: pointer;
    line-height: 1;
    border-radius: 3px;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }

    &.is-collected {
      .collect-icon {
        color: $theme_color;
      }
    }
  }

  .collect-icon {
    display: inline-flex;
    align-items: center;
    font-size: 16px;
  }

  .collect-text {
    line-height: 1;
  }
}
.sell-point {
  font-size: 14px;
  line-height: 22px;
  color: #606266;
  margin-bottom: 12px;
}

.inventory {
  padding-left: 8px;
  color: #606266;
  font-size: 15px;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}
/******************商品图片及购买详情结束******************/
</style>
