/** 运营与商家到货登记API工厂，沿用各端鉴权和请求前缀；作者 Bulbasaur；创建日期 2026-11-23。 */

/** 基于各端公共请求封装创建同一套查询和补货接口。 */
export function createArrivalApi(getRequest, putRequest) {
  const root = '/goods/arrival-notice';
  return {
    /** 查询SKU汇总，商家范围由服务端会话强制限定。 */
    summary: params => getRequest(root, params),
    /** 分页查看一个SKU的脱敏登记与通知结果。 */
    records: (skuId, params) => getRequest(`${root}/${encodeURIComponent(skuId)}/records`, params),
    /** 提交主动补货，同次网络重试复用requestId防止重复加库存。 */
    restock: (skuId, quantity, requestId) => putRequest(`${root}/restock/${encodeURIComponent(skuId)}`, { quantity, requestId }),
  };
}
