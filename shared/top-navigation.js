/**
 * 顶部导航链接解析与选中规则，两端共用；只接受站内路径与 HTTP(S) 地址。
 * @author Bulbasaur
 * @since 2026-11-27
 */

/** 解析可访问的链接；空地址和不安全协议不生成可点击入口。 */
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

/** 精确匹配页面路径，并匹配导航指定的查询条件；分类、专题不因同路径而同时高亮。 */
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

/** 优先选择查询条件最多、带匹配锚点的入口；重复地址只选首项，避免多个导航同时高亮。 */
export function activeNavigationIndex(targets, current) {
  let selected = -1;
  let highestScore = -1;
  targets.forEach((target, index) => {
    if (!isNavigationActive(target, current)) return;
    const score = Object.keys(target.query || {}).length * 2 + (target.hash ? 1 : 0);
    if (score > highestScore) {
      selected = index;
      highestScore = score;
    }
  });
  return selected;
}

/** 对旧数据或清空后的数值使用默认值，并限制在配置面板允许范围内，避免布局溢出。 */
export function navigationSize(value, fallback, min, max) {
  if (value === null || value === undefined || value === '') return fallback;
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

/** 过滤隐藏与空名称项，不修改已保存的装修数据。 */
export function visibleNavigationItems(items) {
  return Array.isArray(items) ? items.filter(item => item && item.visible !== false && typeof item.title === 'string' && item.title.trim()) : [];
}
