<template>
  <div class="seckill-page">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>

    <main class="seckill-main">
      <!-- 顶部标题、倒计时与场次切换 -->
      <section class="seckill-header-band">
        <div class="base-width">
          <div class="header-top">
            <div class="header-copy">
              <h1 class="page-title">限时秒杀</h1>
              <p class="page-subtitle">平台严选爆款，整点限量开抢，先到先得</p>
            </div>

            <div class="header-countdown" v-if="list.length && currentSession">
              <span class="countdown-label" :class="{ 'is-live': isCurrentSessionActive }">
                {{ isCurrentSessionActive ? "本场抢购中 · 距结束" : "本场即将开抢 · 距开始" }}
              </span>
              <div class="countdown-boxes" aria-live="polite">
                <span class="time-block">{{ countdownHours }}</span>
                <span class="time-sep" aria-hidden="true">:</span>
                <span class="time-block">{{ countdownMinutes }}</span>
                <span class="time-sep" aria-hidden="true">:</span>
                <span class="time-block">{{ countdownSeconds }}</span>
              </div>
            </div>
          </div>

          <!-- 秒杀场次切换条 -->
          <div class="session-bar" v-if="visibleSessions.length">
            <nav aria-label="秒杀场次">
              <ul class="time-line" role="tablist">
                <li
                  v-for="(time, index) in visibleSessions"
                  :key="time.timeLine"
                  role="presentation"
                  :class="{ 'is-active': currIndex === index }"
                >
                  <button
                    type="button"
                    role="tab"
                    :aria-selected="currIndex === index"
                    class="timeline-btn"
                    @click="currIndex = index"
                  >
                    <span class="timeline-hour">{{ formatHour(time.timeLine) }}</span>
                    <span class="timeline-status">
                      {{ nowHour >= time.timeLine ? "抢购中" : "即将开始" }}
                    </span>
                  </button>
                </li>
              </ul>
            </nav>
            <span v-if="loaded && !loadError" class="session-count">
              本场共 <strong>{{ goodsList.length }}</strong> 件商品
            </span>
          </div>
        </div>
      </section>

      <!-- 秒杀商品内容区 -->
      <section class="base-width seckill-body">
        <!-- 首次加载骨架屏 -->
        <div v-if="loading && !loaded" class="sk-skeleton-grid" aria-busy="true">
          <div v-for="n in 4" :key="n" class="sk-skeleton-card">
            <el-skeleton animated>
              <template #template>
                <el-skeleton-item variant="image" class="sk-img" />
                <el-skeleton-item variant="text" class="sk-price" />
                <el-skeleton-item variant="text" class="sk-title" />
                <el-skeleton-item variant="text" class="sk-btn" />
              </template>
            </el-skeleton>
          </div>
        </div>

        <!-- 加载失败状态 -->
        <div v-else-if="loadError" class="state-box">
          <p class="state-text">秒杀活动加载失败，请稍后重试</p>
          <button type="button" class="state-btn" @click="getListByDay">重新加载</button>
        </div>

        <!-- 空态 -->
        <div v-else-if="goodsList.length === 0" class="state-box">
          <empty
            :_Title="
              list.length
                ? '当前场次暂无秒杀商品，去其他场次看看吧'
                : '今日暂无秒杀活动，去首页逛逛吧'
            "
          />
        </div>

        <!-- 秒杀商品 4 列网格 -->
        <div v-else class="seckill-grid">
          <button
            type="button"
            class="seckill-card"
            v-for="(item, index) in goodsList"
            :key="item.skuId || index"
            @click="goGoodsDetail(item.skuId, item.goodsId)"
          >
            <div class="card-img-box">
              <GoodsThumb :src="item.goodsImage" :alt="item.goodsName" />
              <div v-if="isSoldOut(item)" class="sold-out-overlay">
                <span>已抢光</span>
              </div>
            </div>

            <div class="card-price-row">
              <div class="price-main">
                <span class="price-symbol">¥</span>
                <span class="price-val">{{ formatNumber(item.price) }}</span>
              </div>
              <span v-if="Number(item.originalPrice) > Number(item.price)" class="price-origin">
                {{ formatPrice(item.originalPrice) }}
              </span>
              <span v-if="calcSaveAmount(item) > 0" class="price-save">
                直降 ¥{{ formatSave(calcSaveAmount(item)) }}
              </span>
            </div>

            <div class="card-name" :title="item.goodsName">
              {{ item.goodsName }}
            </div>

            <div class="card-progress-row">
              <template v-if="isCurrentSessionActive">
                <template v-if="isSoldOut(item)">
                  <span class="progress-label">已抢 100%</span>
                  <el-progress
                    :show-text="false"
                    :stroke-width="6"
                    color="#c0c4cc"
                    :percentage="100"
                  />
                </template>
                <template v-else-if="Number(item.salesNum) > 0">
                  <span class="progress-label">已抢 {{ salePercent(item) }}%</span>
                  <el-progress
                    :show-text="false"
                    :stroke-width="6"
                    :color="'var(--theme-color, #ff3c2a)'"
                    :percentage="salePercent(item)"
                  />
                  <span class="stock-remain">剩 {{ formatCount(remainingQty(item)) }} 件</span>
                </template>
                <template v-else>
                  <span class="live-stock-tip">限量 {{ formatCount(item.quantity) }} 件 · 正在热抢</span>
                </template>
              </template>
              <template v-else>
                <span class="upcoming-tip">
                  限量 {{ formatCount(item.quantity) }} 件 · {{ currentSession ? formatHour(currentSession.timeLine) : "" }} 开抢
                </span>
              </template>
            </div>

            <div v-if="item.storeName" class="card-store" :title="item.storeName">
              {{ item.storeName }}
            </div>

            <div
              class="card-action-btn"
              :class="{
                'btn-active': canBuy(item),
                'btn-upcoming': !isCurrentSessionActive,
                'btn-soldout': isSoldOut(item),
              }"
            >
              {{ buyText(item) }}
            </div>
          </button>
        </div>
      </section>
    </main>

    <BaseFooter />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { seckillByDay } from "@/api/promotion";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";

