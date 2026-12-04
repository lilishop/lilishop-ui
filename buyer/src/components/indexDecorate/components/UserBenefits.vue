<template>
  <!-- 用户权益：结构与样式与管理端 TplUserBenefits.vue 保持一致；游客展示装修文案，登录后展示会员信息、真实数量与退出入口 -->
  <section class="user-benefits" aria-label="会员权益" :style="rootStyle">
    <!-- 1. 会员信息与登录/注册（登录后为会员中心/退出）按钮 -->
    <div class="ub-header">
      <div class="ub-user">
        <div class="ub-avatar">
          <img v-if="displayAvatar" :src="displayAvatar" width="46" height="46" decoding="async" alt="用户头像" />
          <div v-else class="ub-avatar-placeholder">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="#ffffff" aria-hidden="true" focusable="false">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        </div>
        <div class="ub-greeting">
          <div v-if="!isLoggedIn" class="ub-badge">{{ options.badgeText || '请登录' }}</div>
          <div class="ub-welcome" :title="welcomeText">{{ welcomeText }}</div>
          <div class="ub-sub" :title="subtitle">{{ subtitle }}</div>
        </div>
      </div>
      <div v-if="isLoggedIn" class="ub-actions">
        <button type="button" class="ub-btn" :style="buttonStyles.primary" @click="handleNavigate('/home')">会员中心</button>
        <button type="button" class="ub-btn" :style="buttonStyles.secondary" @click="handleLogout">
          {{ options.logoutText || '退出登录' }}
        </button>
      </div>
      <div v-else class="ub-actions">
        <button type="button" class="ub-btn" :style="buttonStyles.primary" @click="handleNavigate(options.loginUrl || '/login')">
          {{ options.loginText || '登录' }}
        </button>
        <button type="button" class="ub-btn" :style="buttonStyles.secondary" @click="handleNavigate(options.registerUrl || '/signUp')">
          {{ options.registerText || '注册' }}
        </button>
      </div>
    </div>

    <!-- 2. 权益指标（按 metrics 顺序） -->
    <div v-if="visibleMetrics.length" class="ub-metrics">
      <button
        v-for="metric in visibleMetrics"
        :key="metric.key"
        type="button"
        class="ub-metric"
        :style="{ backgroundColor: metric.bgColor, borderColor: metric.borderColor }"
        @click="handleNavigate(resolveMetricUrl(metric))"
      >
        <div class="ub-metric-val">{{ metricText(metric.key) }}</div>
        <div class="ub-metric-label">{{ metric.label }}</div>
      </button>
    </div>
    <button v-if="hasMetricError" type="button" class="ub-retry" @click="loadMetrics">
      数量加载失败，点击重试
    </button>

    <!-- 3. 服务入口（2 列宫格），全部删除后不渲染 -->
    <div v-if="services.length" class="ub-services">
      <button
        v-for="(srv, sIdx) in services"
        :key="sIdx"
        type="button"
        class="ub-service"
        @click="handleNavigate(srv.url)"
      >
        <span class="ub-service-icon" aria-hidden="true">
          <el-icon><component :is="getServiceIcon(srv.icon)" /></el-icon>
        </span>
        <span class="ub-service-name">{{ srv.name }}</span>
      </button>
    </div>

    <!-- 4. 底部扩展卡片 -->
    <button
      v-if="extCard.enabled"
      type="button"
      class="ub-ext"
      :style="{ backgroundColor: extCard.bgColor }"
      @click="navigateDecorateLink(router, extCard.url)"
    >
      <div v-if="extCard.image" class="ub-ext-img">
        <img :src="extCard.image" width="36" height="36" loading="lazy" decoding="async" alt="" />
      </div>
      <div class="ub-ext-body">
        <div class="ub-ext-title-row">
          <span class="ub-ext-title">{{ extCard.title }}</span>
          <span v-if="extCard.badge" class="ub-ext-badge">{{ extCard.badge }}</span>
          <span v-if="extCard.moreText" class="ub-ext-more">
            <span>{{ extCard.moreText }}</span>
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" />
            </svg>
          </span>
        </div>
        <div v-if="extCard.subtitle" class="ub-ext-sub" :title="extCard.subtitle">{{ extCard.subtitle }}</div>
      </div>
    </button>
  </section>
</template>

