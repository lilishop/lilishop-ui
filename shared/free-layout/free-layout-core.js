/**
 * 自由布局（freeLayout）两端共用的数据规范化与样式计算：管理端画布预览与买家端渲染都只依赖本文件，
 * 保证同一份 options 渲染出相同的结构与样式。坐标与尺寸均以设计稿宽度（默认 1226px）为基准，
 * 渲染时由外层容器按“实际宽度 / 设计宽度”整体等比缩放。本文件不依赖任何框架，仅输出普通对象。
 * @author Bulbasaur
 * @since 2026-12-02
 */

/**
 * @typedef {'image' | 'text' | 'line' | 'button' | 'shape' | 'icon'} FreeLayoutElementType
 * @typedef {'none' | 'soft' | 'card' | 'strong'} FreeLayoutShadowKey
 * @typedef {'left' | 'center' | 'right'} FreeLayoutAlign
 * @typedef {'solid' | 'dashed' | 'dotted'} FreeLayoutLineStyle
 * @typedef {'cover' | 'contain'} FreeLayoutFit
 * @typedef {{
 *   key: string;
 *   type: FreeLayoutElementType;
 *   name: string;
 *   x: number;
 *   y: number;
 *   w: number;
 *   h: number;
 *   zIndex: number;
 *   content: string;
 *   src: string;
 *   fit: FreeLayoutFit;
 *   fontSize: number;
 *   color: string;
 *   align: FreeLayoutAlign;
 *   fontWeight: number;
 *   lineHeight: number;
 *   radius: number;
 *   bgColor: string;
 *   opacity: number;
 *   rotate: number;
 *   shadow: FreeLayoutShadowKey;
 *   link: string;
 *   lineWidth: number;
 *   lineStyle: FreeLayoutLineStyle;
 *   borderWidth: number;
 *   borderColor: string;
 *   [extra: string]: unknown;
 * }} NormalizedFreeLayoutElement
 * @typedef {{
 *   height: number;
 *   designWidth: number;
 *   background: { color: string; image: string; fit: FreeLayoutFit };
 *   elements: NormalizedFreeLayoutElement[];
 * }} NormalizedFreeLayoutOptions
 */

/** 设计稿宽度（px）：元素 x/y/w/h、字号、圆角等均按此宽度的设计稿取值 */
export const FREE_LAYOUT_DESIGN_WIDTH = 1226;

/** 画布默认高度（设计稿 px） */
export const FREE_LAYOUT_DEFAULT_HEIGHT = 160;

/** 元素类型：image 图片、text 文字、line 横线、button 按钮、shape 形状、icon 图标（emoji/文字字符） */
export const FREE_LAYOUT_ELEMENT_TYPES = /** @type {ReadonlyArray<{ value: FreeLayoutElementType; label: string }>} */ ([
  { value: 'image', label: '图片' },
  { value: 'text', label: '文字' },
  { value: 'line', label: '横线' },
  { value: 'button', label: '按钮' },
  { value: 'shape', label: '形状' },
  { value: 'icon', label: '图标' }
]);

/** 阴影预设：none 无、soft 柔和、card 卡片、strong 强调；保存的是预设键而非 CSS，便于两端统一调整 */
export const FREE_LAYOUT_SHADOWS = /** @type {Record<FreeLayoutShadowKey, string>} */ ({
  none: 'none',
  soft: '0 2px 8px rgba(15, 23, 42, 0.08)',
  card: '0 6px 18px rgba(15, 23, 42, 0.12)',
  strong: '0 12px 32px rgba(15, 23, 42, 0.24)'
});

/** 承载文字内容的元素类型（使用 content / 字号 / 颜色 / 对齐等文字属性） */
export const FREE_LAYOUT_TEXT_TYPES = /** @type {ReadonlyArray<FreeLayoutElementType>} */ (['text', 'button', 'icon']);

/**
 * 将任意值转换为有限数字，非法值返回兜底值
 * @param {unknown} value 原始值
 * @param {number} fallback 兜底值
 * @returns {number} 有限数字
 */
export function toFiniteNumber(value, fallback) {
  const n = Number(value);
  return value === '' || value === null || value === undefined || !Number.isFinite(n) ? fallback : n;
}

