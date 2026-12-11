<!--
  PC 买家端统一认证页外壳组件（服务登录、注册、找回密码三页）
  采用无实物温暖品牌光影画布 + 1200px 双栏对齐容器（左品牌导语与服务承诺 / 右聚焦表单卡）+ 自然沉底页脚，
  全品类通用且集中维护表单输入态、聚焦态、错误态、浏览器选区与无障碍动效规范。

  @author Bulbasaur
  @since 2026-12-11
-->
<template>
  <div class="auth-shell" @click="emit('backdrop-click')">
    <!-- 柔和抽象建筑弧线背景层（纯几何矢量，无具体品类实物） -->
    <svg
      class="ambient-geometry"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <circle cx="220" cy="760" r="360" stroke="url(#authArcA)" stroke-width="1.2" />
      <circle cx="220" cy="760" r="240" stroke="url(#authArcB)" stroke-width="1" />
      <circle cx="1220" cy="140" r="290" stroke="url(#authArcC)" stroke-width="1" />
      <defs>
        <linearGradient id="authArcA" x1="0" y1="400" x2="560" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ff3c2a" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#ff8a5b" stop-opacity="0.02" />
        </linearGradient>
        <linearGradient id="authArcB" x1="40" y1="540" x2="420" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ff6b35" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#ff3c2a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="authArcC" x1="940" y1="0" x2="1440" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ff3c2a" stop-opacity="0.1" />
          <stop offset="100%" stop-color="#ff9f5a" stop-opacity="0" />
        </linearGradient>
      </defs>
    </svg>

    <!-- 顶部通透导航栏 -->
    <header class="auth-header">
      <div class="auth-header-inner">
        <router-link to="/" class="brand-link" aria-label="返回商城首页" @click.stop>
          <img :src="logoImg" alt="商城首页" class="brand-logo" decoding="async" />
        </router-link>
        <div class="header-right" @click.stop>
          <slot name="header-action" />
        </div>
      </div>
    </header>

    <!-- 主内容舞台：左品牌导语 + 右侧认证表单卡 -->
    <main class="auth-stage">
      <div class="auth-stage-inner">
        <section class="auth-editorial">
          <h1 class="editorial-title">{{ headline }}</h1>
          <p class="editorial-sub">{{ subtitle }}</p>
          <ul class="editorial-points">
            <li>精选好店与官方自营直购</li>
            <li>订单履约与物流节点实时可查</li>
            <li>退换退款与平台售后全程护航</li>
          </ul>
        </section>

        <section class="auth-card-wrap" @click.stop>
          <div class="auth-card">
            <slot />
          </div>
          <slot name="overlay" />
        </section>
      </div>
    </main>

    <!-- 自然流页脚 -->
    <footer class="auth-footer" @click.stop>
      <div class="auth-footer-inner">
        <nav class="footer-links" aria-label="帮助与条款">
          <router-link to="/article" class="footer-link">帮助中心</router-link>
          <router-link to="/article?id=1371779927900160000" class="footer-link">隐私政策</router-link>
          <router-link to="/article?id=1371992704333905920" class="footer-link">用户协议</router-link>
        </nav>
        <p class="footer-copy">
          Copyright © {{ year }} {{ brandTitle }} 版权所有
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from "vue";
import config from "@/config";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "AuthLayout" });

