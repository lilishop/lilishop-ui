/**
 * 顶部导航链接解析与选中规则，两端共用；只接受站内路径与 HTTP(S) 地址。
 * @author Bulbasaur
 * @since 2026-11-27
 */

/**
 * @typedef {{ url: string; external: boolean }} NavigationTarget
 * @typedef {{ path: string; hash?: string; query?: Record<string, unknown> }} RouteLike
 * @typedef {{ title?: string; url?: string; img?: string; visible?: boolean; newWindow?: boolean }} NavigationItem
 */

/**
 * 解析可访问的链接；空地址和不安全协议不生成可点击入口。
 * @param {unknown} value 原始链接地址
 * @returns {NavigationTarget | null} 安全链接对象或 null
 */
export function navigationTarget(value) {
  const url = typeof value === 'string' ? value.trim() : '';
  if (!url || /[\s\\\u0000-\u001f\u007f]/.test(url)) return null;
  if (url.startsWith('/') && !url.startsWith('//')) return { url, external: false };
  if (/^https?:\/\//i.test(url)) {
    try {
      const parsed = new URL(url);
      if (parsed.hostname && !parsed.username && !parsed.password) return { url, external: true };
    } catch { return null; }
  }
  return null;
}

/**
 * 精确匹配页面路径，并匹配导航指定的查询条件；分类、专题不因同路径而同时高亮。
 * @param {RouteLike | null | undefined} target 导航项解析后的路由对象
 * @param {RouteLike | null | undefined} current 当前页面路由对象
 * @returns {boolean} 是否命中当前页
 */
export function isNavigationActive(target, current) {
  if (!target || !current) return false;
  const targetPath = target.path.replace(/\/+$/, '') || '/';
  const currentPath = current.path.replace(/\/+$/, '') || '/';
  if (targetPath !== currentPath) return false;
  if (target.hash && target.hash !== current.hash) return false;
  return Object.entries(target.query || {}).every(([key, value]) => {
    const actual = current.query?.[key];
    return JSON.stringify(value) === JSON.stringify(actual);
  });
}

/**
 * 优先选择查询条件最多、带匹配锚点的入口；重复地址只选首项，避免多个导航同时高亮。
 * @param {Array<RouteLike | null | undefined>} targets 候选导航路由列表
 * @param {RouteLike | null | undefined} current 当前页面路由对象
 * @returns {number} 命中的索引，未命中返回 -1
 */
export function activeNavigationIndex(targets, current) {
  let selected = -1;
  let highestScore = -1;
  targets.forEach((target, index) => {
    if (!isNavigationActive(target, current)) return;
    const score = Object.keys(target?.query || {}).length * 2 + (target?.hash ? 1 : 0);
    if (score > highestScore) {
      selected = index;
      highestScore = score;
    }
  });
  return selected;
}

/**
 * 对旧数据或清空后的数值使用默认值，并限制在配置面板允许范围内，避免布局溢出。
 * @param {unknown} value 配置值
 * @param {number} fallback 默认值
 * @param {number} min 允许最小值
 * @param {number} max 允许最大值
 * @returns {number} 规范化后的数值
 */
export function navigationSize(value, fallback, min, max) {
  if (value === null || value === undefined || value === '') return fallback;
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

/**
 * 过滤隐藏与空名称项，不修改已保存的装修数据。
 * @param {unknown} items 原始导航配置数组
 * @returns {NavigationItem[]} 可见导航项列表
 */
export function visibleNavigationItems(items) {
  return Array.isArray(items) ? items.filter(item => item && item.visible !== false && typeof item.title === 'string' && item.title.trim()) : [];
}
