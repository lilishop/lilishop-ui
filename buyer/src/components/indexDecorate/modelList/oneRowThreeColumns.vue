<template>
    <section class="line flex flex-a-c flex-j-sb">
        <button
          type="button"
          class="column hover-pointer"
          :aria-label="item.title || `专题推荐 ${index + 1}`"
          v-for="(item, index) in data.options.list"
          :key="index"
          @click="linkTo(item.url)"
        >
          <img :src="item.img" loading="lazy" decoding="async" class="three-column-img" alt="" />
        </button>
    </section>
</template>

<script setup>
defineOptions({ name: "oneRowThreeColumns" });

defineProps({
  data: {
    type: Object,
    default: () => ({})
  }
});
</script>

<style scoped lang="scss">
.line {
  width: 100%;
}
.column {
  width: 385px;
  height: 165px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
