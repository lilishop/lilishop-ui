/**
 * 商品卡片（goodsCard）装修配置工具：统一商品位结构、展示字段默认值、列数计算、卡片展示数据与旧数据兼容。
 * 管理端预览（manager template/goodsCardShared.js）与买家端渲染（buyer components/goodsCardShared.js）各保留一份相同实现，
 * 修改任一份时必须同步另一份，保证编辑器预览与买家端结构一致。
 *
 * @author Bulbasaur
 * @since 2026-12-02
 */

/** 展示字段默认开关：价格、标签、优惠默认开启，其余默认关闭 */
export const GOODS_CARD_DEFAULT_FIELDS = Object.freeze({
  price: true,
  originalPrice: false,
  sales: false,
  comment: false,
  goodRate: false,
  store: false,
  tag: true,
  promotion: true,
  cart: false
});

/** 展示字段开关在配置面板中的顺序与名称 */
export const GOODS_CARD_FIELD_OPTIONS = Object.freeze([
  { key: 'price', label: '价格' },
  { key: 'originalPrice', label: '划线价' },
  { key: 'sales', label: '销量' },
  { key: 'comment', label: '评价' },
  { key: 'goodRate', label: '好评率' },
  { key: 'store', label: '店铺' },
  { key: 'tag', label: '标签' },
  { key: 'promotion', label: '优惠' },
  { key: 'cart', label: '加购' }
]);

/** 图片圆角默认值（px） */
export const GOODS_CARD_DEFAULT_IMAGE_RADIUS = 10;

/** 卡片间距默认值（px） */
export const GOODS_CARD_DEFAULT_GAP = 12;

/** 新建组件或旧数据无商品时默认生成的空商品位数量 */
export const GOODS_CARD_DEFAULT_SLOT_COUNT = 4;

/** 迁移成功后需清理的旧版商品卡片字段（旧结构：goods[] 列表或单品 goodsInfo/goodsId 快照） */
const LEGACY_KEYS = [
  'goods', 'goodsInfo', 'goodsId', 'customTitle', 'customDesc', 'badge', 'tag', 'image', 'price',
  'originalPrice', 'title', 'subtitle', 'url', 'showSales', 'showTitle', 'showPrice', 'showOriginalPrice',
  'showCartBtn', 'showTags', 'dataSource', 'goodsCount', 'sortType', 'categoryId', 'categoryName'
];

/** 活动类型与展示文案映射，key 取自服务端 promotionMap 的键前缀（如 FULL_DISCOUNT-xxx） */
const PROMOTION_LABELS = {
  SECKILL: '秒杀',
  FULL_DISCOUNT: '满减',
  SINGLE_REDUCTION: '立减',
  PINTUAN: '拼团',
  KANJIA: '砍价',
  COUPON: '优惠券',
  POINTS_GOODS: '积分'
};

/**
 * 创建商品位，未选择真实商品时 skuId 为空，作为占位商品位。
 * @param {Object} patch 需要覆盖的字段
 * @returns {Object} 商品位对象
 */