defineOptions({ name: "Seckill" });

const router = useRouter();

const list = ref([]);
const goodsList = ref([]);
const loading = ref(false);
const loaded = ref(false);
const loadError = ref(false);
const currIndex = ref(0);
const countdownHours = ref("00");
const countdownMinutes = ref("00");
const countdownSeconds = ref("00");
const diffSeconds = ref(0);
const nowHour = ref(new Date().getHours());
let interval = null;

/** 最多展示前 5 个场次 */
const visibleSessions = computed(() => list.value.slice(0, 5));

/** 当前选中的场次对象 */
const currentSession = computed(() => visibleSessions.value[currIndex.value] || null);

/** 当前选中场次是否已开抢 */
const isCurrentSessionActive = computed(() => {
  if (!currentSession.value) return false;
  return nowHour.value >= currentSession.value.timeLine;
});

watch(currIndex, (val) => {
  clearTimer();
  nowHour.value = new Date().getHours();
  goodsList.value = visibleSessions.value[val]?.seckillGoodsList || [];
  startCountDown(val);
});

watch(diffSeconds, (val) => {
  if (val <= 0) {
    clearTimer();
    countdownHours.value = "00";
    countdownMinutes.value = "00";
    countdownSeconds.value = "00";
    return;
  }
  const hours = Math.floor(val / 3600);
  const minutes = Math.floor(val / 60) % 60;
  const seconds = val % 60;
  countdownHours.value = String(hours).padStart(2, "0");
  countdownMinutes.value = String(minutes).padStart(2, "0");
  countdownSeconds.value = String(seconds).padStart(2, "0");
});

/** 清理倒计时定时器 */
function clearTimer() {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
}

/** 格式化场次时刻为 HH:00 */
function formatHour(hour) {
  return `${String(hour).padStart(2, "0")}:00`;
}

