<template>
  <div class="tpl-search-header">
    <div class="header-inner">
      <!-- 1. 商城 Logo 区域（编辑器预览只展示 Logo 链接，不跳转） -->
      <div class="logo-area" :title="`Logo 链接：${logoTarget}`">
        <img
          v-if="options.logoUrl"
          :src="options.logoUrl"
          :alt="options.logoAlt || 'logo'"
          class="logo-img"
        />
        <span v-else class="text-logo">LiliShop</span>
      </div>

      <!-- 2. 搜索核心区（含商品/店铺 Tab、搜索框和热门推荐词） -->
      <div class="search-main">
        <!-- 搜索类型切换：商品 / 店铺 -->
        <div class="search-tabs" v-if="options.showSearchTypes !== false">
          <span
            class="tab-item"
            :class="{ active: currentType === 'goods' }"
            @click.stop="activeTab = 'goods'"
          >
            商品
          </span>
          <span
            class="tab-item"
            :class="{ active: currentType === 'store' }"
            @click.stop="activeTab = 'store'"
          >
            店铺
          </span>
        </div>

        <!-- 搜索输入框与按钮 -->
        <div class="search-box" :class="{ 'tab-store-active': currentType === 'store' || options.showSearchTypes === false }">
          <input
            type="text"
            class="mock-input"
            :placeholder="placeholderText"
            readonly
          />
          <button type="button" class="search-btn">
            <el-icon><Search /></el-icon>
            <span>搜索</span>
          </button>
        </div>

        <!-- 热门推荐词：配置为空时不渲染 -->
        <div class="hot-words" v-if="options.showHotWords !== false && currentType === 'goods' && hotWordsList.length">
          <span
            v-for="(w, idx) in hotWordsList"
            :key="idx"
            class="hot-w"
            :title="w.link ? `链接：${w.link}` : `搜索：${w.text}`"
          >
            {{ w.text }}
          </span>
        </div>
      </div>

      <!-- 3. 购物车入口（带数量徽标） -->
      <div class="cart-entry">
        <div
          class="cart-btn"
          v-if="options.showCart !== false"
          :style="cartBtnStyle"
        >
          <el-icon class="cart-icon"><ShoppingCart /></el-icon>
          <span class="cart-text">{{ options.cartText || '购物车' }}</span>
          <span class="cart-count" :style="cartBadgeStyle">0</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { Search, ShoppingCart } from '@element-plus/icons-vue';

const props = defineProps({
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

const activeTab = ref(props.options?.defaultSearchType || 'goods');

watch(
  () => props.options?.defaultSearchType,
  (v) => {
    if (v) activeTab.value = v;
  }
);

/** 当前预览的搜索类型：goods 商品 / store 店铺 */
const currentType = computed(() => activeTab.value || props.options?.defaultSearchType || 'goods');

/** Logo 跳转地址：未配置或为空时为首页 */
const logoTarget = computed(() => {
  const link = props.options?.logoLink;
  return link && String(link).trim() ? String(link).trim() : '/';
});

/** 搜索占位文案：字段未定义时使用默认文案，用户清空为空串时保持为空 */
const placeholderText = computed(() => {
  if (currentType.value === 'store') {
    const sph = props.options?.storePlaceholder;
    return sph === undefined || sph === null ? '请输入店铺名称' : sph;
  }
  const ph = props.options?.placeholder;
  return ph === undefined || ph === null ? '请输入商品名称' : ph;
});

/** 热门词统一为 { text, link }，兼容旧版字符串数组；为空时不回退演示热词 */
const hotWordsList = computed(() => {
  const raw = props.options?.hotWords;
  if (!Array.isArray(raw)) return [];
  return raw.map(normalizeHotWord).filter((w) => w.text);
});

const cartBtnStyle = computed(() => {
  const o = props.options || {};
  return {
    backgroundColor: o.cartBgColor || '#ffffff',
    borderColor: o.cartBorderColor || '#e2e8f0',
    color: o.cartTextColor || '#334155'
  };
});

/** 购物车数量徽标颜色：options.cartBadgeColor，未配置时使用主题蓝（与买家端一致） */
const cartBadgeStyle = computed(() => ({
  backgroundColor: props.options?.cartBadgeColor || '#409EFF'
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
.tpl-search-header {
  width: 100%;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  user-select: none;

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

      .logo-img {
        max-height: 40px;
        max-width: 220px;
        object-fit: contain;
        display: block;
      }

      .text-logo {
        font-size: 26px;
        font-weight: 800;
        color: #409EFF;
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
          padding: 4px 16px;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          cursor: pointer;
          border-radius: 4px 4px 0 0;
          transition: all 0.15s ease;
          user-select: none;

          &:hover {
            color: #409EFF;
          }

          &.active {
            color: #ffffff;
            background: #409EFF;
            font-weight: 600;
          }
        }
      }

      .search-box {
        display: flex;
        border: 2px solid #409EFF;
        border-radius: 0 4px 4px 4px;
        overflow: hidden;
        height: 40px;
        background: #ffffff;
        box-sizing: border-box;

        &.tab-store-active {
          border-radius: 4px;
        }

        .mock-input {
          flex: 1;
          min-width: 0;
          border: none;
          padding: 0 14px;
          font-size: 14px;
          color: #334155;
          outline: none;
          background: #ffffff;

          &::placeholder {
            color: #94a3b8;
          }
        }

        .search-btn {
          background: #409EFF;
          color: #ffffff;
          border: none;
          padding: 0 24px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
          flex-shrink: 0;

          &:hover {
            background: #66b1ff;
          }
        }
      }

      .hot-words {
        margin-top: 6px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.4;
        white-space: nowrap;
        overflow: hidden;

        .hot-w {
          cursor: pointer;
          transition: color 0.15s;

          &:hover {
            color: #409EFF;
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
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        font-size: 13px;
        color: #334155;
        background: #ffffff;
        cursor: pointer;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        transition: box-shadow 0.2s ease;
        box-sizing: border-box;

        .cart-icon {
          font-size: 18px;
          color: #409EFF;
          flex-shrink: 0;
        }

        .cart-text {
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .cart-count {
          background: #409EFF;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          padding: 0 6px;
          height: 18px;
          line-height: 18px;
          border-radius: 9px;
          flex-shrink: 0;
        }

        &:hover {
          box-shadow: 0 2px 6px rgba(64, 158, 255, 0.15);
        }
      }
    }
  }
}
</style>
