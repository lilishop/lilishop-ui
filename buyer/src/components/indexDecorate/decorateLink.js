/**
 * 首页装修组件公共跳转工具：统一商品详情、商品列表兜底地址及站内/外链跳转规则。
 * 买家端不存在 /goods 与 /goods/:id 路由，装修组件统一跳转 /goodsList 与 /goodsDetail。
 *
 * @author Bulbasaur
 * @since 2026-12-02
 */

/** 装修链接未配置时的兜底地址（商品列表页） */
export const DEFAULT_GOODS_LIST_PATH = '/goodsList';

/**
 * 生成商品详情页路由，参数与商品列表组件保持一致
 * @param {Object} goods 装修商品快照，id 为 SKU ID，goodsId 为商品 ID（缺省时回退 SKU ID）
 * @returns {Object} vue-router 路由对象
 */
export function goodsDetailLocation(goods = {}) {
  return {
    path: '/goodsDetail',
    query: { skuId: goods.id, goodsId: goods.goodsId || goods.id }
  };
}

/**
 * 按装修链接跳转：http(s) 外链新窗口打开，站内地址使用路由跳转，空链接使用兜底地址
 * @param {Object} router vue-router 实例
 * @param {string|Object} url 装修配置的链接或路由对象
 * @param {string} fallback 链接为空时的兜底地址
 */
export function navigateDecorateLink(router, url, fallback = DEFAULT_GOODS_LIST_PATH) {
  if (url && typeof url === 'object') {
    router.push(url);
    return;
  }
  const target = url ? String(url).trim() : fallback;
  if (!target) return;
  if (/^https?:\/\//i.test(target)) {
    window.open(target, '_blank');
    return;
  }
  router.push(target);
}

/**
 * 商品跳转：配置了自定义链接时按链接跳转，否则进入商品详情
 * @param {Object} router vue-router 实例
 * @param {Object} goods 装修商品快照
 */
export function navigateGoods(router, goods = {}) {
  if (goods.url) {
    navigateDecorateLink(router, goods.url);
    return;
  }
  router.push(goodsDetailLocation(goods));
}