<script setup>
import { computed, onActivated, onBeforeUnmount, onDeactivated, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import Cookies from 'js-cookie';
import { Star, Clock, Present, Service } from '@element-plus/icons-vue';
import storage from '@/plugins/storage';
import { cartCount } from '@/api/cart';
import { memberCouponList } from '@/api/member';
import { getOrderList } from '@/api/order';
import { logout } from '@/api/account';
import { useAppStore } from '@/stores/app';
import { navigateDecorateLink } from '../decorateLink';
import {
  resolveMetrics,
  resolveMetricUrl,
  resolveServices,
  resolveExtCard,
  resolveButtonStyles,
  resolveRootStyle
} from './userBenefitsOptions';

const router = useRouter();
const appStore = useAppStore();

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

const userInfo = ref({});
const isLoggedIn = ref(false);

/** 读取现有登录缓存；缺少令牌时按游客展示，损坏的资料缓存不阻断首页。 */
function syncLoginState() {
  isLoggedIn.value = Boolean(storage.getItem('accessToken'));
  userInfo.value = {};
  if (!isLoggedIn.value) return;
  try {
    const cached = JSON.parse(storage.getItem('userInfo') || '{}');
    userInfo.value = cached && typeof cached === 'object' ? cached : {};
  } catch {
    userInfo.value = {};
  }
}

syncLoginState();

const visibleMetrics = computed(() => resolveMetrics(props.options).filter(item => item.enabled));
const services = computed(() => resolveServices(props.options));
const extCard = computed(() => resolveExtCard(props.options));
const buttonStyles = computed(() => resolveButtonStyles(props.options));
const rootStyle = computed(() => resolveRootStyle(props.componentStyle, props.rowStyle));

// 购物车沿用顶部购物车的有效 SKU 种数；优惠券统计未使用张数，订单统计全部订单。
const metrics = reactive({
  cart: { status: 'idle', value: 0 },
  coupon: { status: 'idle', value: 0 },
  order: { status: 'idle', value: 0 }
});
let metricRequestId = 0;
let metricsLoading = false;
const hasMetricError = computed(() => visibleMetrics.value.some(item => metrics[item.key].status === 'error'));

/**
 * 指标展示值：游客显示 0；已登录时区分加载、失败和真实的零值，购物车随公共状态更新
 * @param {string} key 指标类型（cart/coupon/order）
 * @returns {number|string} 展示文本
 */
function metricText(key) {
  if (!isLoggedIn.value) return 0;
  const metric = metrics[key];
  if (metric.status === 'loading' || metric.status === 'idle') return '…';
  if (metric.status === 'error') return '—';
  return key === 'cart' ? appStore.cartNum : metric.value;
}

/** 并行读取已启用指标的汇总；失败独立展示，离开页面后忽略旧请求，重入首页时刷新数量。 */
async function loadMetrics() {
  if (metricsLoading) return;
  syncLoginState();
  const requestId = ++metricRequestId;
  if (!isLoggedIn.value) {
    Object.values(metrics).forEach(item => { item.status = 'idle'; item.value = 0; });
    return;
  }
  metricsLoading = true;
  const page = { pageNumber: 1, pageSize: 1 };
  const fetchers = {
    cart: () => cartCount(),
    coupon: () => memberCouponList({ ...page, memberCouponStatus: 'NEW' }),
    order: () => getOrderList({ ...page, tag: 'ALL' })
  };
  await Promise.all(visibleMetrics.value.map(async ({ key }) => {
    metrics[key].status = 'loading';
    try {
      const response = await fetchers[key]();
      const raw = key === 'cart' ? response?.result : response?.result?.total;
      const count = Number(raw);
      if (!response?.success || raw == null || !Number.isSafeInteger(count) || count < 0) {
        throw new Error('无效的数量响应');
      }
      if (requestId !== metricRequestId) return;
      metrics[key].value = count;
      metrics[key].status = 'ready';
      if (key === 'cart') {
        appStore.setCartNum(count);
        storage.setItem('cartNum', count);
      }
    } catch {
      if (requestId === metricRequestId) metrics[key].status = 'error';
    }
  }));
  if (requestId === metricRequestId) metricsLoading = false;
}

/** 使离开首页前的异步响应失效，避免覆盖下一次进入后的数据。 */
function invalidateMetrics() {
  metricRequestId += 1;
  metricsLoading = false;
}

onMounted(loadMetrics);
onActivated(loadMetrics);
onDeactivated(invalidateMetrics);
onBeforeUnmount(invalidateMetrics);

const displayAvatar = computed(() => isLoggedIn.value
  ? userInfo.value.face
  : props.options.avatar);
const welcomeText = computed(() => isLoggedIn.value
  ? `你好，${userInfo.value.nickName || userInfo.value.username || '会员'}`
  : (props.options.welcomeText || '欢迎来到商城'));
const subtitle = computed(() => isLoggedIn.value
  ? '查看我的订单与专属权益'
  : (props.options.subtitle || '登录后查看专属权益'));

/**
 * 按装修链接跳转，空链接不处理
 * @param {string} url 站内路由或 http(s) 外链
 */
function handleNavigate(url) {
  if (!url) return;
  navigateDecorateLink(router, url);
}

/**
 * 退出登录：与装修顶部栏 TopBar 保持一致，无论接口成功与否都清理本地登录缓存并刷新页面，
 * 避免服务端令牌已失效时前端仍停留在登录态
 */
function handleLogout() {
  logout().finally(() => {
    storage.removeItem('userInfo');
    storage.removeItem('accessToken');
    storage.removeItem('refreshToken');
    storage.removeItem('cartNum');
    Cookies.remove('userInfo');
    Cookies.remove('accessToken');
    window.location.reload();
  });
}

const iconMap = { Star, Clock, Present, Service };

/**
 * 获取服务入口图标组件
 * @param {string} iconName 图标名（Star/Clock/Present/Service）
 * @returns {Object} 图标组件，未知名称回退客服图标
 */
function getServiceIcon(iconName) {
  return iconMap[iconName] || Service;
}
</script>

<style lang="scss" scoped>
/* 与管理端 TplUserBenefits.vue 样式保持一致，修改时同步两端 */
.user-benefits {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border: 1px solid #e2e8f0;
  padding-bottom: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  user-select: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  a,
  button {
    font: inherit;
    text-decoration: none;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid #409eff;
      outline-offset: 2px;
    }
  }

  .ub-header {
    flex-shrink: 0;
    padding: 14px 12px 12px;
    background: linear-gradient(180deg, #eff6ff 0%, #f8fbff 60%, rgba(255, 255, 255, 0) 100%);
  }

  .ub-user {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .ub-avatar {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
    border: 2px solid #ffffff;
    box-shadow: 0 3px 10px rgba(64, 158, 255, 0.18);
    background: #e2e8f0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .ub-avatar-placeholder {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ub-greeting {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }

  .ub-badge {
    padding: 0 8px;
    background: #dbeafe;
    color: #2563eb;
    font-size: 11px;
    font-weight: 600;
    border-radius: 10px;
    line-height: 18px;
  }

  .ub-welcome,
  .ub-sub {
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.3;
  }

  .ub-welcome {
    font-size: 14px;
    font-weight: 600;
    color: #0f172a;
  }

  .ub-sub {
    font-size: 12px;
    color: #64748b;
  }

  .ub-actions {
    display: flex;
    gap: 8px;
    margin-top: 12px;
  }

  .ub-btn {
    flex: 1;
    min-width: 0;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    border-radius: 16px;
    box-sizing: border-box;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    transition: opacity 0.15s ease;

    &:hover {
      opacity: 0.88;
    }
  }

  .ub-metrics {
    flex-shrink: 0;
    display: flex;
    gap: 6px;
    margin: 0 12px;
  }

  .ub-metric {
    flex: 1;
    min-width: 0;
    padding: 8px 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 1px solid transparent;
    border-radius: 8px;
    box-sizing: border-box;
  }

  .ub-metric-val {
    font-size: 17px;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
    transition: color 0.15s ease;
  }

  .ub-metric-label {
    max-width: 100%;
    margin-top: 2px;
    font-size: 12px;
    color: #64748b;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ub-metric:hover .ub-metric-val {
    color: #409eff;
  }

  .ub-services {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: minmax(0, 1fr);
    gap: 8px;
    padding: 10px 12px 0;
    margin-bottom: 10px;
    overflow: hidden;
  }

  .ub-service {
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 4px 6px;
    border-radius: 8px;
    background: #f8fafc;
    border: 1px solid transparent;
    color: #334155;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

    &:hover {
      background: #eff6ff;
      border-color: #bfdbfe;
      color: #409eff;
    }
  }

  .ub-service-icon {
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #eff6ff;
    color: #409eff;
    font-size: 15px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ub-service-name {
    font-size: 12px;
    font-weight: 500;
    line-height: 1.2;
  }

  .ub-retry {
    flex-shrink: 0;
    margin: 4px 12px 0;
    border: 0;
    background: transparent;
    color: #409eff;
    font-size: 11px;
    cursor: pointer;
  }

  .ub-empty {
    margin: 10px 12px 0;
    padding: 10px;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    color: #64748b;
    font-size: 12px;
    text-align: center;
  }

  .ub-ext {
    flex-shrink: 0;
    width: calc(100% - 24px);
    margin: auto 12px 0;
    padding: 8px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    border: 0;
    border-radius: 8px;
    color: #0f172a;
    text-align: left;
  }

  .ub-ext-img {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: 6px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.75);
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .ub-ext-body {
    flex: 1;
    min-width: 0;
  }

  .ub-ext-title-row {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .ub-ext-title {
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ub-ext-badge {
    flex-shrink: 0;
    padding: 0 6px;
    border-radius: 8px;
    background: #ef4444;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
  }

  .ub-ext-sub {
    margin-top: 2px;
    font-size: 11px;
    color: #64748b;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ub-ext-more {
    margin-left: auto;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-size: 11px;
    color: #64748b;
  }
}

@media (prefers-reduced-motion: reduce) {
  .user-benefits {
    .ub-btn,
    .ub-metric-val,
    .ub-service {
      transition: none;
    }
  }
}
</style>
