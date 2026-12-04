<template>
  <!-- 自由布局（买家端）：与管理端 TplFreeLayout 同构，按设计稿宽度（默认 1226px）等比缩放渲染；无元素且无背景时不渲染 -->
  <div v-if="hasContent" class="decor-free-layout">
    <div ref="frameRef" class="free-layout-frame" :style="frameStyle">
      <div class="free-layout-canvas" :style="canvasStyle">
        <component
          :is="el.link ? 'button' : 'div'"
          v-for="el in layout.elements"
          :key="el.key"
          :type="el.link ? 'button' : undefined"
          :aria-label="el.link ? (el.content || '查看详情') : undefined"
          class="free-layout-element"
          :class="[`is-${el.type}`, { 'is-clickable': Boolean(el.link) }]"
          :style="buildFreeLayoutElementStyle(el)"
          @click="el.link && handleElementClick(el)"
        >
          <div class="free-layout-element__content" :style="buildFreeLayoutContentStyle(el)">
            <img
              v-if="el.type === 'image' && el.src"
              :src="el.src"
              loading="lazy"
              decoding="async"
              alt=""
              class="free-layout-element__img"
              :style="{ objectFit: el.fit }"
            />
            <div v-else-if="el.type === 'line'" :style="buildFreeLayoutLineStyle(el)"></div>
            <span v-else-if="isTextType(el.type)">{{ el.content }}</span>
          </div>
        </component>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * 自由布局（买家端渲染）：共用 shared/free-layout/free-layout-core.js 规范化与样式计算，
 * 兼容旧版 left/top/width/height/text 字段；外层格子已处理 componentStyle 的内边距/圆角/背景，此处不再重复套用。
 * @author Bulbasaur
 * @since 2026-12-02
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { navigateDecorateLink } from '../decorateLink.js';
import {
  FREE_LAYOUT_TEXT_TYPES,
  normalizeFreeLayoutOptions,
  hasFreeLayoutContent,
  buildFreeLayoutFrameStyle,
  buildFreeLayoutCanvasStyle,
  buildFreeLayoutElementStyle,
  buildFreeLayoutContentStyle,
  buildFreeLayoutLineStyle
} from '../../../../../shared/free-layout/free-layout-core.js';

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

const router = useRouter();
const frameRef = ref(null);
const scale = ref(1);
let resizeObserver = null;

const layout = computed(() => normalizeFreeLayoutOptions(props.options));
const hasContent = computed(() => hasFreeLayoutContent(layout.value));
const frameStyle = computed(() => buildFreeLayoutFrameStyle(layout.value));
const canvasStyle = computed(() => buildFreeLayoutCanvasStyle(layout.value, scale.value));

onMounted(() => {
  updateScale();
  if (typeof ResizeObserver !== 'undefined' && frameRef.value) {
    resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(frameRef.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
});

/**
 * 按容器实际宽度与设计稿宽度（默认 1226px）之比计算缩放比例
 */
function updateScale() {
  const width = frameRef.value?.clientWidth || 0;
  if (width > 0) scale.value = width / layout.value.designWidth;
}

/**
 * 判断元素类型是否承载文字内容（text / button / icon）
 * @param {string} type 元素类型
 * @returns {boolean} 是否文字类元素
 */
function isTextType(type) {
  return FREE_LAYOUT_TEXT_TYPES.includes(type);
}

/**
 * 点击配置了链接的元素时按装修链接规则跳转，空链接不跳转
 * @param {Object} el 规范化后的元素
 */
function handleElementClick(el) {
  if (!el?.link) return;
  navigateDecorateLink(router, el.link, '');
}
</script>

<style lang="scss" scoped>
.decor-free-layout {
  position: relative;
  width: 100%;
}

.free-layout-element.is-clickable {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: inherit;

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
  }
}

.free-layout-element__img {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
