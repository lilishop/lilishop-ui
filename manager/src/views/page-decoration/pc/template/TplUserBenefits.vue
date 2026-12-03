<template>
  <!-- 用户权益编辑器预览：结构与样式与买家端 UserBenefits.vue 保持一致，预览固定展示游客态，指标数量显示 0 -->
  <div class="user-benefits" :style="rootStyle">
    <!-- 1. 会员信息与登录/注册按钮 -->
    <div class="ub-header">
      <div class="ub-user">
        <div class="ub-avatar">
          <img v-if="options.avatar" :src="options.avatar" alt="用户头像" />
          <div v-else class="ub-avatar-placeholder">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="#ffffff">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        </div>
        <div class="ub-greeting">
          <div class="ub-badge">{{ options.badgeText || '请登录' }}</div>
          <div class="ub-welcome" :title="options.welcomeText || '欢迎来到商城'">{{ options.welcomeText || '欢迎来到商城' }}</div>
          <div class="ub-sub" :title="options.subtitle || '登录后查看专属权益'">{{ options.subtitle || '登录后查看专属权益' }}</div>
        </div>
      </div>
      <div class="ub-actions">
        <a href="javascript:;" class="ub-btn" :style="buttonStyles.primary">{{ options.loginText || '登录' }}</a>
        <a href="javascript:;" class="ub-btn" :style="buttonStyles.secondary">{{ options.registerText || '注册' }}</a>
      </div>
    </div>

    <!-- 2. 权益指标（按 metrics 顺序） -->
    <div v-if="visibleMetrics.length" class="ub-metrics">
      <a
        v-for="metric in visibleMetrics"
        :key="metric.key"
        href="javascript:;"
        class="ub-metric"
        :style="{ backgroundColor: metric.bgColor, borderColor: metric.borderColor }"
      >
        <div class="ub-metric-val">0</div>
        <div class="ub-metric-label">{{ metric.label }}</div>
      </a>
    </div>
    <div v-else class="ub-empty">请在右侧开启或添加权益指标</div>

    <!-- 3. 服务入口（2 列宫格） -->
    <div v-if="services.length" class="ub-services">
      <a v-for="(srv, sIdx) in services" :key="sIdx" href="javascript:;" class="ub-service">
        <span class="ub-service-icon">
          <el-icon><component :is="getServiceIcon(srv.icon)" /></el-icon>
        </span>
        <span class="ub-service-name">{{ srv.name }}</span>
      </a>
    </div>
    <div v-else class="ub-empty">请在右侧添加服务入口</div>

    <!-- 4. 底部扩展卡片 -->
    <a v-if="extCard.enabled" href="javascript:;" class="ub-ext" :style="{ backgroundColor: extCard.bgColor }">
      <div v-if="extCard.image" class="ub-ext-img">
        <img :src="extCard.image" alt="" />
      </div>
      <div class="ub-ext-body">
        <div class="ub-ext-title-row">
          <span class="ub-ext-title">{{ extCard.title }}</span>
          <span v-if="extCard.badge" class="ub-ext-badge">{{ extCard.badge }}</span>
          <span v-if="extCard.moreText" class="ub-ext-more">
            <span>{{ extCard.moreText }}</span>
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
              <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" />
            </svg>
          </span>
        </div>
        <div v-if="extCard.subtitle" class="ub-ext-sub" :title="extCard.subtitle">{{ extCard.subtitle }}</div>
      </div>
    </a>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Star, Clock, Present, Service } from '@element-plus/icons-vue';
import {
  resolveMetrics,
  resolveServices,
  resolveExtCard,
  resolveButtonStyles,
  resolveRootStyle
} from './userBenefitsOptions';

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

const iconMap = { Star, Clock, Present, Service };

/**
 * 获取服务入口图标组件
 * @param {string} iconName 图标名（Star/Clock/Present/Service）
 * @returns {Object} 图标组件，未知名称回退客服图标
 */
function getServiceIcon(iconName) {
  return iconMap[iconName] || Service;
}

const visibleMetrics = computed(() => resolveMetrics(props.options).filter(item => item.enabled));
const services = computed(() => resolveServices(props.options));
const extCard = computed(() => resolveExtCard(props.options));
const buttonStyles = computed(() => resolveButtonStyles(props.options));
const rootStyle = computed(() => resolveRootStyle(props.componentStyle, props.rowStyle));
</script>

<style lang="scss" scoped>
/* 与买家端 UserBenefits.vue 样式保持一致，修改时同步两端 */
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

  a {
    text-decoration: none;
    cursor: pointer;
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
    transition: all 0.15s ease;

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

  .ub-empty {
    margin: 10px 12px 0;
    padding: 10px;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    color: #94a3b8;
    font-size: 12px;
    text-align: center;
  }

  .ub-ext {
    flex-shrink: 0;
    margin: auto 12px 0;
    padding: 8px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 8px;
    color: #0f172a;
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
    color: #94a3b8;
  }
}
</style>