/** 格式化数字为两位小数千分位字符串 */
function formatNumber(val) {
  const num = Number(val);
  const safe = Number.isNaN(num) ? 0 : num;
  return safe.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** 格式化带半角 ¥ 前缀金额 */
function formatPrice(val) {
  return `¥${formatNumber(val)}`;
}

/** 格式化千分位整数 */
function formatCount(val) {
  const num = Number(val);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/** 计算秒杀直降金额（单位：元） */
function calcSaveAmount(item) {
  const origin = Number(item?.originalPrice);
  const price = Number(item?.price);
  if (!Number.isFinite(origin) || !Number.isFinite(price) || origin <= price) {
    return 0;
  }
  return Math.round((origin - price) * 100) / 100;
}

/** 格式化直降金额，整数省略 .00 */
function formatSave(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return "0";
  if (Number.isInteger(num)) return num.toLocaleString("zh-CN");
  return num.toLocaleString("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

/** 计算剩余活动库存 */
function remainingQty(item) {
  const qty = Number(item?.quantity) || 0;
  const sales = Number(item?.salesNum) || 0;
  return Math.max(0, qty - sales);
}

/**
 * 加载当日秒杀场次与商品
 */
function getListByDay() {
  loading.value = true;
  loadError.value = false;
  seckillByDay()
    .then((res) => {
      if (res && res.success) {
        list.value = Array.isArray(res.result) ? res.result : [];
        if (currIndex.value >= visibleSessions.value.length) {
          currIndex.value = 0;
        }
        goodsList.value = visibleSessions.value[currIndex.value]?.seckillGoodsList || [];
        startCountDown(currIndex.value);
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      loadError.value = true;
    })
    .finally(() => {
      loading.value = false;
      loaded.value = true;
    });
}

/**
 * 在新标签页安全打开秒杀商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goGoodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/** 已售占比；无库存时按 100% 售罄展示 */
function salePercent(item) {
  const qty = Number(item?.quantity) || 0;
  const sales = Number(item?.salesNum) || 0;
  if (qty <= 0) return 100;
  return Math.min(100, Math.ceil((sales / qty) * 100));
}

/** 场次已开始且销量达到或超过活动库存 */
function isSoldOut(item) {
  if (!isCurrentSessionActive.value) return false;
  return (Number(item?.quantity) || 0) <= (Number(item?.salesNum) || 0);
}

/** 场次已开始且未售罄才可立即抢购 */
function canBuy(item) {
  return isCurrentSessionActive.value && !isSoldOut(item);
}

/** 底部操作文案 */
function buyText(item) {
  if (!currentSession.value || !isCurrentSessionActive.value) return "即将开抢 · 查看详情";
  if (isSoldOut(item)) return "已抢光";
  return "立即抢购";
}

/**
 * 启动指定场次的倒计时；归零时自动刷新一次场次状态
 * @param {number} index 场次下标
 */
function startCountDown(index) {
  clearTimer();
  const session = visibleSessions.value[index];
  if (!session) return;

  const now = new Date();
  const zeroTime = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const currTimeMs = now.getTime();
  const currentHour = now.getHours();
  nowHour.value = currentHour;

  let targetMs = 0;
  if (session.timeLine > currentHour) {
    targetMs = zeroTime + session.timeLine * 3600 * 1000;
  } else if (index === visibleSessions.value.length - 1) {
    targetMs = zeroTime + 24 * 3600 * 1000;
  } else {
    targetMs = zeroTime + visibleSessions.value[index + 1].timeLine * 3600 * 1000;
  }

  diffSeconds.value = Math.max(0, Math.floor((targetMs - currTimeMs) / 1000));
  if (diffSeconds.value <= 0) return;

  interval = setInterval(() => {
    if (diffSeconds.value <= 1) {
      diffSeconds.value = 0;
      clearTimer();
      nowHour.value = new Date().getHours();
      getListByDay();
      return;
    }
    diffSeconds.value -= 1;
  }, 1000);
}

onMounted(() => {
  getListByDay();
});

onBeforeUnmount(() => {
  clearTimer();
});
</script>

<style lang="scss" scoped>
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.seckill-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.seckill-main {
  flex: 1;
  padding-bottom: 56px;
}

.base-width {
  width: 1200px;
  margin: 0 auto;
}

/* ---------------顶部标题、倒计时与场次栏------------------- */
.seckill-header-band {
  background: #fff;
  border-bottom: 1px solid #eceef2;
  padding: 24px 0 20px;
}

.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.header-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-title {
  margin: 0;
  color: #14171f;
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
}

.page-subtitle {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.header-countdown {
  display: flex;
  align-items: center;
  gap: 14px;
}

.countdown-label {
  font-size: 13px;
  font-weight: 500;
  color: #5a606c;

  &.is-live {
    color: $theme_color;
  }
}

.countdown-boxes {
  display: flex;
  align-items: center;
  gap: 5px;
  font-variant-numeric: tabular-nums;

  .time-block {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 34px;
    height: 32px;
    padding: 0 6px;
    border-radius: 6px;
    background: #14171f;
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    box-sizing: border-box;
  }

  .time-sep {
    color: #14171f;
    font-size: 15px;
    font-weight: 700;
  }
}

/* ---------------场次切换条------------------- */
.session-bar {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f1f3f5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.time-line {
  display: flex;
  align-items: center;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    border-radius: 8px;
    background: #f5f6f8;
    color: #30343f;
    transition: background-color 0.16s ease, color 0.16s ease;

    &:hover:not(.is-active) {
      background: #eceef2;
      color: #14171f;
    }

    &.is-active {
      background: $theme_color;
      color: #fff;

      .timeline-status {
        color: rgba(255, 255, 255, 0.9);
      }
    }
  }

  .timeline-btn {
    min-width: 144px;
    height: 52px;
    border: none;
    border-radius: 8px;
    background: transparent;
    padding: 6px 20px;
    font-family: inherit;
    color: inherit;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1px;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }

  .timeline-hour {
    font-size: 16px;
    font-weight: 700;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
  }

  .timeline-status {
    font-size: 12px;
    color: #6b7280;
    line-height: 16px;
  }
}

.session-count {
  font-size: 13px;
  color: #6b7280;
  font-variant-numeric: tabular-nums;

  strong {
    color: #14171f;
    font-weight: 600;
  }
}

/* ---------------商品内容区------------------- */
.seckill-body {
  margin-top: 20px;
}

.sk-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.sk-skeleton-card {
  padding: 14px;
  border-radius: 10px;
  background: #fff;
  border: 1px solid #eceef2;

  .sk-img {
    width: 100%;
    height: 240px;
    border-radius: 6px;
  }

  .sk-price {
    width: 50%;
    height: 20px;
    margin-top: 12px;
  }

  .sk-title {
    width: 100%;
    height: 14px;
    margin-top: 8px;
  }

  .sk-btn {
    width: 100%;
    height: 36px;
    margin-top: 14px;
    border-radius: 6px;
  }
}

.state-box {
  padding: 64px 24px;
  background: #fff;
  border: 1px solid #eceef2;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  .state-text {
    margin: 0;
    color: #4b5563;
    font-size: 14px;
  }

  .state-btn {
    height: 34px;
    padding: 0 18px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    color: #14171f;
    font-family: inherit;
    font-size: 13px;
    cursor: pointer;

    &:hover {
      border-color: $theme_color;
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.seckill-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.seckill-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  padding: 14px;
  border: 1px solid #eceef2;
  border-radius: 10px;
  background: #fff;
  font-family: inherit;
  text-align: left;
  box-sizing: border-box;
  cursor: pointer;
  transition: border-color 0.16s ease;

  &:hover {
    border-color: color-mix(in srgb, #{$theme_color} 45%, #eceef2);
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.card-img-box {
  position: relative;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: #f7f8fa;

  :deep(img) {
    transition: transform 0.25s ease;
  }

  .sold-out-overlay {
    position: absolute;
    inset: 0;
    background: rgba(20, 23, 31, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;

    span {
      padding: 6px 16px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.94);
      color: #14171f;
      font-size: 13px;
      font-weight: 600;
    }
  }
}

.seckill-card:hover .card-img-box :deep(img) {
  transform: scale(1.03);
}

.card-price-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 14px;
  font-variant-numeric: tabular-nums;
}

.price-main {
  display: inline-flex;
  align-items: baseline;
  color: $theme_color;
  font-weight: 700;

  .price-symbol {
    font-size: 14px;
    margin-right: 1px;
  }

  .price-val {
    font-size: 22px;
    line-height: 24px;
  }
}

.price-origin {
  color: #9ca3af;
  font-size: 12px;
  text-decoration: line-through;
}

.price-save {
  margin-left: auto;
  color: $theme_color;
  font-size: 12px;
  font-weight: 500;
}

.card-name {
  margin-top: 8px;
  height: 40px;
  color: #14171f;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  word-break: break-word;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  transition: color 0.16s ease;
}

.seckill-card:hover .card-name {
  color: $theme_color;
}

.card-progress-row {
  margin-top: 10px;
  margin-bottom: 14px;
  height: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #6b7280;
  font-variant-numeric: tabular-nums;

  .progress-label,
  .stock-remain {
    flex-shrink: 0;
  }

  :deep(.el-progress) {
    flex: 1;
    margin: 0;
  }

  .live-stock-tip {
    color: #5a606c;
  }

  .upcoming-tip {
    color: #9a5b13;
  }
}

.card-store {
  margin: -6px 0 12px;
  color: #8c929f;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-action-btn {
  margin-top: auto;
  height: 38px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  font-size: 14px;
  font-weight: 600;
  user-select: none;
  transition: background-color 0.16s ease, color 0.16s ease;

  &.btn-active {
    background: $theme_color;
    color: #fff;
  }

  &.btn-upcoming {
    background: $theme_tint;
    color: $theme_color;
  }

  &.btn-soldout {
    background: #f0f2f5;
    color: #8c929f;
  }
}

.seckill-card:hover .card-action-btn.btn-active {
  background: $theme_hover;
}

@media (prefers-reduced-motion: reduce) {
  .time-line li,
  .seckill-card,
  .card-img-box :deep(img),
  .card-name,
  .card-action-btn {
    transition: none;
  }

  .seckill-card:hover .card-img-box :deep(img) {
    transform: none;
  }
}
</style>
