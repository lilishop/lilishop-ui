/**
 * 用户权益（userBenefits）装修配置归一化工具：统一权益指标、服务入口、底部扩展卡片与按钮样式的默认值和旧数据兼容。
 * 管理端编辑器与买家端各保留一份同内容副本（两端为独立工程），修改时需同步两份文件，保证预览与线上渲染一致。
 *
 * @author Bulbasaur
 * @since 2026-12-02
 */

/** 权益指标可选类型：cart 购物车、coupon 优惠券（未使用张数）、order 订单（全部订单） */
export const METRIC_KEYS = ['cart', 'coupon', 'order'];

/** 权益指标默认文案与买家端真实路由 */
export const METRIC_META = {
  cart: { label: '购物车', url: '/cart' },
  coupon: { label: '优惠券', url: '/home/Coupons' },
  order: { label: '订单', url: '/home/MyOrder' }
};

/** 历史默认地址（买家端不存在的路由）到现有路由的映射，仅修正已知旧值，不覆盖其他自定义链接 */
export const LEGACY_METRIC_URLS = {
  '/member/coupon': '/home/Coupons',
  '/member/order': '/home/MyOrder'
};

/** 权益指标默认背景色 */
export const DEFAULT_METRIC_BG = '#f8fafc';

/** 权益指标默认边框色 */
export const DEFAULT_METRIC_BORDER = '#eef2f7';

/** 服务入口默认数据；仅在旧数据完全没有 services 字段时使用，空数组表示商家已全部删除 */
export const DEFAULT_SERVICES = [
  { name: '收藏', url: '/home/Favorites', icon: 'Star' },
  { name: '足迹', url: '/home/MyTracks', icon: 'Clock' },
  { name: '领券', url: '/coupon', icon: 'Present' },
  { name: '帮助', url: '/article', icon: 'Service' }
];

/** 底部扩展卡片默认配置；旧数据缺少 extCard 时按默认开启展示 */
export const DEFAULT_EXT_CARD = {
  enabled: true,
  image: '',
  title: '品牌团',
  subtitle: '精选品牌权益专区',
  badge: 'HOT',
  moreText: '查看全部',
  bgColor: '#fff7ed',
  url: ''
};

/** 按钮样式默认值：字号单位 px */
export const DEFAULT_BUTTON_STYLE = {
  loginBtnColor: '#ffffff',
  loginBtnBgColor: '#409EFF',
  loginBtnFontSize: 12,
  registerBtnColor: '#409EFF',
  registerBtnBgColor: '#ffffff',
  registerBtnFontSize: 12
};

/**
 * 创建一个默认权益指标
 * @param {string} key 指标类型（cart/coupon/order）
 * @returns {Object} 指标配置 { key, enabled, label, url, bgColor, borderColor }
 */
export function createMetric(key) {
  const meta = METRIC_META[key] || METRIC_META.cart;
  return {
    key,
    enabled: true,
    label: meta.label,
    url: meta.url,
    bgColor: DEFAULT_METRIC_BG,
    borderColor: DEFAULT_METRIC_BORDER
  };
}

/**
 * 由旧版分散字段（showCart/cartText/cartUrl 等）推导有序指标列表，顺序固定为购物车、优惠券、订单
 * @param {Object} options 组件配置
 * @returns {Array<Object>} 指标列表
 */
export function legacyMetrics(options = {}) {
  const legacy = [
    ['cart', options.showCart, options.cartText, options.cartUrl],
    ['coupon', options.showCoupons, options.couponText, options.couponUrl],
    ['order', options.showOrders, options.orderText, options.orderUrl]
  ];
  return legacy.map(([key, show, label, url]) => ({
    ...createMetric(key),
    enabled: show !== false,
    label: label || METRIC_META[key].label,
    url: url === undefined ? METRIC_META[key].url : url
  }));
}

/**
 * 解析有序权益指标：存在 metrics 数组时按其顺序（空数组即不展示），否则由旧字段推导；补齐缺省文案与颜色
 * @param {Object} options 组件配置
 * @returns {Array<Object>} 归一化后的指标列表（包含未启用项，由调用方按 enabled 过滤）
 */
