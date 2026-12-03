<template>
  <div
    class="tpl-line"
    :style="{
      background: lineBg,
      padding: `0 ${px(res.paddingX ?? 0)}`,
      marginBottom: px(res.pageGap ?? 0),
    }"
  >
    <div
      class="tpl-line-bar"
      :style="{
        borderTop: `${Math.max(1, (Number(res.lineHeight ?? 1) || 1) / 2)}px ${res.lineStyle ?? 'dashed'} ${res.lineColor ?? '#979797'}`,
      }"
    ></div>
  </div>
</template>

<script>
const px = (v) => `${(Number(v) || 0) / 2}px`;

export default {
  name: "tpl_line",
  props: {
    res: { type: Object, default: () => ({}) },
  },
  methods: {
    px,
  },
  computed: {
    lineBg() {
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
.tpl-line {
  min-height: 24px;
  display: flex;
  align-items: center;
  box-sizing: border-box;
}
.tpl-line-bar {
  width: 100%;
}
</style>
