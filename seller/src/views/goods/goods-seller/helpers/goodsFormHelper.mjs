/**
 * 商家端商品发布页（goodsOperationSec）表单归一化、参数合并与提交载荷组装纯函数模块。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

/**
 * 无品牌时后端使用 0，前端选择器空值使用空字符串，避免 el-select 直接展示 0。
 *
 * @param {string|number|null|undefined} id 原始品牌 ID
 * @returns {string|number} 归一化后的品牌 ID
 */
export function normalizeBrandId(id) {
  if (id === 0 || id === "0" || id == null || id === "") return "";
  return id;
}

/**
 * 解析 OSS 图片选择器返回的条目（兼容 "id,url" 字符串和 { url } 对象）。
 *
 * @param {string|object|null|undefined} item OSS 返回条目
 * @returns {string} 图片 URL
 */
export function parseOssSelectionUrl(item) {
  if (!item) return "";
  if (typeof item === "string") {
    const index = item.indexOf(",");
    return index >= 0 ? item.slice(index + 1) : item;
  }
  return item.url || "";
}

/**
 * 拆分逗号分隔的商品参数下拉选项。
 *
 * @param {string|null|undefined} options 原始逗号分隔字符串
 * @returns {string[]} 清洗后的选项数组
 */
export function getParamOptions(options) {
  if (!options) return [];
  return String(options)
    .split(",")
    .map((i) => i.trim())
    .filter((i) => i);
}

/**
 * 合并分类参数定义与商品已保存参数值，输出拉平排序后的参数列表及表单校验数组。
 *
 * @param {Array|object} categoryParamsResponse 分类参数接口响应（支持数组或 { result: [] }，支持分组或平铺结构）
 * @param {Array} [existingParamsDTOList=[]] 商品已保存的 goodsParamsDTOList
 * @returns {{ goodsParamsDTOList: Array, goodsParams: Array, formGoodsParams: Array }} 归一化后的参数结果
 */
export function normalizeGoodsParams(categoryParamsResponse, existingParamsDTOList = []) {
  const list = Array.isArray(categoryParamsResponse)
    ? categoryParamsResponse
    : Array.isArray(categoryParamsResponse?.result)
      ? categoryParamsResponse.result
      : [];
  if (!list.length) {
    return {
      goodsParamsDTOList: Array.isArray(existingParamsDTOList) ? existingParamsDTOList : [],
      goodsParams: [],
      formGoodsParams: [],
    };
  }

  const sourceList = Array.isArray(existingParamsDTOList) ? existingParamsDTOList : [];
  const mergedSelected = new Map();
  const selectedList = [];
  sourceList.forEach((item) => {
    if (!item) return;
    if (Array.isArray(item.goodsParamsItemDTOList)) {
      selectedList.push(...item.goodsParamsItemDTOList);
    } else if (item.paramId || item.paramName) {
      selectedList.push(item);
    }
  });
  selectedList.forEach((param) => {
    if (!param) return;
    const key = param.paramId ? String(param.paramId) : param.paramName;
    if (!key) return;
    mergedSelected.set(key, param);
  });

  const normalizedDTOList = Array.from(mergedSelected.values()).map((p) => ({
    paramId: p.paramId ? String(p.paramId) : "",
    paramName: p.paramName,
    paramValue: p.paramValue,
    isIndex: p.isIndex || 0,
    required: p.required || 0,
    sort: p.sort || 0,
  }));

  const findSelectedValue = (param) => {
    if (!param) return undefined;
    const byId = mergedSelected.get(String(param.id));
    if (byId) return byId.paramValue;
    const byName = mergedSelected.get(param.paramName);
    if (byName) return byName.paramValue;
    return undefined;
  };

  const isGrouped = Boolean(list[0] && Array.isArray(list[0].params));
  const flatParams = isGrouped
    ? list.reduce((acc, g) => {
      if (g && Array.isArray(g.params)) {
        acc.push(...g.params);
      }
      return acc;
    }, [])
    : list;

  const goodsParams = flatParams
    .map((p) => {
      const selectedValue = findSelectedValue(p);
      return {
        ...p,
        paramValue: selectedValue !== undefined ? selectedValue : (p.paramValue || ""),
      };
    })
    .sort((a, b) => Number(a.sort || 0) - Number(b.sort || 0));

  const formGoodsParams = goodsParams.map((param) => ({
    paramValue: param.paramValue || "",
  }));

  return {
    goodsParamsDTOList: normalizedDTOList,
    goodsParams,
    formGoodsParams,
  };
}

