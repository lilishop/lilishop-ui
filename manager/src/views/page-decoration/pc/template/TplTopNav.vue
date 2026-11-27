<!--
  顶部导航装修预览，复用两端公共展示组件。
  @author Bulbasaur
  @since 2026-11-27
-->
<template>
  <TopNavigation :options="options" :component-style="componentStyle" preview />
</template>
<script setup>
import TopNavigation from '../../../../../../shared/TopNavigation.vue';
defineProps({ options: { type: Object, default: () => ({}) }, componentStyle: { type: Object, default: () => ({}) } });
</script>
