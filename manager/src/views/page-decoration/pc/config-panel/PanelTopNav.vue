<!--
  顶部导航业务配置，复用类目导航的链接选择、排序和增删能力。
  @author Bulbasaur
  @since 2026-11-27
-->
<template>
  <PanelCategoryNav :component="component" :options="options" top-navigation />
</template>
<script setup>
import PanelCategoryNav from './PanelCategoryNav.vue';
defineProps({ component: { type: Object, required: true }, options: { type: Object, required: true } });
</script>
