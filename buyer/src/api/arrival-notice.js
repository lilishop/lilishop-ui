/** SKU到货登记接口；作者 Bulbasaur；创建日期 2026-11-22。 */
import request, { Method } from '@/plugins/request.js';

/** 查询当前会员的登记状态。 */
export function getArrivalState(skuId) {
  return request({ url: `/buyer/members/arrival-notice/${encodeURIComponent(skuId)}`, method: Method.GET, needToken: true });
}
/** 创建当前会员的登记，PC使用站内信；显式发送JSON，避免共用拦截器按表单编码。 */
export function registerArrival(skuId) {
  return request({ url: `/buyer/members/arrival-notice/${encodeURIComponent(skuId)}`, method: Method.POST, needToken: true, headers: { 'Content-Type': 'application/json' }, data: {} });
}
/** 幂等取消当前会员的登记。 */
export function cancelArrival(skuId) {
  return request({ url: `/buyer/members/arrival-notice/${encodeURIComponent(skuId)}`, method: Method.DELETE, needToken: true });
}
