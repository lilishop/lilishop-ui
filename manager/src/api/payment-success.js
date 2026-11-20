/**
 * 支付成功页配置辅助接口，保存配置复用系统设置API。
 * @author Bulbasaur
 * @since 2026-11-19
 */
import { getRequest, postRequestWithNoForm } from '@/libs/axios';

/** 获取已选商品，含失效项，供配置回显。 */
export const getPaymentSuccessGoods = () => getRequest('/payment/success-page/goods');

/** 预览当前选品规则，不保存配置或触发推广。 */
export const previewPaymentSuccessGoods = config => postRequestWithNoForm('/payment/success-page/preview', config);
