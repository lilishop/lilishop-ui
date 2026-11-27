<!--
  PC 买家端顶部导航，展示配置并处理站内外跳转及当前页面高亮。
  @author Bulbasaur
  @since 2026-11-27
-->
<template>
  <TopNavigation :options="options" :component-style="componentStyle" />
</template>
<script setup>
import TopNavigation from '../../../../../shared/TopNavigation.vue';
defineProps({ options: { type: Object, default: () => ({}) }, componentStyle: { type: Object, default: () => ({}) } });
</script>
