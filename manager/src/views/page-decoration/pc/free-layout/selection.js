/**
 * 自由布局编辑器“当前选中元素”共享状态：画布预览（TplFreeLayout）与配置面板（PanelFreeLayout）
 * 是互不相连的组件，通过本模块级响应式 store 按组件 id 记录选中的元素 id。
 * 选中状态只存在于编辑会话内存中，不写入 options，也不会随页面保存。
 * @author Bulbasaur
 * @since 2026-12-02
 */
import { reactive } from 'vue';

/** 组件 id → 选中元素 id */
const selectedMap = reactive({});

/**
 * 读取组件当前选中的元素 id
 * @param {string} compId 装修组件 id
 * @returns {string} 元素 id，未选中返回空串
 */
export function getSelectedElementId(compId) {
  return (compId && selectedMap[compId]) || '';
}

/**
 * 设置组件当前选中的元素
 * @param {string} compId 装修组件 id
 * @param {string} elementId 元素 id，传空表示取消选中
 */
export function setSelectedElementId(compId, elementId) {
  if (!compId) return;
  selectedMap[compId] = elementId || '';
}
