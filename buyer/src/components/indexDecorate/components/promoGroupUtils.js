/**
 * 活动卡组（promoGroup）公共渲染工具：卡片数据归一化（兼容旧字段）、自动列数计算、主题色浅色渐变。
 * 管理端 manager/src/views/page-decoration/pc/template/promoGroupUtils.js 保持同一份实现，修改时需两端同步。
 *
 * @author Bulbasaur
 * @since 2026-12-02
 */

/** 卡片主题色缺省值 */
export const DEFAULT_PROMO_THEME_COLOR = '#FF6600';

/** 卡片与图片圆角缺省值（px） */
export const DEFAULT_PROMO_RADIUS = 10;

/** 卡片间距缺省值（px） */
export const DEFAULT_PROMO_GAP = 12;

/** 每行最多卡片数 */
export const MAX_PROMO_COLUMNS = 4;

/**
 * 归一化单张卡片：旧数据 subtitle 视为活动说明，bgImg 视为卡片背景图
 * @param {Object} card 原始卡片配置
 * @returns {Object} 渲染用卡片 { image, bgImg, title, tag, desc, themeColor, url }
 */
export function normalizePromoCard(card = {}) {
  const c = card || {};
  return {
    image: c.image || '',
    bgImg: c.bgImg || '',
    title: c.title || '',
    tag: c.tag || '',
    desc: c.desc !== undefined && c.desc !== null ? c.desc : (c.subtitle || ''),
    themeColor: c.themeColor || DEFAULT_PROMO_THEME_COLOR,
    url: c.url || ''
  };
}

/**
 * 归一化卡片列表，非数组或空数组返回空列表（不回退演示数据）
 * @param {Object} options 组件业务配置
 * @returns {Array<Object>} 渲染用卡片列表
 */
export function normalizePromoCards(options = {}) {
  const cards = options && Array.isArray(options.cards) ? options.cards : [];
  return cards.map(normalizePromoCard);
}

/**
 * 按组件宽度占比计算每行最多可放的卡片数：33.33% 及以下 1 列，50% 2 列，66.67% 3 列，其余 4 列
 * @param {string|number} widthRatio 组件宽度占比，如 '50%'
 * @returns {number} 宽度允许的最大列数
 */
export function ratioColumnLimit(widthRatio) {
  const ratio = parseFloat(widthRatio);
  if (!Number.isFinite(ratio) || ratio <= 0) return MAX_PROMO_COLUMNS;
  if (ratio <= 34) return 1;
  if (ratio <= 51) return 2;
  if (ratio <= 67) return 3;
  return MAX_PROMO_COLUMNS;
}

/**
 * 计算实际列数：取 卡片数、4、旧数据 columns 上限、宽度占比上限 中的最小值，至少 1 列，超出部分换行
 * @param {number} count 卡片数量
 * @param {Object} options 组件业务配置（columns 为旧版列数，存在时作为最大列数上限）
 * @param {Object} componentStyle 组件样式（widthRatio 为宽度占比）
 * @returns {number} 实际列数
 */
export function resolvePromoColumns(count, options = {}, componentStyle = {}) {
  const legacyCols = Number(options && options.columns);
  const maxCols = legacyCols > 0 ? Math.min(legacyCols, MAX_PROMO_COLUMNS) : MAX_PROMO_COLUMNS;
  const ratioLimit = ratioColumnLimit(componentStyle && componentStyle.widthRatio);
  return Math.max(1, Math.min(count || 1, maxCols, ratioLimit));
}

/**
 * 解析颜色为 RGB 分量，支持 #RGB、#RRGGBB、#RRGGBBAA、rgb()/rgba()；无法解析时使用缺省主题色
 * @param {string} color 颜色值
 * @returns {Array<number>} [r, g, b]
 */
export function parseColorRgb(color) {
  const value = String(color || '').trim();
  let hex = value.replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(hex)) {
    hex = hex.split('').map((ch) => ch + ch).join('');
  }
  if (/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(hex)) {
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  }
  const match = value.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (match) {
    return [match[1], match[2], match[3]].map((n) => Math.min(255, Number(n)));
  }
  return value === DEFAULT_PROMO_THEME_COLOR ? [255, 102, 0] : parseColorRgb(DEFAULT_PROMO_THEME_COLOR);
}

/**
 * 生成卡片背景：主题色 10%→4% 透明度浅色渐变；配置了卡片背景图时背景图铺满并叠在渐变之上
 * @param {Object} card 归一化后的卡片
 * @returns {Object} 卡片背景内联样式
 */
export function promoCardBackground(card) {
  const [r, g, b] = parseColorRgb(card.themeColor);
  const gradient = `linear-gradient(135deg, rgba(${r}, ${g}, ${b}, 0.1) 0%, rgba(${r}, ${g}, ${b}, 0.04) 100%)`;
  if (card.bgImg) {
    // 背景图上叠加轻暗遮罩，确保深色/花哨背景图上的白色文字清晰可读
    return { background: `linear-gradient(90deg, rgba(15, 23, 42, 0.58) 0%, rgba(15, 23, 42, 0.18) 100%), url("${card.bgImg}") center / cover no-repeat, ${gradient}` };
  }
  return { background: gradient };
}

/**
 * 读取数值配置，非法时使用缺省值
 * @param {*} value 配置值
 * @param {number} fallback 缺省值
 * @returns {number} 非负数值
 */
export function toNonNegativeNumber(value, fallback) {
  const num = Number(value);
  return value !== '' && value !== null && value !== undefined && Number.isFinite(num) && num >= 0 ? num : fallback;
}
