<template>
  <div class="container">
    <el-dialog v-model="showCpmodel" title="活动优惠券" width="400px" align-center>
      <div class="auto-coupon-list">
        <div
          v-for="(item, index) in autoCoupList"
          :key="item.id || index"
          class="auto-coupon-item"
        >
          <div class="coupon-value-row">
            <span v-if="item.couponType === 'PRICE'" class="coupon-amount">
              ¥<span class="amount-num">{{ $filters.unitPrice(item.price) }}</span>
            </span>
            <span v-else-if="item.couponType === 'DISCOUNT'" class="coupon-amount">
              <span class="amount-num">{{ item.discount }}</span>折
            </span>
            <span class="coupon-threshold">
              {{ item.consumeThreshold > 0 ? `满 ${item.consumeThreshold} 元可用` : "无门槛使用" }}
            </span>
          </div>
          <p class="coupon-meta">使用范围：{{ useScope(item.scopeType, item.storeName) }}</p>
          <p class="coupon-meta">有效期至：{{ item.endTime }}</p>
        </div>
      </div>
      <template #footer>
        <el-button type="danger" @click="showCpmodel = false">知道了</el-button>
      </template>
    </el-dialog>

    <!-- 固定头部 -->
    <hover-search class="index-hover-search" :class="{ 'is-show': topSearchShow }" :options="searchHeaderOptions"></hover-search>
    <!-- 顶部广告 -->
    <FixedTopPage :data="topAdvert" v-if="!isVersion2"></FixedTopPage>
    <!-- 头部 包括登录，我的订单等 -->
    <BaseHeader v-if="!hasComponentInV2('topBar')"></BaseHeader>
    <!-- 搜索框、logo -->
    <Search v-if="!hasComponentInV2('searchHeader')"></Search>
    <!-- Version 2 页面装修：全宽自由响应容器，由各行独立配置 rowStyle.width（如 100%、1920、1400、1200）实现全宽或精准居中 -->
    <div v-if="isVersion2" class="v2-index-main">
      <model-form :data="modelFormData"></model-form>
    </div>

    <!-- Version 1 历史旧版：保持 1200px 传统固定容器与分类栏 -->
    <div v-else class="index-main">
      <cateNav :showAlways="true" v-if="showNav" :large="carouselLarge" :opacity="carouselOpacity"></cateNav>
      <model-form :data="modelFormData"></model-form>
    </div>
    <!-- 底部栏 -->
    <BaseFooter v-if="!hasComponentInV2('footerNav')"></BaseFooter>
    <!-- 侧边栏 -->
    <fixedBar class="index-fixed-bar" :class="{ 'is-show': topSearchShow }"></fixedBar>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed } from "vue";
import Search from '@/components/Search';
import ModelForm from '@/components/indexDecorate/ModelForm';
import HoverSearch from '@/components/header/hoverSearch';
import fixedBar from '@/components/fixed/index';
import storage from "@/plugins/storage";
import { indexData, getAutoCoup } from '@/api/index.js';
import { DOUBLE11_PAGE_DOCUMENT } from '@/components/indexDecorate/presets/double11Preset.js';
import { seckillByDay } from '@/api/promotion';

defineOptions({ name: "Index" });

const props = defineProps({
  pageData: {
    type: null,
    default: "",
  },
});

const autoCoupList = ref([]);
const showCpmodel = ref(false);
const modelFormData = ref({ list: [] }); // 楼层装修数据
const topAdvert = ref({}); // 顶部广告
const showNav = ref(false); // 是否展示分类栏
const topSearchShow = ref(false); // 滚动后顶部搜索栏展示
const carouselLarge = ref(false); // 不同轮播分类尺寸
const carouselOpacity = ref(false); // 不同轮播分类样式

const isVersion2 = computed(() => {
  return modelFormData.value?.version === 2 || modelFormData.value?.version === '2.0';
});

const searchHeaderOptions = computed(() => {
  if (!Array.isArray(modelFormData.value?.list)) return {};
  for (const row of modelFormData.value.list) {
    if (Array.isArray(row.components)) {
      const target = row.components.find(c => c && c.type === 'searchHeader');
      if (target?.options) {
        return target.options;
      }
    }
  }
  return {};
});

const hasComponentInV2 = (type) => {
  if (!isVersion2.value || !Array.isArray(modelFormData.value?.list)) return false;
  return modelFormData.value.list.some(r => r.components && r.components.some(c => c.type === type));
};


// 优惠券可用范围
function useScope(type, storeName) {
  let shop = '平台';
  let goods = '全部商品';
  if (storeName !== 'platform') shop = storeName;
  switch (type) {
    case 'ALL':
      goods = '全部商品';
      break;
    case 'PORTION_GOODS':
      goods = '部分商品';
      break;
    case 'PORTION_GOODS_CATEGORY':
      goods = '部分分类商品';
      break;
  }
  return `${shop}${goods}可用`;
}

/**
 * 获取当日日期键（YYYY-MM-DD），避免跨月时按日号比较失效
 * @param {Date} date 日期对象
 * @returns {string} 日期键
 */
function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * 每日首次（或次日 6 点后）检查平台自动发放的活动优惠券
 */
