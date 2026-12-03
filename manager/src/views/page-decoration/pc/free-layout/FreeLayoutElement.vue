<template>
  <div class="free-layout-element" :class="`is-${element.type}`" :style="boxStyle" draggable="false">
    <div class="free-layout-element__content" :style="contentStyle">
      <img
        v-if="element.type === 'image' && element.src"
        :src="element.src"
        alt=""
        draggable="false"
        class="free-layout-element__img"
        :style="{ objectFit: element.fit }"
      />
      <div v-else-if="element.type === 'image'" class="free-layout-element__img-empty">图片</div>
      <div v-else-if="element.type === 'line'" :style="lineStyle"></div>
      <span v-else-if="isText">{{ element.content }}</span>
    </div>
    <slot />
  </div>
</template>

<script setup>
/**
 * 管理端自由布局单个元素渲染组件：与买家端 FreeLayoutElement.vue 同构，样式全部来自
 * shared/free-layout/free-layout-core.js；默认插槽用于编辑器叠加选中框与缩放手柄。
 * @author Bulbasaur
 * @since 2026-12-02
 */
import { computed } from 'vue';
import {
  FREE_LAYOUT_TEXT_TYPES,
  buildFreeLayoutElementStyle,
  buildFreeLayoutContentStyle,
  buildFreeLayoutLineStyle
} from '../../../../../../shared/free-layout/free-layout-core.js';

const props = defineProps({
  /** 已规范化的元素（normalizeFreeLayoutElement 的返回值） */
  element: {
    type: Object,
    required: true
  }
});

const boxStyle = computed(() => buildFreeLayoutElementStyle(props.element));
const contentStyle = computed(() => buildFreeLayoutContentStyle(props.element));
const lineStyle = computed(() => buildFreeLayoutLineStyle(props.element));
const isText = computed(() => FREE_LAYOUT_TEXT_TYPES.includes(props.element.type));
</script>

<style lang="scss" scoped>
.free-layout-element__img {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.free-layout-element__img-empty {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
  color: #94a3b8;
  font-size: 14px;
}
</style>