/**
 * 规范化单个元素（不修改入参）：兼容旧版 left/top/width/height 与 text 字段，补齐缺省属性
 * @param {Record<string, any>} [raw] 原始元素
 * @param {number} [index] 元素在数组中的序号，用于缺省 zIndex 与渲染 key
 * @returns {NormalizedFreeLayoutElement} 规范化后的元素副本
 */
export function normalizeFreeLayoutElement(raw = {}, index = 0) {
  /** @type {Record<string, any>} */
  const el = raw && typeof raw === 'object' ? raw : {};
  /** @type {FreeLayoutElementType} */
  const type = FREE_LAYOUT_ELEMENT_TYPES.some(t => t.value === el.type) ? el.type : 'text';
  const isButton = type === 'button';
  /** @type {FreeLayoutAlign} */
  const align = ['left', 'center', 'right'].includes(el.align) ? el.align : (type === 'text' ? 'left' : 'center');
  /** @type {FreeLayoutShadowKey} */
  const shadow = Object.prototype.hasOwnProperty.call(FREE_LAYOUT_SHADOWS, el.shadow) ? el.shadow : 'none';
  /** @type {FreeLayoutLineStyle} */
  const lineStyle = ['solid', 'dashed', 'dotted'].includes(el.lineStyle) ? el.lineStyle : 'solid';
  return {
    ...el,
    key: el.id || `idx_${index}`,
    type,
    name: el.name || '',
    x: toFiniteNumber(el.x ?? el.left, 0),
    y: toFiniteNumber(el.y ?? el.top, 0),
    w: Math.max(1, toFiniteNumber(el.w ?? el.width, 120)),
    h: Math.max(1, toFiniteNumber(el.h ?? el.height, 40)),
    zIndex: toFiniteNumber(el.zIndex, index + 1),
    content: el.content ?? el.text ?? '',
    src: el.src || '',
    fit: el.fit === 'contain' ? 'contain' : 'cover',
    fontSize: toFiniteNumber(el.fontSize, type === 'icon' ? 40 : 16),
    color: el.color || (isButton ? '#ffffff' : '#1f2937'),
    align,
    fontWeight: toFiniteNumber(el.fontWeight, 400),
    lineHeight: toFiniteNumber(el.lineHeight, 1.4),
    radius: Math.max(0, toFiniteNumber(el.radius, 0)),
    bgColor: el.bgColor || '',
    opacity: Math.min(1, Math.max(0, toFiniteNumber(el.opacity, 1))),
    rotate: toFiniteNumber(el.rotate, 0),
    shadow,
    link: typeof el.link === 'string' ? el.link.trim() : (el.url || ''),
    lineWidth: Math.max(1, toFiniteNumber(el.lineWidth, 1)),
    lineStyle,
    borderWidth: Math.max(0, toFiniteNumber(el.borderWidth, 0)),
    borderColor: el.borderColor || 'transparent'
  };
}

/**
 * 规范化自由布局配置（不修改入参），供两端渲染使用；元素按 zIndex 升序排列（后渲染者在上层）
 * @param {Record<string, any>} [options] 组件 options
 * @returns {NormalizedFreeLayoutOptions} 规范化配置
 */
export function normalizeFreeLayoutOptions(options = {}) {
  /** @type {Record<string, any>} */
  const opts = options && typeof options === 'object' ? options : {};
  /** @type {Record<string, any>} */
  const bg = opts.background && typeof opts.background === 'object' ? opts.background : {};
  const elements = (Array.isArray(opts.elements) ? opts.elements : [])
    .map((el, idx) => normalizeFreeLayoutElement(el, idx))
    .sort((a, b) => a.zIndex - b.zIndex);
  return {
    height: Math.max(1, toFiniteNumber(opts.height, FREE_LAYOUT_DEFAULT_HEIGHT)),
    designWidth: Math.max(1, toFiniteNumber(opts.designWidth, FREE_LAYOUT_DESIGN_WIDTH)),
    background: {
      color: bg.color || '',
      image: bg.image || '',
      fit: bg.fit === 'contain' ? 'contain' : 'cover'
    },
    elements
  };
}

