<template>
  <section
    v-if="slidesList.length"
    class="decor-carousel"
    aria-roledescription="carousel"
    aria-label="轮播图"
    :class="[
      isMini ? 'is-mini' : (isCompact ? 'is-compact' : ''),
      `effect-${effect}`,
      `arrow-${arrowStyle}`
    ]"
    :style="rootStyle"
    @mouseenter="stopTimer"
    @mouseleave="startTimer"
    @focusin="stopTimer"
    @focusout="startTimer"
  >
    <div class="carousel-container">
      <!-- 轮播图层：fade 叠放淡入淡出，slide 水平平移 -->
      <a
        v-for="(slide, idx) in slidesList"
        :key="idx"
        class="slide-view"
        :class="{ 'is-active': idx === currentIdx }"
        :aria-hidden="idx !== currentIdx"
        :tabindex="idx === currentIdx ? 0 : -1"
        :style="getSlideStyle(idx)"
        :href="getSlideHref(slide)"
        :title="slide.title || ''"
        @click.prevent="handleSlideClick(slide)"
      >
        <img
          :src="slide.img"
          :alt="slide.title || '轮播图'"
          :loading="idx === 0 ? 'eager' : 'lazy'"
          decoding="async"
          class="slide-img"
          draggable="false"
        />
      </a>

      <!-- 左右切换按钮（样式：dark 深色圆形 / outline 浅色描边 / solid 实心按钮） -->
      <template v-if="options.showArrow !== false && slidesList.length > 1">
        <button type="button" class="arrow-btn prev-btn" aria-label="上一张" @click.stop="prevSlide">
          <el-icon aria-hidden="true"><ArrowLeft /></el-icon>
        </button>
        <button type="button" class="arrow-btn next-btn" aria-label="下一张" @click.stop="nextSlide">
          <el-icon aria-hidden="true"><ArrowRight /></el-icon>
        </button>
      </template>

      <!-- 底部指示点 -->
      <div
        v-if="options.showIndicator !== false && slidesList.length > 1"
        class="carousel-indicators"
        role="group"
        aria-label="轮播页码"
      >
        <button
          v-for="(_, idx) in slidesList"
          :key="idx"
          type="button"
          class="indicator-dot"
          :class="{ active: currentIdx === idx }"
          :aria-label="'切换到第 ' + (idx + 1) + ' 张'"
          :aria-current="currentIdx === idx ? 'true' : undefined"
          @click.stop="goTo(idx)"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue';
import { navigateDecorateLink } from '../decorateLink.js';

/**
 * 首页装修轮播图（与管理端 page-decoration/pc/template/TplCarousel.vue 同构实现，未配置轮播项时不渲染）。
 * 高度规则：所在行设置固定行高时填满行高；行高为空时，aspectRatio 非 custom 按宽高比自适应，custom 使用 options.height(px)。
 */
const props = defineProps({
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  },
  rowStyle: {
    type: Object,
    default: () => ({})
  }
});

const router = useRouter();

/** 切换动画时长（ms），两端保持一致 */
const TRANSITION_MS = 500;

const currentIdx = ref(0);
/** 刚离开的轮播项索引，用于播放离场动画 */
const leavingIdx = ref(-1);
/** 切换方向：1 向后，-1 向前 */
const direction = ref(1);
let timer = null;

const isMini = computed(() => props.componentStyle?.widthRatio === '16.67%');
const isCompact = computed(() => props.componentStyle?.widthRatio === '33.33%');

/** 切换动效：fade 淡入淡出 / slide 平移；旧值 card 兼容为 slide */
const effect = computed(() => (props.options?.effect === 'fade' ? 'fade' : (props.options?.effect ? 'slide' : 'fade')));

/** 切换按钮样式：dark 深色圆形（默认）/ outline 浅色描边 / solid 实心按钮 */
const arrowStyle = computed(() => (['dark', 'outline', 'solid'].includes(props.options?.arrowStyle) ? props.options.arrowStyle : 'dark'));

