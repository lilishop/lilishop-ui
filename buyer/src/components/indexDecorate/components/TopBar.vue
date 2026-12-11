<template>
  <header class="decor-top-bar" :style="customStyle">
    <nav class="top-bar-inner" aria-label="顶部快捷导航">
      <div class="bar-left">
        <span class="welcome-txt">{{ options.welcomeText || '欢迎来到商城' }}</span>
        <span class="auth-links" v-if="!username">
          <button type="button" class="auth-item" @click="handleLink(options.loginUrl, '/login')">
            [{{ options.loginText || '登录' }}]
          </button>
          <button type="button" class="auth-item" @click="handleLink(options.registerUrl, '/signUp')">
            [{{ options.registerText || '免费注册' }}]
          </button>
        </span>
        <span class="auth-links user-logged" v-else>
          <button type="button" class="user-name" @click="handleLink(options.userCenterUrl, '/home/MyOrder')">
            欢迎，{{ username }}
          </button>
          <span class="sep" aria-hidden="true">|</span>
          <button type="button" class="auth-item" @click="handleLogout">{{ options.logoutText || '退出' }}</button>
        </span>
      </div>

      <div class="bar-right">
        <button
          v-for="(menu, idx) in (options.rightMenus || defaultMenus)"
          :key="idx"
          type="button"
          class="bar-link"
          @click="handleLink(menu.url, '/')"
        >
          {{ menu.title }}
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { navigateDecorateLink } from '../decorateLink.js';
import Cookies from 'js-cookie';
import storage from '@/plugins/storage';
import { logout } from '@/api/account';

const router = useRouter();

/**
 * 快捷栏链接统一走 decorateLink，支持站内路由与外链新窗口打开
 * @param {string} url 目标链接
 * @param {string} fallback 兜底地址
 */
function handleLink(url, fallback = '/') {
  navigateDecorateLink(router, url, fallback);
}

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

const defaultMenus = [
  { title: '个人中心', url: '/home' },
  { title: '我的订单', url: '/home/MyOrder' },
  { title: '领券中心', url: '/coupon' },
  { title: '消息通知', url: '/home/MsgList' }
];

const username = computed(() => {
  const userInfo = Cookies.get('userInfo');
  if (userInfo) {
    try {
      const u = JSON.parse(userInfo);
      return u.nickName || u.username || '';
    } catch (e) {
      return '';
    }
  }
  return '';
});

function clearLocalAuth() {
  storage.removeItem('userInfo');
  storage.removeItem('accessToken');
  storage.removeItem('refreshToken');
  storage.removeItem('cartNum');
  Cookies.remove('userInfo');
  Cookies.remove('accessToken');
  window.location.reload();
}

function handleLogout() {
  logout().finally(() => {
    clearLocalAuth();
  });
}

const customStyle = computed(() => {
  const s = props.componentStyle || {};
  const opt = props.options || {};
  const textColor = opt.textColor || s.textColor || '#4b5563';
  const fontSize = opt.fontSize ? `${opt.fontSize}px` : '12px';

  return {
    backgroundColor: s.backgroundColor || '#f7f8fa',
    color: textColor,
    fontSize: fontSize,
    height: `${s.height || 40}px`,
    lineHeight: `${s.height || 40}px`
  };
});
</script>

<style lang="scss" scoped>
.decor-top-bar {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  font-size: 12px;
  overflow: hidden;
  background-color: #f7f8fa;
  border-bottom: 1px solid #eef0f3;

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .top-bar-inner {
    width: 1200px;
    max-width: 100%;
    margin: 0 auto;
    padding: 0 10px;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;

    .bar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      white-space: nowrap;

      .welcome-txt {
        white-space: nowrap;
      }

      .auth-links {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;

        .auth-item {
          border: none;
          background: transparent;
          padding: 0;
          font: inherit;
          color: $theme_color;
          text-decoration: none;
          cursor: pointer;
          border-radius: 3px;

          &:hover {
            text-decoration: underline;
          }

          &:focus-visible {
            outline: 2px solid $theme_color;
            outline-offset: 2px;
          }
        }

        .sep {
          margin: 0 4px;
          color: #dcdfe6;
        }

        .user-name {
          border: none;
          background: transparent;
          padding: 0;
          font: inherit;
          color: #333333;
          font-weight: 500;
          text-decoration: none;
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
    }

    .bar-right {
      display: flex;
      align-items: center;
      gap: 18px;
      white-space: nowrap;

      .bar-link {
        border: none;
        background: transparent;
        padding: 0;
        font: inherit;
        color: inherit;
        text-decoration: none;
        cursor: pointer;
        border-radius: 3px;
        transition: color 0.2s;
        white-space: nowrap;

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
}

@media (prefers-reduced-motion: reduce) {
  .decor-top-bar .top-bar-inner .bar-right .bar-link {
    transition: none;
  }
}
</style>
