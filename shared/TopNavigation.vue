<!--
  PC 顶部导航公共展示：装修预览与买家端共用排版，预览不触发跳转。
  @author Bulbasaur
  @since 2026-11-27
-->
<template>
  <nav v-if="items.length || preview" class="top-navigation" :style="navStyle" aria-label="顶部导航">
    <ul v-if="items.length" class="navigation-items">
      <li v-for="(item, index) in items" :key="index">
        <span v-if="preview || !item.target" class="navigation-link" :class="{ 'is-disabled': !item.target }">
          <img v-if="item.img" :src="item.img" alt="" class="navigation-icon" />{{ item.title }}
        </span>
        <a v-else-if="item.target.external" class="navigation-link" :href="item.target.url"
          :aria-label="item.newWindow ? `${item.title}（新窗口打开）` : undefined"
          :target="item.newWindow ? '_blank' : undefined" :rel="item.newWindow ? 'noopener noreferrer' : undefined">
          <img v-if="item.img" :src="item.img" alt="" class="navigation-icon" />{{ item.title }}
        </a>
        <router-link v-else :to="item.target.url" custom v-slot="{ href, navigate }">
          <a :href="href" class="navigation-link" :class="{ 'is-current': currentIndex === index }"
            :aria-current="currentIndex === index ? 'page' : undefined" :target="item.newWindow ? '_blank' : undefined"
            :aria-label="item.newWindow ? `${item.title}（新窗口打开）` : undefined"
            :rel="item.newWindow ? 'noopener noreferrer' : undefined" @click="navigate">
            <img v-if="item.img" :src="item.img" alt="" class="navigation-icon" />{{ item.title }}
          </a>
        </router-link>
      </li>
    </ul>
    <span v-if="preview && !items.length" class="empty-navigation">请在业务配置中添加并显示导航项</span>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { navigationTarget, activeNavigationIndex, navigationSize, visibleNavigationItems } from './top-navigation';

const props = defineProps({
  options: { type: Object, default: () => ({}) },
  componentStyle: { type: Object, default: () => ({}) },
  preview: { type: Boolean, default: false }
});
const route = useRoute();
const router = useRouter();
// 链接只在配置变化时解析；路由变化仅重新计算选中项，装修预览不解析买家路由。
const items = computed(() => visibleNavigationItems(props.options.navItems).map(item => {
  const target = navigationTarget(item.url);
  return {
    ...item,
    target,
    resolved: !props.preview && target && !target.external ? router.resolve(target.url) : null
  };
}));
const currentIndex = computed(() => activeNavigationIndex(items.value.map(item => item.resolved), route));
const navStyle = computed(() => {
  const h = `${navigationSize(props.options.height, 48, 40, 96)}px`;
  return {
    '--nav-color': props.options.textColor || '#334155',
    '--nav-active': props.options.activeColor || '#2563eb',
    '--nav-gap': `${navigationSize(props.options.gap, 32, 8, 80)}px`,
    fontSize: `${navigationSize(props.options.fontSize, 16, 12, 24)}px`,
    height: h,
    // 防止外层 column flex（flex: 1 / flex-basis: 0%）把导航高度压缩成内容高度
    minHeight: h,
    backgroundColor: props.componentStyle.backgroundColor || '#ffffff'
  };
});

</script>

<style scoped>
.top-navigation { width: 100%; min-width: 0; display: flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--nav-color); border-top: 1px solid #ece7de; border-bottom: 1px solid #e7e2d8; }
.navigation-items { display: flex; align-items: center; gap: var(--nav-gap); width: 100%; max-width: 1400px; height: 100%; min-width: 0; margin: 0 auto; padding: 4px 0; box-sizing: border-box; overflow-x: auto; list-style: none; scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent; }
.navigation-items li { flex: 0 0 auto; height: 100%; }
.navigation-link { display: inline-flex; align-items: center; gap: 6px; height: 100%; box-sizing: border-box; color: var(--nav-color); font: inherit; line-height: 1.25; font-weight: 500; text-decoration: none; white-space: nowrap; }
.navigation-icon { width: 20px; height: 20px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
a.navigation-link:hover, .navigation-link.is-current { color: var(--nav-active); }
.navigation-link.is-current { font-weight: 700; }
a.navigation-link:focus-visible { outline: 2px solid var(--nav-active); outline-offset: 2px; border-radius: 2px; }
.is-disabled { cursor: default; }
.empty-navigation { padding: 0 16px; color: #475569; font-size: 13px; white-space: nowrap; }
</style>