/**
 * 检查分类必填商品参数是否均已填写。
 *
 * @param {Array} goodsParams 分类参数列表
 * @param {Array} goodsParamsDTOList 已填参数 DTO 列表
 * @returns {string[]} 缺失的必填参数名称列表
 */
export function findMissingRequiredParams(goodsParams = [], goodsParamsDTOList = []) {
  const missing = [];
  const dtoList = Array.isArray(goodsParamsDTOList) ? goodsParamsDTOList : [];
  (goodsParams || []).forEach((param) => {
    if (!param || !param.required) return;
    const filled = dtoList.some(
      (item) => String(item.paramId) === String(param.id) && Boolean(item.paramValue),
    );
    if (!filled) {
      missing.push(param.paramName);
    }
  });
  return missing;
}

/**
 * 将表单校验失败的字段集合映射为页面滚动锚点 Tab 名称。
 *
 * @param {Record<string, any>} fields Element Plus 表单校验失败字段对象
 * @returns {string} 目标 Tab 标识（basic / specs / price / other）
 */
export function tabForInvalidFields(fields) {
  const keys = Object.keys(fields || {});
  for (const key of keys) {
    if (key === "goodsGalleryFiles" || key === "goodsVideo" || key === "intro" || key === "skuList") {
      return "specs";
    }
    if (key === "salesModel") {
      return "price";
    }
    if (key === "shopCategory" || key === "templateId" || key === "weight") {
      return "other";
    }
  }
  return "basic";
}

/**
 * 解析 SKU 提交库存：电子卡券（E_COUPON）与预约商品（APPOINTMENT_GOODS）固定提交 0。
 *
 * @param {object} sku SKU 行对象
 * @param {object} flags 商品类型标识
 * @param {boolean} flags.isECouponGoods 是否电子卡券商品
 * @param {boolean} flags.isAppointmentGoods 是否预约服务商品
 * @returns {number|string} 提交给后端的库存值
 */
export function resolveSubmitQuantity(sku, { isECouponGoods = false, isAppointmentGoods = false } = {}) {
  if (isECouponGoods || isAppointmentGoods) {
    return 0;
  }
  return sku.quantity;
}

/**
 * 校验并组装单规格模式下的提交 SKU 对象。
 *
 * @param {object} options 组装上下文
 * @returns {{ ok: boolean, tab?: string, message?: string, sku?: object }} 校验与组装结果
 */
export function buildSingleSkuPayload({
  singleSku = {},
  goodsGalleryFiles = [],
  needsLogistics = false,
  isECouponGoods = false,
  isAppointmentGoods = false,
  slotCapacities,
}) {
  const p = singleSku.price;
  if (p === "" || p == null || Number.isNaN(Number(p)) || Number(p) < 0) {
    return { ok: false, tab: "price", message: "请在规格设置中填写商品价格！" };
  }
  if (!isECouponGoods && !isAppointmentGoods) {
    const q = singleSku.quantity;
    if (q === "" || q == null || Number.isNaN(Number(q)) || Number(q) < 0) {
      return { ok: false, tab: "price", message: "请在规格设置中填写商品库存！" };
    }
  }
  if (needsLogistics) {
    const w = singleSku.weight;
    if (w === "" || w == null || Number.isNaN(Number(w)) || Number(w) < 0) {
      return { ok: false, tab: "price", message: "请在规格设置中填写商品物流重量！" };
    }
  }

  const skuCopy = {
    cost: 1,
    price: Number(singleSku.price),
    quantity: resolveSubmitQuantity(singleSku, { isECouponGoods, isAppointmentGoods }),
    sn: singleSku.sn || "",
    weight: needsLogistics ? Number(singleSku.weight || 0) : 0,
    images:
      singleSku.images && singleSku.images.length > 0
        ? singleSku.images
        : (goodsGalleryFiles || []).slice(0, 1),
  };
  if (singleSku.id) {
    skuCopy.id = singleSku.id;
  }
  if (isAppointmentGoods && slotCapacities !== undefined) {
    skuCopy.slotCapacities = slotCapacities;
  }
  return { ok: true, sku: skuCopy };
}

