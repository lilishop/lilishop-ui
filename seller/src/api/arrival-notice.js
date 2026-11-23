/** 商家后台缺货登记接口，后端强制当前店铺范围；作者 Bulbasaur；创建日期 2026-11-23。 */
import { getRequest, putRequest } from '@/libs/axios';
import { createArrivalApi } from '../../../shared/arrival-api';
export const arrivalApi = createArrivalApi(getRequest, putRequest);