function fetchAutoCoup() {
  const now = new Date();
  const todayKey = getTodayKey(now);
  const hours = now.getHours();
  const lastFetchedKey = storage.getItem("getTimes");
  if (lastFetchedKey && lastFetchedKey !== "undefined" && lastFetchedKey !== "null") {
    if (String(lastFetchedKey) !== todayKey && hours >= 6) {
      storage.setItem("getTimes", todayKey);
      getcps();
    }
  } else {
    getcps();
  }
}

/**
 * 调用自动发券接口并去重展示弹窗
 */
function getcps() {
  const todayKey = getTodayKey();
  getAutoCoup().then(res => {
    if (res && res.success) {
      const incoming = Array.isArray(res.result) ? res.result : [];
      autoCoupList.value.push(...incoming);
      const seen = {};
      autoCoupList.value = autoCoupList.value.reduce((cur, next) => {
        if (next && next.id !== undefined && !seen[next.id]) {
          seen[next.id] = true;
          cur.push(next);
        }
        return cur;
      }, []);
      if (autoCoupList.value.length > 0) {
        showCpmodel.value = true;
      }
      storage.setItem("getTimes", todayKey);
    }
  }).catch((err) => {
    console.warn("获取自动发券信息失败", err);
  });
}

function getIndexData() {
  if (props.pageData) {
    parsePageData(JSON.stringify(props.pageData)).catch(() => {
      modelFormData.value = DOUBLE11_PAGE_DOCUMENT;
    });
  } else {
    // 获取首页装修数据
    indexData({ clientType: 'PC' }).then(async (res) => {
      if (res.success && res.result?.pageData) {
        try {
          await parsePageData(res.result.pageData);
        } catch {
          modelFormData.value = DOUBLE11_PAGE_DOCUMENT;
        }
      } else {
        // 无服务端数据时默认展示双11平台首页
        modelFormData.value = DOUBLE11_PAGE_DOCUMENT;
      }
    }).catch((err) => {
      console.warn('获取首页装修数据失败，启用双11平台首页预设', err);
      modelFormData.value = DOUBLE11_PAGE_DOCUMENT;
    });
  }
}

async function parsePageData(pageData) {
  const dataJson = typeof pageData === "string" ? JSON.parse(pageData) : pageData;
  if (!dataJson?.list?.length) {
    return;
  }
  if (dataJson.version === 2 || dataJson.version === '2.0') {
    modelFormData.value = dataJson;
    return;
  }
  // 秒杀活动不是装修的数据，需要调用接口判断是否有秒杀商品
  // 轮播图根据不同轮播，样式不同
  for (let i = 0; i < dataJson.list.length; i++) {
    let type = dataJson.list[i].type;
    if (type === 'carousel2') {
      carouselLarge.value = true;
    } else if (type === 'carousel1') {
      carouselLarge.value = true;
      carouselOpacity.value = true;
    } else if (type === 'seckill') {
      let seckill = await getListByDay();
      dataJson.list[i].options.list = seckill;
    }
  }
  modelFormData.value = dataJson;
  if (dataJson.list[1]) {
    storage.setItem('navList', dataJson.list[1]);
  }
  showNav.value = true;
  if (dataJson.list[0]) {
    topAdvert.value = dataJson.list[0];
  }
}

async function getListByDay() { // 当天秒杀活动
  try {
    const res = await seckillByDay();
    if (res.success && res.result?.length) {
      return res.result;
    }
  } catch {
    // 秒杀接口失败时不影响首页其他模块
  }
  return [];
}

function handleScroll() {
  const top = document.documentElement.scrollTop || document.body.scrollTop;
  topSearchShow.value = top > 300;
}

onMounted(() => {
  getIndexData();
  window.addEventListener("scroll", handleScroll, { passive: true });
  if (storage.getItem("userInfo")) {
    fetchAutoCoup();
  }
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped lang="scss">
@import "../assets/styles/coupon.scss";

.container {
  @include sub_background_color($light_background_color);
}

.v2-index-main {
  width: 100%;
  position: relative;
  box-sizing: border-box;
}

.auto-coupon-list {
  max-height: 360px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.auto-coupon-item {
  padding: 12px 14px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #f7f8fa;
}

.coupon-value-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 6px;
}

.coupon-amount {
  color: $theme_color;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  .amount-num {
    font-size: 22px;
    font-weight: 700;
  }
}

.coupon-threshold {
  color: #171a26;
  font-size: 13px;
  font-weight: 500;
}

.coupon-meta {
  margin: 2px 0 0;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
}

.index-hover-search {
  width: 100%;
  height: 60px;
  transform: translateY(-200px);
  background-color: #fff;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);
  transition: transform 0.25s ease;

  &.is-show {
    transform: translateY(0) translateZ(0);
  }
}

.index-fixed-bar {
  position: fixed;
  left: calc(50% + 716px);
  right: auto;
  top: 50%;
  opacity: 0;
  pointer-events: none;
  transform: translateY(calc(-50% - 10px));
  transition: opacity 0.25s ease, transform 0.25s ease;
  z-index: 9999;
  height: 0;
  overflow: hidden;

  &.is-show {
    height: 354px;
    opacity: 1;
    pointer-events: auto;
    transform: translateY(-50%) translateZ(0);
  }
}

/* 视口宽度不足以在 1400px 装修主容器外留出完整悬浮条空间时紧贴右边沿显示 */
@media screen and (max-width: 1560px) {
  .index-fixed-bar {
    left: auto;
    right: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .index-hover-search,
  .index-fixed-bar {
    transition: none;
  }
}
</style>
