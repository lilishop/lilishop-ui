<!--
  兼容转发层：公共实现已下沉至 @lilishop/shared/components/ListActionBar.vue
  保留 manager 原路径与插槽签名，避免存量百余个页面修改导入路径。
-->
<template>
  <ListActionBar>
    <slot />
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </ListActionBar>
</template>

<script setup>
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
</script>
