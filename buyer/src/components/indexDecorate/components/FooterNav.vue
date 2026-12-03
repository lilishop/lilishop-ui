<template>
  <div class="decor-footer-nav" :style="customStyle">
    <div class="footer-inner">
      <!-- 1. 服务保障条 -->
      <div class="assurance-row" v-if="options.showAssurance !== false && options.assurances?.length">
        <component
          :is="item.url ? 'a' : 'div'"
          v-for="(item, idx) in options.assurances"
          :key="idx"
          class="assurance-col"
          :class="{ 'is-link': Boolean(item.url) }"
          :href="item.url || undefined"
          @click.prevent="item.url && handleLink(item.url)"
        >
          <div class="code-badge">{{ item.code }}</div>
          <div class="text-info">
            <span class="main-t">{{ item.title }}</span>
            <span class="sub-t" v-if="item.desc">{{ item.desc }}</span>
          </div>
        </component>
      </div>

      <!-- 2. 服务指南与链接列 -->
      <div class="guides-row" v-if="options.showGuides !== false && options.guideGroups?.length">
        <div
          v-for="(group, gIdx) in options.guideGroups"
          :key="gIdx"
          class="guide-col"
        >
          <h4 class="col-title">{{ group.title }}</h4>
          <ul class="col-links">
            <li v-for="(link, lIdx) in group.links" :key="lIdx">
              <a
                :href="link.url || '/article'"
                @click.prevent="handleLink(link.url, '/article')"
              >{{ link.text }}</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- 3. 关于链接、版权与备案 -->
      <div class="copyright-row" v-if="options.showAbout !== false">
        <div class="about-links" v-if="options.aboutLinks?.length">
          <template v-for="(about, aIdx) in options.aboutLinks" :key="aIdx">
            <a
              class="about-link"
              :href="about.url || 'javascript:;'"
              @click.prevent="about.url && handleLink(about.url)"
            >{{ about.text }}</a>
            <span class="about-sep" v-if="aIdx < options.aboutLinks.length - 1">|</span>
          </template>
        </div>

        <p class="icp-text" v-if="options.icpText">
          <a
            v-if="options.icpLink"
            class="footer-link"
            :href="options.icpLink"
            @click.prevent="handleLink(options.icpLink)"
          >{{ options.icpText }}</a>
          <span v-else>{{ options.icpText }}</span>
        </p>

        <p class="copy-text">
          <a
            v-if="options.copyrightLink"
            class="footer-link"
            :href="options.copyrightLink"
            @click.prevent="handleLink(options.copyrightLink)"
          >{{ options.copyright || 'Copyright © 2026 Lilishop. All Rights Reserved.' }}</a>
          <span v-else>{{ options.copyright || 'Copyright © 2026 Lilishop. All Rights Reserved.' }}</span>
        </p>
      </div>

      <!-- 4. 资质图片区 -->
      <div class="certs-row" v-if="options.showCerts !== false && options.certs?.length">
        <component
          :is="cert.url ? 'a' : 'div'"
          v-for="(cert, cIdx) in options.certs"
          :key="cIdx"
          class="cert-chip"
          :class="{ 'is-link': Boolean(cert.url) }"
          :href="cert.url || undefined"
          @click.prevent="cert.url && handleLink(cert.url)"
        >
          <img v-if="cert.img" :src="cert.img" :alt="cert.text || ''" class="cert-img" />
          <span v-if="cert.text" class="cert-text">{{ cert.text }}</span>
        </component>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { navigateDecorateLink } from '../decorateLink.js';

const router = useRouter();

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

const customStyle = computed(() => {
  const s = props.componentStyle || {};
  const hasOuterBg = Boolean(s.backgroundColor && s.backgroundColor !== 'transparent');
  return {
    backgroundColor: hasOuterBg ? 'transparent' : '#f1f5f9'
  };
});

/**
 * 页脚链接统一走 decorateLink，支持站内路由与 http(s) 外链新窗口打开
 * @param {string} url 目标链接
 * @param {string} fallback 兜底链接
 */
function handleLink(url, fallback = '') {
  navigateDecorateLink(router, url, fallback);
}
</script>

<style lang="scss" scoped>
.decor-footer-nav {
  width: 100%;
  padding: 40px 0 30px;
  border-top: 1px solid #e2e8f0;

  .footer-inner {
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 20px;

    .assurance-row {
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding-bottom: 30px;
      border-bottom: 1px solid #e2e8f0;

      .assurance-col {
        display: flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;

        &.is-link {
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;

          &:hover {
            opacity: 0.85;
            transform: translateY(-1px);
          }
        }

        .code-badge {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid #e11d48;
          color: #e11d48;
          font-size: 20px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .text-info {
          display: flex;
          flex-direction: column;

          .main-t {
            font-size: 16px;
            font-weight: 600;
            color: #1e293b;
          }

          .sub-t {
            font-size: 13px;
            color: #94a3b8;
          }
        }
      }
    }

    .guides-row {
      display: flex;
      justify-content: space-around;
      padding: 30px 0;
      border-bottom: 1px solid #e2e8f0;

      .guide-col {
        .col-title {
          font-size: 15px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 14px;
        }

        .col-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;

          li a {
            color: #64748b;
            font-size: 13px;
            text-decoration: none;
            transition: color 0.2s;

            &:hover {
              color: #e11d48;
            }
          }
        }
      }
    }

    .copyright-row {
      text-align: center;
      padding-top: 24px;
      font-size: 12px;
      color: #94a3b8;
      line-height: 1.8;

      .about-links {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;

        .about-link {
          color: #64748b;
          text-decoration: none;

          &:hover {
            color: #e11d48;
          }
        }

        .about-sep {
          color: #cbd5e1;
        }
      }

      .footer-link {
        color: inherit;
        text-decoration: none;

        &:hover {
          color: #e11d48;
          text-decoration: underline;
        }
      }
    }

    .certs-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 12px;
      margin-top: 16px;

      .cert-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        background: #ffffff;
        color: #64748b;
        font-size: 12px;
        text-decoration: none;

        &.is-link:hover {
          border-color: #cbd5e1;
          color: #1e293b;
        }

        .cert-img {
          height: 20px;
          width: auto;
          object-fit: contain;
        }
      }
    }
  }
}
</style>
