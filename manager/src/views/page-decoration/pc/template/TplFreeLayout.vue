<template>
  <div class="tpl-free-layout">
    <div ref="frameRef" class="free-layout-frame" :style="frameStyle">
      <div class="free-layout-canvas" :style="canvasStyle" @pointerdown="handleCanvasPointerDown">
        <FreeLayoutElement
          v-for="el in layout.elements"
          :key="el.key"
          :element="el"
          class="editable-element"
          :class="{ 'is-active': el.key === activeKey }"
          @pointerdown.stop.prevent="startDrag($event, el, 'move')"
          @mousedown.stop
          @touchstart.stop
          @dragstart.prevent
        >
          <span
            v-if="el.key === activeKey"
            class="resize-handle"
            title="拖动调整大小"
            @pointerdown.stop.prevent="startDrag($event, el, 'resize')"
            @mousedown.stop
            @touchstart.stop
          ></span>
        </FreeLayoutElement>
      </div>
    </div>
    <div v-if="!layout.elements.length" class="free-layout-empty">
      从右侧添加元素或应用内置模板
    </div>
  </div>
</template>

<script setup>
/**
 * 自由布局画布预览（编辑器）：按 1226 设计宽度等比缩放渲染元素，支持鼠标拖动元素位置、
 * 拖动右下角手柄调整大小，点击选中并与配置面板共享选中状态（free-layout/selection.js）。
 * 拖拽起点阻止事件冒泡，避免触发 index.vue 中 vuedraggable 的组件拖拽排序。
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import FreeLayoutElement from '../free-layout/FreeLayoutElement.vue';
import { getSelectedElementId, setSelectedElementId } from '../free-layout/selection.js';
import { clampElementToCanvas, ensureFreeLayoutOptions } from '../free-layout/elements.js';
import {
  normalizeFreeLayoutOptions,
  buildFreeLayoutFrameStyle,
  buildFreeLayoutCanvasStyle
} from '../../../../../../shared/free-layout/free-layout-core.js';

const props = defineProps({
  component: {
    type: Object,
    default: () => ({})
  },
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

const frameRef = ref(null);
const scale = ref(1);
let resizeObserver = null;
let dragState = null;

const layout = computed(() => normalizeFreeLayoutOptions(props.options));
const frameStyle = computed(() => buildFreeLayoutFrameStyle(layout.value));
// --fl-unit 抵消组件等比缩放，使选中框与缩放手柄保持可操作的尺寸
const canvasStyle = computed(() => ({
  ...buildFreeLayoutCanvasStyle(layout.value, scale.value),
  '--fl-unit': scale.value > 0 ? 1 / scale.value : 1
}));
const activeKey = computed(() => getSelectedElementId(props.component?.id));

onMounted(() => {
  updateScale();
  if (typeof ResizeObserver !== 'undefined' && frameRef.value) {
    resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(frameRef.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  stopDrag();
});

/**
 * 按容器布局宽度（不受外层 CSS zoom 影响）计算设计稿缩放比例
 */
function updateScale() {
  const width = frameRef.value?.clientWidth || 0;
  if (width > 0) scale.value = width / layout.value.designWidth;
}

/**
 * 点击画布空白处取消元素选中（事件继续冒泡，组件本身仍会被选中）
 * @param {PointerEvent} e 指针事件
 */
function handleCanvasPointerDown(e) {
  if (e.target === e.currentTarget) setSelectedElementId(props.component?.id, '');
}

/**
 * 根据渲染 key 找到 options 中的原始元素；旧数据缺少 id 时先就地迁移再查找
 * @param {Object} el 规范化元素
 * @returns {Object|null} 原始元素
 */
function resolveRawElement(el) {
  const list = props.options?.elements;
  if (!Array.isArray(list)) return null;
  if (!el.id) {
    const idx = Number(String(el.key).replace('idx_', ''));
    ensureFreeLayoutOptions(props.options);
    return list[idx] || null;
  }
  return list.find(item => item.id === el.id) || null;
}

/**
 * 开始拖动/缩放元素：记录起点，选中元素，并在 window 上监听指针移动
 * @param {PointerEvent} e 指针事件
 * @param {Object} el 规范化元素
 * @param {'move'|'resize'} mode 拖动位置或调整大小
 */
function startDrag(e, el, mode) {
  if (e.button !== undefined && e.button !== 0) return;
  const raw = resolveRawElement(el);
  if (!raw) return;
  setSelectedElementId(props.component?.id, raw.id);
  const rect = frameRef.value?.getBoundingClientRect();
  // 屏幕像素 / 设计稿像素：同时包含画布 CSS zoom 与组件等比缩放
  const ratio = rect && rect.width ? rect.width / layout.value.designWidth : 1;
  dragState = {
    raw,
    mode,
    ratio,
    startX: e.clientX,
    startY: e.clientY,
    origin: { x: el.x, y: el.y, w: el.w, h: el.h }
  };
  window.addEventListener('pointermove', onDragMove);
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
}

/**
 * 拖动中：把鼠标位移换算为设计稿坐标并写回原始元素，结果约束在画布范围内
 * @param {PointerEvent} e 指针事件
 */
function onDragMove(e) {
  if (!dragState) return;
  const { raw, mode, ratio, origin } = dragState;
  const dx = (e.clientX - dragState.startX) / ratio;
  const dy = (e.clientY - dragState.startY) / ratio;
  const next = { ...origin };
  if (mode === 'move') {
    next.x = origin.x + dx;
    next.y = origin.y + dy;
  } else {
    next.w = origin.w + dx;
    next.h = origin.h + dy;
    next.w = Math.min(next.w, layout.value.designWidth - origin.x);
    next.h = Math.min(next.h, layout.value.height - origin.y);
  }
  clampElementToCanvas(next, layout.value.designWidth, layout.value.height);
  if (raw.x !== next.x) raw.x = next.x;
  if (raw.y !== next.y) raw.y = next.y;
  if (raw.w !== next.w) raw.w = next.w;
  if (raw.h !== next.h) raw.h = next.h;
}

/**
 * 结束拖动并移除全局监听
 */
function stopDrag() {
  dragState = null;
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', stopDrag);
  window.removeEventListener('pointercancel', stopDrag);
}
</script>

<style lang="scss" scoped>
.tpl-free-layout {
  position: relative;
  width: 100%;
  user-select: none;
}

.free-layout-canvas {
  :deep(.editable-element) {
    cursor: move;

    &:hover {
      outline: calc(1px * var(--fl-unit, 1)) dashed #60a5fa;
    }

    &.is-active {
      outline: calc(2px * var(--fl-unit, 1)) solid #3b82f6;
      outline-offset: 0;
    }
  }
}

.resize-handle {
  position: absolute;
  right: calc(-7px * var(--fl-unit, 1));
  bottom: calc(-7px * var(--fl-unit, 1));
  width: calc(14px * var(--fl-unit, 1));
  height: calc(14px * var(--fl-unit, 1));
  background: #ffffff;
  border: calc(2px * var(--fl-unit, 1)) solid #3b82f6;
  border-radius: 50%;
  box-sizing: border-box;
  cursor: nwse-resize;
  z-index: 2;
}

.free-layout-empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #cbd5e1;
  color: #94a3b8;
  font-size: 13px;
  pointer-events: none;
  box-sizing: border-box;
}
</style>
