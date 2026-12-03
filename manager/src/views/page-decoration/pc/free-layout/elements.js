/**
 * 自由布局编辑器元素工具：生成元素 id、各类型默认元素、旧数据就地迁移、图层顺序与位置约束。
 * 仅在管理端编辑时修改 options；渲染侧的只读规范化见 shared/free-layout/free-layout-core.js。
 * @author Bulbasaur
 * @since 2026-12-02
 */
import {
  FREE_LAYOUT_DESIGN_WIDTH,
  FREE_LAYOUT_DEFAULT_HEIGHT,
  FREE_LAYOUT_ELEMENT_TYPES,
  toFiniteNumber
} from '../../../../../../shared/free-layout/free-layout-core.js';

/** 默认图片（OSS 静态商品图） */
export const FREE_LAYOUT_DEFAULT_IMAGE = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png';

/** 各类型元素的默认属性（不含 id/坐标/层级），类型切换时用于补齐缺失字段 */
const TYPE_DEFAULTS = {
  image: { name: '图片', w: 200, h: 200, src: FREE_LAYOUT_DEFAULT_IMAGE, fit: 'cover', radius: 0 },
  text: { name: '文字', w: 240, h: 40, content: '请输入文字', fontSize: 24, color: '#1f2937', align: 'left', fontWeight: 400, lineHeight: 1.4 },
  line: { name: '横线', w: 300, h: 12, color: '#e5e7eb', lineWidth: 2, lineStyle: 'solid' },
  button: { name: '按钮', w: 140, h: 40, content: '立即购买', fontSize: 16, color: '#ffffff', align: 'center', fontWeight: 500, lineHeight: 1.2, bgColor: '#ef4444', radius: 20 },
  shape: { name: '形状', w: 160, h: 100, bgColor: '#fde68a', radius: 8, borderWidth: 0, borderColor: '#f59e0b' },
  icon: { name: '图标', w: 60, h: 60, content: '🔥', fontSize: 40, color: '#ef4444', align: 'center', fontWeight: 400, lineHeight: 1 }
};

/** 所有类型共有的默认属性 */
const COMMON_DEFAULTS = { radius: 0, bgColor: '', opacity: 1, rotate: 0, shadow: 'none', link: '' };

/**
 * 生成元素唯一 id
 * @returns {string} 形如 fe_xxxxxxxx 的 id
 */
export function genFreeLayoutElementId() {
  return `fe_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * 获取类型中文名
 * @param {string} type 元素类型
 * @returns {string} 中文名
 */
export function getElementTypeLabel(type) {
  return FREE_LAYOUT_ELEMENT_TYPES.find(t => t.value === type)?.label || type;
}

/**
 * 创建指定类型的新元素
 * @param {string} type 元素类型
 * @param {Object} overrides 覆盖属性（如坐标、内容）
 * @returns {Object} 新元素（已含 id）
 */
export function createFreeLayoutElement(type, overrides = {}) {
  const t = TYPE_DEFAULTS[type] ? type : 'text';
  return {
    id: genFreeLayoutElementId(),
    type: t,
    x: 0,
    y: 0,
    zIndex: 1,
    ...COMMON_DEFAULTS,
    ...TYPE_DEFAULTS[t],
    ...overrides
  };
}

/**
 * 就地迁移/补齐自由布局 options：补 designWidth/background/elements，旧元素 left/top/width/height/text
 * 转为 x/y/w/h/content，并为缺失 id 的元素生成 id。仅在字段缺失时写入，已是新结构时不产生修改。
 * @param {Object} options 组件 options（会被修改）
 * @returns {Object} 同一个 options
 */
export function ensureFreeLayoutOptions(options) {
  if (!options || typeof options !== 'object') return options;
  if (options.height === undefined || options.height === null || options.height === '') options.height = FREE_LAYOUT_DEFAULT_HEIGHT;
  if (!options.designWidth) options.designWidth = FREE_LAYOUT_DESIGN_WIDTH;
  if (!options.background || typeof options.background !== 'object') {
    options.background = { color: '', image: '', fit: 'cover' };
  }
  if (!Array.isArray(options.elements)) options.elements = [];
  options.elements.forEach((el, idx) => {
    if (!el.id) el.id = genFreeLayoutElementId();
    if (!el.type) el.type = 'text';
    const legacy = { x: 'left', y: 'top', w: 'width', h: 'height' };
    Object.keys(legacy).forEach((key) => {
      if (el[key] === undefined) {
        el[key] = toFiniteNumber(el[legacy[key]], key === 'w' ? 120 : key === 'h' ? 40 : 0);
        delete el[legacy[key]];
      }
    });
    if (el.content === undefined && el.text !== undefined) {
      el.content = el.text;
      delete el.text;
    }
    if (el.zIndex === undefined) el.zIndex = idx + 1;
    if (!el.name) el.name = getElementTypeLabel(el.type);
  });
  return options;
}

/**
 * 切换元素类型：保留共有属性与坐标，补齐新类型缺失的字段
 * @param {Object} el 元素（会被修改）
 * @param {string} type 新类型
 */
export function switchElementType(el, type) {
  const defaults = TYPE_DEFAULTS[type];
  if (!defaults || !el) return;
  const prevLabel = getElementTypeLabel(el.type);
  el.type = type;
  Object.keys(defaults).forEach((key) => {
    if (key === 'w' || key === 'h') return;
    if (key === 'name') {
      if (!el.name || el.name === prevLabel) el.name = defaults.name;
      return;
    }
    if (el[key] === undefined || el[key] === '' || el[key] === null) el[key] = defaults[key];
  });
}

/**
 * 计算当前最大层级
 * @param {Array} elements 元素数组
 * @returns {number} 最大 zIndex，空数组返回 0
 */
export function maxZIndex(elements) {
  return (elements || []).reduce((m, el) => Math.max(m, toFiniteNumber(el.zIndex, 0)), 0);
}

/**
 * 计算当前最小层级
 * @param {Array} elements 元素数组
 * @returns {number} 最小 zIndex，空数组返回 1
 */
export function minZIndex(elements) {
  if (!elements || !elements.length) return 1;
  return elements.reduce((m, el) => Math.min(m, toFiniteNumber(el.zIndex, 1)), Infinity);
}

/**
 * 将元素位置与尺寸约束在画布范围内（宽高至少 4px，坐标不越出画布）
 * @param {Object} el 元素（会被修改）
 * @param {number} designWidth 设计宽度
 * @param {number} height 画布高度
 */
export function clampElementToCanvas(el, designWidth, height) {
  el.w = Math.round(Math.min(Math.max(4, toFiniteNumber(el.w, 4)), designWidth));
  el.h = Math.round(Math.min(Math.max(4, toFiniteNumber(el.h, 4)), Math.max(4, height)));
  el.x = Math.round(Math.min(Math.max(0, toFiniteNumber(el.x, 0)), Math.max(0, designWidth - el.w)));
  el.y = Math.round(Math.min(Math.max(0, toFiniteNumber(el.y, 0)), Math.max(0, height - el.h)));
}

/**
 * 深拷贝元素并生成新 id，用于复制图层
 * @param {Object} el 源元素
 * @returns {Object} 新元素
 */
export function cloneFreeLayoutElement(el) {
  const copy = JSON.parse(JSON.stringify(el));
  copy.id = genFreeLayoutElementId();
  return copy;
}