/**
 * 判断画布是否有可渲染内容（元素或背景色/背景图），买家端无内容时不渲染
 * @param {NormalizedFreeLayoutOptions | null | undefined} layout normalizeFreeLayoutOptions 的返回值
 * @returns {boolean} 是否需要渲染
 */
export function hasFreeLayoutContent(layout) {
  return !!(layout && (layout.elements.length || layout.background.color || layout.background.image));
}

/**
 * 外层等比容器样式：用 padding-top 百分比保持“高度 / 设计宽度”比例，不依赖 JS 即可占位
 * @param {NormalizedFreeLayoutOptions} layout 规范化配置
 * @returns {Record<string, string | number>} 外层容器 style
 */
export function buildFreeLayoutFrameStyle(layout) {
  return {
    position: 'relative',
    width: '100%',
    height: 0,
    paddingTop: `${(layout.height / layout.designWidth) * 100}%`,
    overflow: 'hidden'
  };
}

/**
 * 设计稿画布样式：按设计宽高绝对定位，并整体 scale 到实际宽度
 * @param {NormalizedFreeLayoutOptions} layout 规范化配置
 * @param {number} scale 缩放比例（实际宽度 / 设计宽度）
 * @returns {Record<string, string | number>} 画布 style
 */
export function buildFreeLayoutCanvasStyle(layout, scale) {
  const { background } = layout;
  return {
    position: 'absolute',
    left: 0,
    top: 0,
    width: `${layout.designWidth}px`,
    height: `${layout.height}px`,
    transform: `scale(${scale > 0 ? scale : 1})`,
    transformOrigin: '0 0',
    backgroundColor: background.color || 'transparent',
    backgroundImage: background.image ? `url("${background.image}")` : 'none',
    backgroundSize: background.fit,
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
}

/**
 * 元素外框样式：位置、尺寸、层级、透明度、旋转、背景、圆角、阴影与边框
 * @param {NormalizedFreeLayoutElement} el 规范化元素
 * @returns {Record<string, string | number>} 元素外框 style
 */
export function buildFreeLayoutElementStyle(el) {
  const isLine = el.type === 'line';
  return {
    position: 'absolute',
    left: `${el.x}px`,
    top: `${el.y}px`,
    width: `${el.w}px`,
    height: `${el.h}px`,
    zIndex: el.zIndex,
    opacity: el.opacity,
    transform: el.rotate ? `rotate(${el.rotate}deg)` : 'none',
    background: isLine ? 'transparent' : (el.bgColor || 'transparent'),
    borderRadius: `${el.radius}px`,
    boxShadow: FREE_LAYOUT_SHADOWS[el.shadow] || 'none',
    border: el.type === 'shape' && el.borderWidth > 0 ? `${el.borderWidth}px solid ${el.borderColor}` : 'none',
    boxSizing: 'border-box',
    cursor: el.link ? 'pointer' : 'default'
  };
}

/**
 * 元素内容样式：文字类元素用 flex 垂直居中并按对齐方式水平排布；图片/形状仅裁切圆角
 * @param {NormalizedFreeLayoutElement} el 规范化元素
 * @returns {Record<string, string | number>} 内容容器 style
 */
export function buildFreeLayoutContentStyle(el) {
  const base = {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    borderRadius: 'inherit',
    boxSizing: 'border-box'
  };
  if (el.type === 'line') {
    return { ...base, display: 'flex', alignItems: 'center' };
  }
  if (!FREE_LAYOUT_TEXT_TYPES.includes(el.type)) return base;
  const justify = { left: 'flex-start', center: 'center', right: 'flex-end' }[el.align];
  return {
    ...base,
    display: 'flex',
    alignItems: 'center',
    justifyContent: justify,
    textAlign: el.align,
    fontSize: `${el.fontSize}px`,
    color: el.color,
    fontWeight: el.fontWeight,
    lineHeight: el.lineHeight,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    padding: el.type === 'button' ? '0 8px' : 0
  };
}

/**
 * 横线样式：线宽、线型与颜色
 * @param {NormalizedFreeLayoutElement} el 规范化元素
 * @returns {Record<string, string | number>} 横线 style
 */
export function buildFreeLayoutLineStyle(el) {
  return {
    width: '100%',
    height: 0,
    borderTop: `${el.lineWidth}px ${el.lineStyle} ${el.color}`
  };
}