export function createGoodsCardItem(patch = {}) {
  return {
    key: `gc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    skuId: '',
    goodsId: '',
    goodsName: '',
    thumbnail: '',
    price: '',
    originalPrice: '',
    buyCount: null,
    commentNum: null,
    grade: null,
    storeName: '',
    title: '',
    priceText: '',
    tag: '',
    url: '',
    ...patch
  };
}

/**
 * 从商品选择器返回的 SKU 记录提取快照字段（仅用于编辑器预览，买家端以实时数据为准）。
 * @param {Object} goods 商品选择器返回的 SKU 记录
 * @returns {Object} 商品位快照字段
 */
export function snapshotFromGoods(goods = {}) {
  return {
    skuId: String(goods.id || goods.skuId || ''),
    goodsId: String(goods.goodsId || ''),
    goodsName: goods.goodsName || goods.name || '',
    thumbnail: goods.thumbnail || goods.small || goods.pic || '',
    price: goods.price ?? '',
    originalPrice: goods.originalPrice ?? goods.marketPrice ?? '',
    buyCount: goods.buyCount ?? null,
    commentNum: goods.commentNum ?? null,
    grade: goods.grade ?? null,
    storeName: goods.storeName || ''
  };
}

/**
 * 规范化商品位列表（不修改原数据），兼容旧版 options.goods[] 与单品快照结构。
 * @param {Object} options 组件 options
 * @returns {Array<Object>} 商品位列表
 */
export function normalizeGoodsCardItems(options = {}) {
  if (Array.isArray(options.items)) {
    return options.items.map((item, index) => ({
      ...createGoodsCardItem(),
      ...(item || {}),
      key: item?.key || `gc_${index}`,
      skuId: String(item?.skuId || '')
    }));
  }
  return legacyItems(options);
}

/**
 * 规范化展示字段开关（不修改原数据）。旧数据无 showFields 时读取旧版 showXxx 开关。
 * @param {Object} options 组件 options
 * @returns {Object} 9 个展示字段的布尔开关
 */
export function normalizeGoodsCardFields(options = {}) {
  const fields = { ...GOODS_CARD_DEFAULT_FIELDS };
  if (options.showFields && typeof options.showFields === 'object') {
    Object.keys(fields).forEach((key) => {
      if (typeof options.showFields[key] === 'boolean') fields[key] = options.showFields[key];
    });
    return fields;
  }
  const legacy = { showPrice: 'price', showOriginalPrice: 'originalPrice', showCartBtn: 'cart', showTags: 'tag', showSales: 'sales' };
  Object.entries(legacy).forEach(([oldKey, key]) => {
    if (typeof options[oldKey] === 'boolean') fields[key] = options[oldKey];
  });
  return fields;
}

/**
 * 计算一行展示的卡片数量。0/空为自动：按组件宽度 100%→4、66.67%→3、50%→2、更窄→1；
 * 手填列数以手填为准，但不超过该宽度的上限（100%→5、83.33%→4、66.67%→3、50%→2、更窄→1），避免卡片过窄。
 * @param {Object} options 组件 options
 * @param {Object} componentStyle 组件样式（读取 widthRatio，如 '50%'）
 * @returns {number} 列数
 */
export function resolveGoodsCardColumns(options = {}, componentStyle = {}) {
  const { auto, max } = resolveColumnLimits(componentStyle?.widthRatio);
  const manual = parseInt(options.columns, 10);
  if (!Number.isFinite(manual) || manual <= 0) return auto;
  return Math.min(manual, max);
}

/**
 * 读取指定宽度下的自动列数与列数上限。
 * @param {string} widthRatio 组件宽度占比，如 '100%'、'33.33%'
 * @returns {{auto: number, max: number}} 自动列数与上限
 */
export function resolveColumnLimits(widthRatio) {
  const percent = parseFloat(String(widthRatio || '100%')) || 100;
  if (percent >= 99) return { auto: 4, max: 5 };
  if (percent >= 80) return { auto: 3, max: 4 };
  if (percent >= 60) return { auto: 3, max: 3 };
  if (percent >= 45) return { auto: 2, max: 2 };
  return { auto: 1, max: 1 };
}

/**
 * 汇总渲染所需的规范化配置（不修改原数据）。
 * @param {Object} options 组件 options
 * @param {Object} componentStyle 组件样式
 * @returns {{items: Array, columns: number, fields: Object, imageRadius: number, gap: number}} 渲染配置
 */
export function normalizeGoodsCardOptions(options = {}, componentStyle = {}) {
  return {
    items: normalizeGoodsCardItems(options),
    columns: resolveGoodsCardColumns(options, componentStyle),
    fields: normalizeGoodsCardFields(options),
    imageRadius: clampNumber(options.imageRadius, GOODS_CARD_DEFAULT_IMAGE_RADIUS, 0, 60),
    gap: clampNumber(options.gap, GOODS_CARD_DEFAULT_GAP, 0, 60)
  };
}

/**
 * 将旧版商品卡片数据迁移为商品位结构（会修改 options，仅供管理端配置面板调用）。
 * 已存在 items 时只补齐缺失字段；旧数据无商品时生成 4 个空商品位，旧字段迁移后清理。
 * @param {Object} options 组件 options（响应式对象）
 */
export function migrateGoodsCardOptions(options) {
  if (!options || typeof options !== 'object') return;
  if (!Array.isArray(options.items)) {
    const fields = normalizeGoodsCardFields(options);
    const items = legacyItems(options).map(item => ({ ...item, key: createGoodsCardItem().key }));
    options.items = items.length
      ? items
      : Array.from({ length: GOODS_CARD_DEFAULT_SLOT_COUNT }, () => createGoodsCardItem());
    options.showFields = fields;
    options.columns = 0;
    LEGACY_KEYS.forEach((key) => { delete options[key]; });
  }
  options.type = 'goodsCard';
  if (!options.showFields || typeof options.showFields !== 'object') options.showFields = normalizeGoodsCardFields(options);
  Object.keys(GOODS_CARD_DEFAULT_FIELDS).forEach((key) => {
    if (typeof options.showFields[key] !== 'boolean') options.showFields[key] = GOODS_CARD_DEFAULT_FIELDS[key];
  });
  if (options.columns === undefined || options.columns === null || options.columns === '') options.columns = 0;
  if (options.imageRadius === undefined || options.imageRadius === null) options.imageRadius = GOODS_CARD_DEFAULT_IMAGE_RADIUS;
  if (options.gap === undefined || options.gap === null) options.gap = GOODS_CARD_DEFAULT_GAP;
  options.items.forEach((item, index) => {
    options.items[index] = { ...createGoodsCardItem(), ...item };
  });
}

/**
 * 读取商品展示价：单品立减取服务端活动价，其他情况取当前售价（与买家端商品列表 goodsDisplayPrice 口径一致）。
 * @param {Object} goods 商品或 SKU 数据
 * @returns {number|string} 展示价格（元）
 */
export function resolveDisplayPrice(goods = {}) {
  const hasSingle = promotionTypes(goods).includes('SINGLE_REDUCTION');
  return hasSingle && Number(goods.promotionPrice) > 0 ? goods.promotionPrice : goods.price;
}

/**
 * 生成单张卡片的展示数据。goods 为商品数据来源：编辑器传商品位快照，买家端传服务端实时商品；
 * 运营可覆盖的仅有商品名称、标签/卖点与链接，价格文案只在未选择真实商品的占位卡中展示。
 * @param {Object} item 商品位配置
 * @param {Object|null} goods 商品数据（为空表示占位卡）
 * @param {Object} fields 展示字段开关
 * @returns {Object} 卡片展示数据
 */
export function buildGoodsCardView(item, goods, fields) {
  const placeholder = !goods;
  const source = goods || {};
  const name = String(item.title || '').trim() || source.goodsName || (placeholder ? '请选择商品' : '');
  let price = '';
  let originalPrice = '';
  if (placeholder) {
    price = String(item.priceText || '').trim();
  } else {
    const display = resolveDisplayPrice(source);
    price = formatPrice(display);
    const origin = Number(display) < Number(source.price) ? source.price : source.originalPrice;
    if (Number(origin) > Number(display)) originalPrice = formatPrice(origin);
  }
  const metas = [];
  if (!placeholder) {
    if (fields.sales && isNumeric(source.buyCount)) metas.push(`已售 ${Number(source.buyCount)}`);
    if (fields.comment && isNumeric(source.commentNum)) metas.push(`${Number(source.commentNum)} 条评价`);
    if (fields.goodRate && isNumeric(source.grade)) metas.push(`好评率 ${formatGrade(source.grade)}%`);
  }
  return {
    key: item.key,
    skuId: String(item.skuId || ''),
    goodsId: String(source.goodsId || item.goodsId || ''),
    url: String(item.url || '').trim(),
    placeholder,
    name,
    thumbnail: placeholder ? '' : (source.thumbnail || source.small || ''),
    price,
    priceIsNumber: isNumeric(price),
    originalPrice,
    metas,
    storeName: placeholder ? '' : (source.storeName || ''),
    tag: String(item.tag || '').trim(),
    promotions: placeholder ? [] : promotionLabels(source)
  };
}

/**
 * 解析旧版数据为商品位：优先 options.goods[]，否则读取单品快照（goodsInfo/goodsId/title/tag/image 等）。
 * @param {Object} options 组件 options
 * @returns {Array<Object>} 商品位列表（key 为稳定的 legacy_序号）
 */
function legacyItems(options = {}) {
  const goods = Array.isArray(options.goods) ? options.goods : [];
  if (goods.length) {
    return goods.map((g, index) => createGoodsCardItem({
      ...snapshotFromGoods(g || {}),
      key: `legacy_${index}`,
      thumbnail: g?.thumbnail || g?.image || '',
      url: g?.url || ''
    }));
  }
  const info = options.goodsInfo && typeof options.goodsInfo === 'object' ? options.goodsInfo : null;
  const skuId = String(info?.id || info?.skuId || options.goodsId || '');
  if (!skuId) return [];
  return [createGoodsCardItem({
    ...(info ? snapshotFromGoods(info) : {}),
    key: 'legacy_0',
    skuId,
    thumbnail: info?.thumbnail || options.image || '',
    price: info?.price ?? options.price ?? '',
    originalPrice: info?.originalPrice ?? options.originalPrice ?? '',
    title: options.customTitle || options.title || '',
    tag: options.tag || options.badge || '',
    url: options.url || ''
  })];
}

/**
 * 读取商品参与的活动类型（兼容 promotionMap 对象与 promotionMapJson 字符串）。
 * @param {Object} goods 商品数据
 * @returns {Array<string>} 活动类型，如 ['FULL_DISCOUNT']
 */
function promotionTypes(goods = {}) {
  let map = goods.promotionMap;
  if (!map && typeof goods.promotionMapJson === 'string' && goods.promotionMapJson) {
    try {
      map = JSON.parse(goods.promotionMapJson);
    } catch (e) {
      map = null;
    }
  }
  if (!map || typeof map !== 'object') return [];
  return [...new Set(Object.keys(map).map(key => key.split('-')[0]))];
}

/**
 * 将活动类型转换为最多 2 个优惠标签文案。
 * @param {Object} goods 商品数据
 * @returns {Array<string>} 优惠标签
 */
function promotionLabels(goods) {
  return promotionTypes(goods).map(type => PROMOTION_LABELS[type]).filter(Boolean).slice(0, 2);
}

/**
 * 格式化价格为两位小数，非数字原样返回。
 * @param {number|string} value 价格（元）
 * @returns {string} 展示价格
 */
function formatPrice(value) {
  if (value === null || value === undefined || value === '') return '';
  const num = Number(value);
  return Number.isFinite(num) ? num.toFixed(2) : String(value);
}

/**
 * 格式化好评率（服务端 grade 为百分数），保留至多 1 位小数。
 * @param {number|string} grade 好评率
 * @returns {string} 好评率文本
 */
function formatGrade(grade) {
  const fixed = Number(Number(grade).toFixed(1));
  return fixed % 1 === 0 ? fixed.toFixed(0) : String(fixed);
}

/**
 * 判断是否为有效数字（空字符串、null 视为无效）。
 * @param {*} value 待判断值
 * @returns {boolean} 是否为数字
 */
function isNumeric(value) {
  return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
}

/**
 * 将数值限制在区间内，无效时返回默认值。
 * @param {*} value 原始值
 * @param {number} fallback 默认值
 * @param {number} min 最小值
 * @param {number} max 最大值
 * @returns {number} 处理后的数值
 */
function clampNumber(value, fallback, min, max) {
  const num = Number(value);
  if (value === '' || value === null || value === undefined || !Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}
