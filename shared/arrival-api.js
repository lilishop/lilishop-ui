/** 运营与商家到货登记API工厂，沿用各端鉴权和请求前缀；作者 Bulbasaur；创建日期 2026-11-23。 */

/**
 * @typedef {import('./types/api').ManagerComponents['schemas']['GoodsArrivalSummaryVO']} GoodsArrivalSummaryVO
 * @typedef {import('./types/api').ManagerComponents['schemas']['GoodsArrivalRecordVO']} GoodsArrivalRecordVO
 * @typedef {import('./types/api').ManagerComponents['schemas']['GoodsArrivalSearchParams']} GoodsArrivalSearchParams
 * @typedef {import('./types/api').ResultMessage<import('./types/api').PageResult<GoodsArrivalSummaryVO>>} ArrivalSummaryResponse
 * @typedef {import('./types/api').ResultMessage<import('./types/api').PageResult<GoodsArrivalRecordVO>>} ArrivalRecordsResponse
 * @typedef {import('./types/api').ResultMessage<unknown>} ArrivalRestockResponse
 * @typedef {(url: string, params?: Record<string, unknown>) => Promise<any>} GetRequestFn
 * @typedef {(url: string, data?: Record<string, unknown>) => Promise<any>} PutRequestFn
 * @typedef {{
 *   summary: (params?: GoodsArrivalSearchParams & Record<string, unknown>) => Promise<ArrivalSummaryResponse>;
 *   records: (skuId: string, params?: Record<string, unknown>) => Promise<ArrivalRecordsResponse>;
 *   restock: (skuId: string, quantity: number, requestId: string) => Promise<ArrivalRestockResponse>;
 * }} GoodsArrivalApi
 */

/**
 * 基于各端公共请求封装创建同一套查询和补货接口。
 * @param {GetRequestFn} getRequest GET 请求函数
 * @param {PutRequestFn} putRequest PUT 请求函数
 * @returns {GoodsArrivalApi} 到货登记接口集合
 */
export function createArrivalApi(getRequest, putRequest) {
  const root = '/goods/arrival-notice';
  return {
    /**
     * 查询SKU汇总，商家范围由服务端会话强制限定。
     * @param {GoodsArrivalSearchParams & Record<string, unknown>} [params] 查询参数
     * @returns {Promise<ArrivalSummaryResponse>} SKU 缺货登记汇总分页
     */
    summary: (params) => getRequest(root, params),
    /**
     * 分页查看一个SKU的脱敏登记与通知结果。
     * @param {string} skuId SKU ID
     * @param {Record<string, unknown>} [params] 分页与状态筛选参数
     * @returns {Promise<ArrivalRecordsResponse>} 登记通知记录分页
     */
    records: (skuId, params) => getRequest(`${root}/${encodeURIComponent(skuId)}/records`, params),
    /**
     * 提交主动补货，同次网络重试复用requestId防止重复加库存。
     * @param {string} skuId SKU ID
     * @param {number} quantity 增加库存数量
     * @param {string} requestId 幂等请求 ID
     * @returns {Promise<ArrivalRestockResponse>} 补货结果
     */
    restock: (skuId, quantity, requestId) => putRequest(`${root}/restock/${encodeURIComponent(skuId)}`, { quantity, requestId }),
  };
}