/** 有效轮播项：兼容旧字段 banners，过滤未上传图片的项；为空时不回退演示数据 */
const slidesList = computed(() => {
  let list = [];
  if (Array.isArray(props.options?.list)) {
    list = props.options.list;
  } else if (Array.isArray(props.options?.banners)) {
    list = props.options.banners.map(b => ({
      title: b.title,
      img: b.image || b.img,
      url: b.link || b.url
    }));
  }
  return list.filter(s => s && s.img);
});

/** 所在行是否设置了固定行高（行高优先于宽高比） */
const hasRowHeight = computed(() => Number(props.rowStyle?.height) > 0);

/** 根节点样式：圆角直接读取 componentStyle.radius 原值（0 即直角），高度按行高 / 宽高比 / 固定高度规则计算 */
const rootStyle = computed(() => {
  const o = props.options || {};
  const radius = Array.isArray(props.componentStyle?.radius) ? props.componentStyle.radius : [0, 0, 0, 0];
  const style = {
    borderRadius: radius.map(r => `${Number(r) || 0}px`).join(' '),
    '--carousel-fit': o.fitMode === 'contain' ? 'contain' : 'cover',
    '--carousel-duration': `${TRANSITION_MS}ms`
  };
  if (hasRowHeight.value) {
    style.height = '100%';
  } else if (o.aspectRatio === 'custom') {
    style.height = `${Number(o.height) > 0 ? Number(o.height) : 420}px`;
  } else {
    style.aspectRatio = parseAspectRatio(o.aspectRatio);
  }
  return style;
});

/**
 * 计算单个轮播项的定位与过渡样式
 * @param {number} idx 轮播项索引
 * @returns {Object} 内联样式
 */
function getSlideStyle(idx) {
  const isActive = idx === currentIdx.value;
  const isLeaving = idx === leavingIdx.value;
  if (effect.value === 'fade') {
    return {
      opacity: isActive ? 1 : 0,
      zIndex: isActive ? 2 : (isLeaving ? 1 : 0),
      transition: isActive || isLeaving ? 'opacity var(--carousel-duration) ease' : 'none'
    };
  }
  let offset = direction.value > 0 ? 100 : -100;
  if (isActive) offset = 0;
  else if (isLeaving) offset = direction.value > 0 ? -100 : 100;
  return {
    transform: `translateX(${offset}%)`,
    zIndex: isActive ? 2 : (isLeaving ? 1 : 0),
    visibility: isActive || isLeaving ? 'visible' : 'hidden',
    transition: isActive || isLeaving ? 'transform var(--carousel-duration) ease' : 'none'
  };
}

/**
 * 切换到指定轮播项：先确定方向让待入场项无过渡就位，两帧后再切换以确保从正确一侧过渡入场
 * @param {number} idx 目标索引
 * @param {number} dir 方向，1 向后 / -1 向前；缺省按索引大小判断
 */
function goTo(idx, dir) {
  const len = slidesList.value.length;
  if (!len || idx === currentIdx.value) return;
  direction.value = dir || (idx > currentIdx.value ? 1 : -1);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const target = ((idx % len) + len) % len;
    if (target === currentIdx.value) return;
    leavingIdx.value = currentIdx.value;
    currentIdx.value = target;
  }));
}

/**
 * 计算轮播项链接的 href（外链原样返回，站内地址解析为路由地址，空链接为商品列表）
 * @param {Object} slide 轮播项，url 为跳转链接
 * @returns {string} a 标签 href
 */