export function resolveMetrics(options = {}) {
  const source = Array.isArray(options.metrics) ? options.metrics : legacyMetrics(options);
  return source
    .filter(item => item && METRIC_KEYS.includes(item.key))
    .map(item => ({
      ...item,
      enabled: item.enabled !== false,
      label: item.label || METRIC_META[item.key].label,
      bgColor: item.bgColor || DEFAULT_METRIC_BG,
      borderColor: item.borderColor || DEFAULT_METRIC_BORDER
    }));
}

/**
 * 解析指标跳转地址：空值使用该指标默认路由，已知旧地址映射到现有路由
 * @param {Object} metric 指标配置
 * @returns {string} 跳转地址
 */
export function resolveMetricUrl(metric = {}) {
  const url = metric.url ? String(metric.url).trim() : '';
  if (!url) return (METRIC_META[metric.key] || {}).url || '';
  return LEGACY_METRIC_URLS[url] || url;
}

/**
 * 修正服务入口中的历史默认地址与名称，不改动其他自定义值
 * @param {Object} service 服务入口 { name, url, icon }
 * @returns {Object} 修正后的服务入口副本
 */
export function normalizeService(service = {}) {
  const legacyRoutes = {
    '/member/favorites': '/home/Favorites',
    '/member/footprint': '/home/MyTracks',
    '/couponCenter': '/coupon'
  };
  const url = legacyRoutes[service.url] || service.url;
  let name = service.name;
  if (name === '红包' && url === '/coupon') name = '领券';
  if (name === '客服' && url === '/article') name = '帮助';
  return { ...service, url, name };
}

/**
 * 解析服务入口列表：缺少 services 字段的旧数据使用默认入口；数组（含空数组）按商家配置原样展示
 * @param {Object} options 组件配置
 * @returns {Array<Object>} 服务入口列表
 */
export function resolveServices(options = {}) {
  const list = Array.isArray(options.services) ? options.services : DEFAULT_SERVICES;
  return list.filter(Boolean).map(normalizeService);
}

/**
 * 解析底部扩展卡片配置，缺失字段按默认值补齐
 * @param {Object} options 组件配置
 * @returns {Object} 扩展卡片配置
 */
export function resolveExtCard(options = {}) {
  const ext = options.extCard && typeof options.extCard === 'object' ? options.extCard : {};
  return { ...DEFAULT_EXT_CARD, ...ext, enabled: ext.enabled !== false };
}

/**
 * 计算登录/注册按钮内联样式；已登录时“会员中心”沿用登录按钮样式，“退出”沿用注册按钮样式
 * @param {Object} options 组件配置
 * @returns {{ primary: Object, secondary: Object }} 主按钮与次按钮样式
 */
export function resolveButtonStyles(options = {}) {
  const pick = key => options[key] || DEFAULT_BUTTON_STYLE[key];
  const fontSize = key => {
    const size = Number(options[key]);
    return `${Number.isFinite(size) && size >= 10 && size <= 24 ? size : DEFAULT_BUTTON_STYLE[key]}px`;
  };
  const loginBg = pick('loginBtnBgColor');
  const registerBg = pick('registerBtnBgColor');
  const registerColor = pick('registerBtnColor');
  return {
    primary: {
      color: pick('loginBtnColor'),
      backgroundColor: loginBg,
      borderColor: loginBg,
      fontSize: fontSize('loginBtnFontSize')
    },
    secondary: {
      color: registerColor,
      backgroundColor: registerBg,
      borderColor: registerColor,
      fontSize: fontSize('registerBtnFontSize')
    }
  };
}

/**
 * 计算组件根节点样式：圆角严格跟随 componentStyle.radius（0 即直角，不回退默认值），
 * 背景、内边距由外层格子负责，组件仅在外层未设置背景时兜底白底
 * @param {Object} componentStyle 组件样式配置
 * @param {Object} rowStyle 行样式配置
 * @returns {Object} 根节点内联样式
 */
export function resolveRootStyle(componentStyle = {}, rowStyle = {}) {
  const s = componentStyle || {};
  const radius = Array.isArray(s.radius) ? s.radius : [0, 0, 0, 0];
  const hasOuterBg = Boolean((s.backgroundColor && s.backgroundColor !== 'transparent') || s.backgroundImage);
  const hasRowHeight = Boolean(rowStyle?.height && Number(rowStyle.height) > 0);
  return {
    backgroundColor: hasOuterBg ? 'transparent' : '#ffffff',
    borderRadius: radius.map(r => `${Number(r) || 0}px`).join(' '),
    minHeight: hasRowHeight ? '0' : '420px'
  };
}
