/**
 * 首页装修商品组件公共工具：提供真实的加购调用与按 SKU ID 批量查询实时商品数据。
 * 价格、库存与上下架资格一律以服务端接口为准，避免装修快照展示过期价格或假加购提示。
 *
 * @author Bulbasaur
 * @since 2026-12-02
 */

import { Message } from '@/utils/message';
import { addCartGoods, cartCount } from '@/api/cart';
import { goodsList } from '@/api/goods';

/** 默认商品占位图 */
export const DEFAULT_GOODS_THUMB = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png';

/**
 * 将服务端商品记录转换为装修卡片统一的展示结构
 * @param {Object} item 服务端商品记录
 * @returns {Object} 标准化商品对象
 */
export function normalizeLiveGoods(item = {}) {
  return {
    ...item,
    id: String(item.id || item.skuId || ''),
    goodsId: String(item.goodsId || item.id || ''),
    goodsName: item.goodsName || item.name || '',
    price: item.price,
    originalPrice: item.originalPrice ?? item.price,
    thumbnail: item.thumbnail || item.small || item.pic || DEFAULT_GOODS_THUMB,
    buyCount: item.buyCount ?? null,
    commentNum: item.commentNum ?? null,
    grade: item.grade ?? null,
    storeName: item.storeName || '',
    selfOperated: Boolean(item.selfOperated)
  };
}

/**
 * 校验商品搜索接口返回结构，提取 records
 * @param {Object} response 接口响应
 * @returns {Array} 商品记录数组
 */
export function extractGoodsRecords(response) {
  if (!response?.success || !Array.isArray(response.result?.records)) {
    throw new Error('商品列表加载失败');
  }
  return response.result.records;
}

/**
 * 按装修配置的商品列表顺序批量查询服务端实时商品；已下架或不存在的 SKU 不返回。
 * 保留配置中的自定义链接等元数据，名称/价格/图片/库存以服务端实时字段为准。
 * @param {Array} configured 装修配置中的商品数组
 * @returns {Promise<Array>} 实时商品数组
 */
export async function fetchLiveGoodsByConfigured(configured = []) {
  if (!Array.isArray(configured) || configured.length === 0) return [];
  const ids = [...new Set(configured.map(item => String(item.id || item.skuId || '')).filter(Boolean))];
  if (ids.length === 0) return [];
  const batches = [];
  for (let i = 0; i < ids.length; i += 100) batches.push(ids.slice(i, i + 100));
  const responses = await Promise.all(
    batches.map(batch => goodsList({ ids: batch.join(','), pageNumber: 1, pageSize: batch.length }))
  );
  const current = new Map(responses.flatMap(extractGoodsRecords).map(item => [String(item.id), normalizeLiveGoods(item)]));
  return configured.flatMap(item => {
    const live = current.get(String(item.id || item.skuId || ''));
    return live ? [{ ...item, ...live, url: item.url || '' }] : [];
  });
}

/**
 * 调用真实加购接口将商品加入购物车（数量 1），成功后同步刷新顶部购物车角标。
 * 未登录或登录过期由全局请求拦截器统一引导登录。
 * @param {string} skuId 商品 SKU ID
 * @param {Object} appStore Pinia appStore（可选，用于刷新 cartNum）
 * @returns {Promise<boolean>} 是否加购成功
 */
export async function addGoodsToCart(skuId, appStore = null) {
  if (!skuId) return false;
  try {
    const res = await addCartGoods({ skuId, num: 1 });
    if (res?.success) {
      Message.success('商品已成功添加到购物车');
      if (appStore?.setCartNum) {
        cartCount().then(countRes => {
          if (countRes?.success) appStore.setCartNum(countRes.result);
        }).catch(() => {});
      }
      return true;
    }
    if (res?.message) Message.warning(res.message);
    return false;
  } catch (error) {
    return false;
  }
}