/**
 * 校验并组装多规格模式下的提交 SKU 列表。
 *
 * @param {object} options 组装上下文
 * @returns {{ ok: boolean, tab?: string, message?: string, skuList?: Array }} 校验与组装结果
 */
export function buildMultiSkuPayload({
  skuTableData = [],
  skuInfo = [],
  openImage = false,
  baseWeight,
  isECouponGoods = false,
  isAppointmentGoods = false,
  buildSlotCapacities,
}) {
  if (!Array.isArray(skuTableData) || skuTableData.length === 0 || skuTableData[0]._isPlaceholder) {
    return { ok: false, tab: "price", message: "已开启多规格，请至少添加一个有效的规格值！" };
  }

  const skuInfoNames = skuInfo.map((n) => n.name);
  let containEmptyImage = false;
  const skuList = [];

  skuTableData.forEach((sku) => {
    const skuCopy = {
      cost: 1,
      price: sku.price,
      quantity: resolveSubmitQuantity(sku, { isECouponGoods, isAppointmentGoods }),
      sn: sku.sn,
      images: [],
    };
    if (openImage && skuInfo[0]) {
      (skuInfo[0].spec_values || []).forEach((item) => {
        if (!item.images || item.images.length === 0) {
          containEmptyImage = true;
          return;
        }
        if (item.value === sku[skuInfo[0].name]) {
          skuCopy.images = item.images;
        }
      });
    }
    if (sku.weight) {
      skuCopy.weight = sku.weight;
    }
    if (baseWeight) {
      skuCopy.weight = baseWeight;
    }
    if (sku.id) {
      skuCopy.id = sku.id;
    }
    for (const skuInfoName of skuInfoNames) {
      skuCopy[skuInfoName] = sku[skuInfoName];
    }
    if (isAppointmentGoods && typeof buildSlotCapacities === "function") {
      skuCopy.slotCapacities = buildSlotCapacities(sku);
    }
    skuList.push(skuCopy);
  });

  if (containEmptyImage) {
    return { ok: false, tab: "price", message: "开启规格图片，所有规格图片不能为空！" };
  }
  if (skuList.length === 0) {
    return { ok: false, tab: "price", message: "已开启多规格，请至少添加一个有效的规格值！" };
  }
  for (let i = 0; i < skuList.length; i++) {
    const skuPrice = skuList[i].price;
    if (skuPrice === "" || skuPrice == null || Number.isNaN(Number(skuPrice)) || Number(skuPrice) < 0) {
      return { ok: false, tab: "price", message: `请在价格库存中填写第 ${i + 1} 行规格的商品价格！` };
    }
  }

  return { ok: true, skuList };
}

/**
 * 计算 SPU 展示价：取全部有效非负 SKU 价格的最小值，无有效值时兜底为 0。
 *
 * @param {Array} skuList 提交 SKU 列表
 * @returns {number} 商品 SPU 价格
 */
export function resolveGoodsMinPrice(skuList = []) {
  const list = Array.isArray(skuList) ? skuList : [];
  const validPrices = list
    .map((s) => Number(s.price))
    .filter((p) => !Number.isNaN(p) && p >= 0);
  if (validPrices.length > 0) {
    return Math.min(...validPrices);
  }
  if (list[0] && list[0].price !== undefined && !Number.isNaN(Number(list[0].price))) {
    return Number(list[0].price);
  }
  return 0;
}

/**
 * 校验定时上架时间（必须非空且晚于当前时间）。
 *
 * @param {string} scheduledUpperTime 定时上架时间字符串（如 yyyy-MM-dd HH:mm:ss）
 * @param {number} [nowMs=Date.now()] 当前毫秒时间戳
 * @returns {{ ok: boolean, message?: string }} 校验结果
 */
export function validateScheduledUpperTime(scheduledUpperTime, nowMs = Date.now()) {
  if (!scheduledUpperTime) {
    return { ok: false, message: "请选择定时上架时间！" };
  }
  const targetMs = new Date(String(scheduledUpperTime).replace(/-/g, "/")).getTime();
  if (Number.isNaN(targetMs) || targetMs <= nowMs) {
    return { ok: false, message: "定时上架时间必须晚于当前时间！" };
  }
  return { ok: true };
}