defineProps({
  /** 左侧主视觉区一级标题 */
  headline: {
    type: String,
    required: true,
  },
  /** 左侧主视觉区辅助说明 */
  subtitle: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["backdrop-click"]);

const appStore = useAppStore();
const logoImg = computed(() => appStore.logoImg);
const brandTitle = computed(() => config.title || "Lilishop");
const year = new Date().getFullYear();
</script>

<style scoped lang="scss">
.auth-shell {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  color: #14171f;
  background-color: #faf8f6;
  background-image:
    radial-gradient(64% 68% at 14% 24%, rgba(255, 60, 42, 0.11) 0%, rgba(255, 60, 42, 0) 70%),
    radial-gradient(54% 62% at 24% 88%, rgba(255, 138, 91, 0.14) 0%, rgba(255, 138, 91, 0) 68%),
    radial-gradient(48% 54% at 88% 16%, rgba(255, 92, 64, 0.08) 0%, rgba(255, 92, 64, 0) 66%),
    linear-gradient(135deg, #fffcfa 0%, #f8f5f2 52%, #f4f2f0 100%);
  caret-color: $theme_color;

  ::selection {
    background: rgba(255, 60, 42, 0.16);
    color: #14171f;
  }
}

.ambient-geometry {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.auth-header {
  position: relative;
  z-index: 2;
  flex: none;
}

.auth-header-inner {
  width: 1200px;
  max-width: calc(100% - 48px);
  height: 76px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  border-radius: 6px;
  transition: opacity 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 3px;
  }
}

.brand-logo {
  height: 38px;
  width: auto;
  display: block;
}

.header-right {
  font-size: 14px;
  line-height: 20px;
  color: #4b515e;

  :deep(a) {
    color: #14171f;
    font-weight: 500;
    text-decoration: none;
    text-underline-offset: 3px;
    transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover {
      color: $theme_color;
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 3px;
      border-radius: 3px;
    }
  }
}

.auth-stage {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  align-items: center;
  padding: 24px 0 40px;
}

.auth-stage-inner {
  width: 1200px;
  max-width: calc(100% - 48px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 56px;
}

.auth-editorial {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.editorial-title {
  margin: 0;
  font-size: clamp(2.25rem, 3.4vw, 3rem);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.03em;
  color: #14171f;
  max-width: 14em;
}

.editorial-sub {
  margin: 16px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: #4b515e;
  max-width: 440px;
  text-wrap: pretty;
}

.editorial-points {
  list-style: none;
  margin: 36px 0 0;
  padding: 28px 0 0;
  border-top: 1px solid rgba(20, 23, 31, 0.08);
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  li {
    position: relative;
    padding-left: 16px;
    font-size: 15px;
    line-height: 1.55;
    color: #2c313c;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 9px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: $theme_color;
      opacity: 0.85;
    }
  }
}

.auth-card-wrap {
  position: relative;
  width: 424px;
  max-width: 100%;
  flex: none;
  display: flex;
  align-items: center;
}

.auth-card {
  width: 100%;
  box-sizing: border-box;
  padding: 36px 36px 30px;
  background: #ffffff;
  border-radius: 14px;
  box-shadow:
    0 24px 60px rgba(45, 22, 18, 0.08),
    0 2px 10px rgba(20, 23, 31, 0.04);

  /* 统一表单尺寸、聚焦态与报错态 */
  :deep(.el-form-item) {
    margin-bottom: 20px;
  }

  :deep(.el-form-item__error) {
    padding-top: 4px;
    font-size: 13px;
    line-height: 18px;
  }

  :deep(.el-input__wrapper) {
    height: 46px;
    padding: 0 14px;
    border-radius: 8px;
    background: #fafafa;
    box-shadow: 0 0 0 1px #dcdfe6 inset;
    transition:
      box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1),
      background-color 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover {
      box-shadow: 0 0 0 1px #b8bec8 inset;
    }

    &.is-focus {
      background: #ffffff;
      box-shadow: 0 0 0 1.5px #14171f inset;
    }
  }

  :deep(.el-form-item.is-error .el-input__wrapper) {
    background: #ffffff;
    box-shadow: 0 0 0 1.5px #f56c6c inset;
  }

  :deep(.el-input__inner) {
    height: 44px;
    font-size: 15px;
    color: #14171f;

    &::placeholder {
      color: #6b7280;
    }
  }

  :deep(.el-input-group) {
    display: flex;
    align-items: stretch;
    border-radius: 8px;
    background: #fafafa;
    box-shadow: 0 0 0 1px #dcdfe6 inset;
    transition:
      box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1),
      background-color 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover {
      box-shadow: 0 0 0 1px #b8bec8 inset;
    }

    &:focus-within {
      background: #ffffff;
      box-shadow: 0 0 0 1.5px #14171f inset;
    }
  }

  :deep(.el-form-item.is-error .el-input-group) {
    background: #ffffff;
    box-shadow: 0 0 0 1.5px #f56c6c inset;
  }

  :deep(.el-input-group--append .el-input__wrapper) {
    background: transparent;
    box-shadow: none !important;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  :deep(.el-input-group__append) {
    padding: 0 4px 0 0;
    background: transparent;
    box-shadow: none;
  }

  :deep(.el-input-group__append .el-button) {
    height: 46px;
    margin: 0;
    padding: 0 16px;
    border: 0;
    background: transparent;
    color: $theme_color;
    font-size: 14px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    transition: opacity 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover:not(:disabled) {
      opacity: 0.78;
    }

    &:disabled {
      color: #6b7280;
    }
  }

  :deep(.auth-primary-btn) {
    width: 100%;
    height: 46px;
    border: 0;
    border-radius: 8px;
    background: $theme_color;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.02em;
    transition:
      opacity 180ms cubic-bezier(0.22, 1, 0.36, 1),
      transform 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover:not(:disabled) {
      opacity: 0.92;
    }

    &:active:not(:disabled) {
      transform: translateY(1px);
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.auth-footer {
  position: relative;
  z-index: 2;
  flex: none;
  padding: 18px 0 24px;
}

.auth-footer-inner {
  width: 1200px;
  max-width: calc(100% - 48px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 13px;
  line-height: 20px;
  color: #5c6370;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.footer-link {
  color: #5c6370;
  text-decoration: none;
  text-underline-offset: 3px;
  transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    color: #14171f;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.footer-copy {
  margin: 0;
  color: #5c6370;
}

@media (max-width: 960px) {
  .auth-stage-inner {
    flex-direction: column;
    align-items: center;
    gap: 28px;
  }

  .auth-editorial {
    width: 100%;
    max-width: 424px;
  }

  .editorial-title {
    font-size: 28px;
  }

  .editorial-points {
    display: none;
  }

  .auth-footer-inner {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
  }
}

@media (max-width: 520px) {
  .auth-header-inner,
  .auth-stage-inner,
  .auth-footer-inner {
    max-width: calc(100% - 32px);
  }

  .auth-card {
    padding: 28px 22px 24px;
    border-radius: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .auth-shell *,
  .auth-shell *::before,
  .auth-shell *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
</style>