function getSlideHref(slide) {
  const url = slide?.url ? String(slide.url).trim() : '';
  if (!url) return 'javascript:void(0)';
  if (/^https?:\/\//i.test(url)) return url;
  try {
    return router.resolve(url).href;
  } catch (e) {
    return url;
  }
}

/**
 * 点击轮播项：仅当前展示项可点击，按装修链接跳转（外链新窗口，空链接不跳转）
 * @param {Object} slide 轮播项
 */
function handleSlideClick(slide) {
  const url = slide?.url ? String(slide.url).trim() : '';
  if (!url) return;
  navigateDecorateLink(router, url);
}

/**
 * 上一张（手动切换后重新计时）
 */
function prevSlide() {
  goTo((currentIdx.value - 1 + slidesList.value.length) % slidesList.value.length, -1);
  startTimer();
}

/**
 * 下一张（手动切换后重新计时）
 */
function nextSlide() {
  goTo((currentIdx.value + 1) % slidesList.value.length, 1);
  startTimer();
}

/**
 * 启动自动轮播：仅在开启自动播放且轮播项多于 1 张时生效
 */
function startTimer() {
  stopTimer();
  if (props.options?.autoPlay !== false && slidesList.value.length > 1) {
    const interval = Math.max(Number(props.options?.interval) || 4000, 1000);
    timer = setInterval(() => {
      goTo((currentIdx.value + 1) % slidesList.value.length, 1);
    }, interval);
  }
}

/**
 * 停止自动轮播
 */
function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

/**
 * 将宽高比配置转为 CSS aspect-ratio 值
 * @param {string} ratio 例如 2.5:1、16:9；非法值回退 2.5:1
 * @returns {string} CSS aspect-ratio，例如 "2.5 / 1"
 */
function parseAspectRatio(ratio) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s*$/.exec(String(ratio || ''));
  if (!match || Number(match[1]) <= 0 || Number(match[2]) <= 0) return '2.5 / 1';
  return `${match[1]} / ${match[2]}`;
}

watch(
  () => slidesList.value.length,
  (len) => {
    if (currentIdx.value >= len) currentIdx.value = 0;
    leavingIdx.value = -1;
  }
);

watch(
  () => [props.options?.autoPlay, props.options?.interval, slidesList.value.length],
  () => {
    startTimer();
  }
);

onMounted(() => {
  startTimer();
});

onBeforeUnmount(() => {
  stopTimer();
});
</script>

<style lang="scss" scoped>
.decor-carousel {
  width: 100%;
  position: relative;
  overflow: hidden;
  user-select: none;
  box-sizing: border-box;


  .carousel-container {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;

    .slide-view {
      position: absolute;
      inset: 0;
      display: block;
      pointer-events: none;

      &.is-active {
        pointer-events: auto;
      }

      .slide-img {
        width: 100%;
        height: 100%;
        object-fit: var(--carousel-fit, cover);
        display: block;
      }
    }

    .arrow-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 32px;
      height: 32px;
      padding: 0;
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 16px;
      z-index: 10;
      box-sizing: border-box;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;

      &:focus-visible {
        outline: 2px solid #409EFF;
        outline-offset: 2px;
      }

      &.prev-btn {
        left: 12px;
      }

      &.next-btn {
        right: 12px;
      }
    }

    .carousel-indicators {
      position: absolute;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 6px;
      z-index: 10;
      padding: 3px 8px;
      background: rgba(0, 0, 0, 0.18);
      border-radius: 10px;

      .indicator-dot {
        width: 6px;
        height: 6px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        cursor: pointer;
        transition: width 0.25s, background-color 0.25s;

        &.active {
          width: 16px;
          border-radius: 3px;
          background: #409EFF;
        }

        &:hover:not(.active) {
          background: #ffffff;
        }

        &:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 2px;
        }
      }
    }
  }

  /* 深色圆形 */
  &.arrow-dark .arrow-btn {
    background: rgba(0, 0, 0, 0.35);
    color: #ffffff;

    &:hover {
      background: rgba(0, 0, 0, 0.6);
    }
  }

  /* 浅色描边 */
  &.arrow-outline .arrow-btn {
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.9);
    color: #ffffff;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  }

  /* 实心按钮 */
  &.arrow-solid .arrow-btn {
    width: 28px;
    height: 48px;
    border-radius: 4px;
    background: #ffffff;
    color: #334155;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);

    &:hover {
      color: #409EFF;
    }
  }

  &.is-mini {
    .arrow-btn {
      width: 24px;
      height: 24px;
      font-size: 13px;
    }

    &.arrow-solid .arrow-btn {
      width: 22px;
      height: 36px;
    }

    .carousel-indicators {
      bottom: 8px;
      gap: 4px;

      .indicator-dot {
        width: 5px;
        height: 5px;

        &.active {
          width: 12px;
        }
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-carousel .carousel-container .slide-view,
  .decor-carousel .carousel-container .indicator-dot {
    transition: none !important;
  }
}
</style>
