<template>
  <div class="decor-search-header" :class="{ 'is-standalone': isStandalone }">
    <div class="header-inner">
      <!-- 1. 商城 Logo 区域：点击按 options.logoLink 跳转，未配置时回首页 -->
      <div class="logo-area">
        <a :href="logoHref" class="logo-link" aria-label="返回首页" @click.prevent="handleLogoClick">
          <img
            v-if="logoSrc"
            :src="logoSrc"
            alt="商城首页"
            class="site-logo"
            decoding="async"
          />
          <span v-else class="text-logo">LiliShop</span>
        </a>
      </div>

      <!-- 2. 搜索核心区（含商品/店铺 Tab、搜索框和热门推荐词） -->
      <div class="search-main">
        <!-- 搜索类型切换：商品 / 店铺 -->
        <div class="search-tabs" role="tablist" aria-label="搜索类型" v-if="options.showSearchTypes !== false">
          <button
            type="button"
            role="tab"
            :aria-selected="currentSearchType === 'goods'"
            class="tab-item"
            :class="{ active: currentSearchType === 'goods' }"
            @click="switchSearchType('goods')"
          >
            商品
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="currentSearchType === 'store'"
            class="tab-item"
            :class="{ active: currentSearchType === 'store' }"
            @click="switchSearchType('store')"
          >
            店铺
          </button>
        </div>

        <!-- 搜索输入框与按钮 -->
        <div class="search-box" role="search" :class="{ 'tab-store-active': currentSearchType === 'store' || options.showSearchTypes === false }">
          <input
            v-model="keyword"
            type="text"
            name="keyword"
            class="search-input"
            :aria-label="placeholderText || '搜索关键词'"
            :placeholder="placeholderText"
            @keyup.enter="handleSearch"
          />
          <button type="button" class="search-btn" @click="handleSearch">
            <el-icon aria-hidden="true"><Search /></el-icon>
            <span>搜索</span>
          </button>
        </div>

        <!-- 热门推荐词：配置为空时不渲染 -->
        <div class="hot-words" v-if="options.showHotWords !== false && currentSearchType === 'goods' && hotWordsList.length">
          <button
            v-for="(word, idx) in hotWordsList"
            :key="idx"
            type="button"
            class="hot-w"
            @click="handleHotWordClick(word)"
          >
            {{ word.text }}
          </button>
        </div>
      </div>

      <!-- 3. 购物车入口（带数量徽标） -->
      <div class="cart-entry">
        <router-link v-if="options.showCart !== false" to="/cart" class="cart-btn" :style="cartBtnStyle">
          <el-icon class="cart-icon" aria-hidden="true"><ShoppingCart /></el-icon>
          <span class="cart-text">{{ options.cartText || '购物车' }}</span>
          <span class="cart-count" :style="cartBadgeStyle">{{ cartCount }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { Search, ShoppingCart } from '@element-plus/icons-vue';
import { useAppStore } from '@/stores/app.js';
import { cartCount as fetchCartCount } from '@/api/cart.js';
import storage from '@/plugins/storage.js';
import { navigateDecorateLink } from '../decorateLink.js';

/** 独立页面（未传装修数据）使用的内置热门词，装修数据中热词为空时不使用 */
const STANDALONE_HOT_WORDS = ['iPhone 16 Pro', '小棕瓶', '戴森吹风机', '华为Mate 70', '五粮液', '跑鞋'];

const props = defineProps({
  component: {
    type: Object,
    default: null
  },
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['search']);

const router = useRouter();
const route = useRoute();
const appStore = useAppStore();

/** 是否独立页面使用（商品列表、购物车等页面直接引用，未由装修行渲染） */
const isStandalone = computed(() => !props.component);

const currentSearchType = ref(
  route.path === '/storeList'
    ? 'store'
    : (props.options?.defaultSearchType || 'goods')
);

watch(
  () => route.path,
  (p) => {
    if (p === '/storeList') {
      currentSearchType.value = 'store';
    } else if (p === '/goodsList') {
      currentSearchType.value = 'goods';
    }
  }
);

/**
 * 切换搜索类型
 * @param {string} type 搜索类型：goods 商品 / store 店铺
 */
function switchSearchType(type) {
  currentSearchType.value = type;
}

const keyword = ref(route.query?.keyword || '');

watch(() => route.query?.keyword, (v) => {
  keyword.value = v || '';
});

const logoSrc = computed(() => {
  return props.options?.logoUrl || appStore.logoImg || '';
});

/** Logo 跳转地址：未配置或为空时回到首页 */
const logoTarget = computed(() => {
  const link = props.options?.logoLink;
  return link && String(link).trim() ? String(link).trim() : '/';
});

/** Logo 链接的 href，用于鼠标悬停展示与新标签打开 */
const logoHref = computed(() => {
  const target = logoTarget.value;
  if (/^https?:\/\//i.test(target)) return target;
  try {
    return router.resolve(target).href;
  } catch (e) {
    return target;
  }
});

/**
 * 点击 Logo：外链新窗口打开，站内地址路由跳转
 */
function handleLogoClick() {
  navigateDecorateLink(router, logoTarget.value, '/');
}

/** 搜索占位文案：字段未定义时使用默认文案，用户清空为空串时保持为空 */
const placeholderText = computed(() => {
  if (currentSearchType.value === 'store') {
    const sph = props.options?.storePlaceholder;
    return sph === undefined || sph === null ? '请输入店铺名称' : sph;
  }
  const ph = props.options?.placeholder;
  return ph === undefined || ph === null ? '请输入商品名称' : ph;
});

/**
 * 热门词统一为 { text, link }：兼容旧版字符串数组与新版对象数组。
 * 装修数据中热词为空数组时不显示；仅独立页面未传 hotWords 时使用内置热词。
 */
const hotWordsList = computed(() => {
  const raw = props.options?.hotWords;
  const source = Array.isArray(raw) ? raw : (isStandalone.value ? STANDALONE_HOT_WORDS : []);
  return source.map(normalizeHotWord).filter((w) => w.text);
});

const cartCount = computed(() => {
  return appStore.cartNum || 0;
});

/**
 * 执行搜索：按当前搜索类型跳转商品列表或店铺列表，并保留当前列表页的其他筛选参数
 */
function handleSearch() {
  const kw = (keyword.value || '').trim();
  emit('search', kw);
  if (currentSearchType.value === 'store') {
    if (route.path === '/storeList') {
      const nextQuery = { ...route.query };
      if (kw) {
        nextQuery.keyword = kw;
      } else {
        delete nextQuery.keyword;
      }
      router.push({ path: '/storeList', query: nextQuery });
    } else {
      router.push({ path: '/storeList', query: kw ? { keyword: kw } : {} });
    }
  } else {
    if (route.path === '/goodsList') {
      const nextQuery = { ...route.query };
      if (kw) {
        nextQuery.keyword = kw;
      } else {
        delete nextQuery.keyword;
      }
      router.push({ path: '/goodsList', query: nextQuery });
    } else {
      router.push({ path: '/goodsList', query: kw ? { keyword: kw } : {} });
    }
  }
}

/**
 * 点击热门词：配置了链接时按链接跳转，否则以热词文案搜索商品
 * @param {{text: string, link: string}} word 规范化后的热门词
 */
function handleHotWordClick(word) {
  if (word.link) {
    navigateDecorateLink(router, word.link);
    return;
  }
  keyword.value = word.text;
  handleSearch();
}

/**
 * 获取购物车数量（仅登录用户）
 */
function getCartList() {
  if (storage.getItem('userInfo')) {
    fetchCartCount().then((res) => {
      appStore.setCartNum(res.result);
      storage.setItem('cartNum', res.result);
    }).catch(() => {});
  }
}

onMounted(() => {
  getCartList();
});

const cartBtnStyle = computed(() => {
  const o = props.options || {};
  return {
    backgroundColor: o.cartBgColor || '#ffffff',
    borderColor: o.cartBorderColor || '#e2e8f0',
    color: o.cartTextColor || '#334155'
  };
});

/** 购物车数量徽标颜色：options.cartBadgeColor，未配置时使用商城主题色 */
const cartBadgeStyle = computed(() => ({
  backgroundColor: props.options?.cartBadgeColor || 'var(--theme-color, #ff3c2a)'
}));

/**
 * 规范化单个热门词
 * @param {string|Object} word 旧版为字符串，新版为 { text, link }
 * @returns {{text: string, link: string}} 显示文案与跳转链接
 */
function normalizeHotWord(word) {
  if (word && typeof word === 'object') {
    return {
      text: String(word.text ?? word.title ?? word.name ?? '').trim(),
      link: String(word.link ?? word.url ?? '').trim()
    };
  }
  return { text: String(word ?? '').trim(), link: '' };
}
</script>

<style lang="scss" scoped>
.decor-search-header {
  width: 100%;
  min-height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  /* 独立页面使用时自带白底与分隔线；装修行内由外层格子套用组件背景 */
  &.is-standalone {
    background: #ffffff;
    border-bottom: 1px solid #eef0f3;
  }

  .header-inner {
    width: 1200px;
    max-width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr) 156px;
    column-gap: 30px;
    align-items: center;

    .logo-area {
      height: 40px;
      display: flex;
      align-items: center;
      min-width: 0;

      .logo-link {
        display: flex;
        align-items: center;
        max-width: 100%;
        text-decoration: none;
        border-radius: 4px;

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: 2px;
        }
      }

      .site-logo {
        max-height: 40px;
        max-width: 220px;
        object-fit: contain;
        display: block;
      }

      .text-logo {
        font-size: 26px;
        font-weight: 800;
        color: $theme_color;
        letter-spacing: -0.5px;
        line-height: 1;
      }
    }

    .search-main {
      min-width: 0;
      display: flex;
      flex-direction: column;

      .search-tabs {
        display: flex;
        align-items: flex-end;
        gap: 4px;
        z-index: 2;

        .tab-item {
          border: none;
          background: transparent;
          font-family: inherit;
          padding: 4px 16px;
          font-size: 13px;
          font-weight: 500;
          color: #4b5563;
          cursor: pointer;
          border-radius: 4px 4px 0 0;
          transition: background-color 0.15s ease, color 0.15s ease;
          user-select: none;

          &:hover {
            color: $theme_color;
          }

          &:focus-visible {
            outline: 2px solid $theme_color;
            outline-offset: 1px;
          }

          &.active {
            color: #ffffff;
            background: $theme_color;
            font-weight: 600;
          }
        }
      }

      .search-box {
        display: flex;
        border: 2px solid $theme_color;
        border-radius: 0 4px 4px 4px;
        overflow: hidden;
        height: 40px;
        background: #ffffff;
        box-sizing: border-box;

        &:focus-within {
          box-shadow: 0 0 0 2px color-mix(in srgb, #{$theme_color} 18%, transparent);
        }

        &.tab-store-active {
          border-radius: 4px;
        }

        .search-input {
          flex: 1;
          min-width: 0;
          border: none;
          padding: 0 14px;
          font-size: 14px;
          color: #1f2937;
          background: #ffffff;

          &:focus {
            outline: none;
          }

          &::placeholder {
            color: #6b7280;
          }
        }

        .search-btn {
          background: $theme_color;
          color: #ffffff;
          border: none;
          padding: 0 24px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-family: inherit;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
          flex-shrink: 0;

          &:hover {
            background: color-mix(in srgb, #{$theme_color} 88%, #000);
          }

          &:focus-visible {
            outline: 2px solid #ffffff;
            outline-offset: -3px;
          }
        }
      }

      .hot-words {
        margin-top: 6px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 12px;
        color: #6b7280;
        line-height: 1.4;
        white-space: nowrap;
        overflow: hidden;

        .hot-w {
          border: none;
          background: transparent;
          padding: 0;
          font: inherit;
          color: inherit;
          cursor: pointer;
          border-radius: 3px;
          transition: color 0.15s;

          &:hover {
            color: $theme_color;
          }

          &:focus-visible {
            outline: 2px solid $theme_color;
            outline-offset: 2px;
          }
        }
      }
    }

    .cart-entry {
      display: flex;
      justify-content: flex-end;
      min-width: 0;

      .cart-btn {
        width: 100%;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 12px;
        border: 1px solid #e5e7eb;
        border-radius: 4px;
        font-size: 13px;
        color: #374151;
        background: #ffffff;
        text-decoration: none;
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease;
        box-sizing: border-box;

        .cart-icon {
          font-size: 18px;
          color: $theme_color;
          flex-shrink: 0;
        }

        .cart-text {
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .cart-count {
          background: $theme_color;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          padding: 0 6px;
          height: 18px;
          line-height: 18px;
          border-radius: 9px;
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }

        &:hover {
          border-color: color-mix(in srgb, #{$theme_color} 55%, #e5e7eb);
          color: $theme_color;
        }

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: 2px;
        }
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-search-header {
    .search-main .search-tabs .tab-item,
    .search-main .search-box .search-btn,
    .search-main .hot-words .hot-w,
    .cart-entry .cart-btn {
      transition: none;
    }
  }
}
</style>
