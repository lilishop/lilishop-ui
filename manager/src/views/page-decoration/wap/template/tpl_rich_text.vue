<template>
  <div
    class="tpl-rich-text"
    :style="{
      background: richBg,
      padding: `0 ${px(res.paddingX ?? 12)}`,
      marginBottom: px(res.pageGap ?? 0),
      borderRadius: px(res.borderRadius ?? 0),
      overflow: 'hidden',
    }"
  >
    <div v-if="hasContent" class="rich-content" v-html="res.content"></div>
    <div v-else class="rich-empty">富文本区域（点击在右侧编辑内容）</div>
  </div>
</template>

<script>
const px = (v) => `${(Number(v) || 0) / 2}px`;

export default {
  name: "tpl_rich_text",
  props: {
    res: { type: Object, default: () => ({}) },
  },
  methods: {
    px,
  },
  computed: {
    hasContent() {
      return !!(this.res && typeof this.res.content === "string" && this.res.content.trim());
    },
    richBg() {
      const res = this.res || {};
      if (res.bgColor1 !== undefined) {
        return !res.bgColor2 || res.bgColor1 === res.bgColor2
          ? res.bgColor1
          : `linear-gradient(180deg, ${res.bgColor1}, ${res.bgColor2})`;
      }
      return res.bgColor || "#FFFFFF";
    },
  },
};
</script>

<style scoped lang="scss">
.rich-content {
  :deep(img) {
    max-width: 100%;
    height: auto;
  }
}
.rich-empty {
  min-height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #909399;
}
</style>
