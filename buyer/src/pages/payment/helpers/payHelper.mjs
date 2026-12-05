/**
 * PC 买家端订单结算页（Pay.vue）纯函数辅助模块
 * 负责结算价格汇总、发票信息解析、礼品卡勾选与抵扣金额计算、优惠券选中态同步及建单参数构建。
 * 仅处理无副作用的数据转换与展示计算，不改变后端算价及支付结算口径。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

/** 支持的配送方式定义（顺序决定界面展示顺序） */
export const SHIPPING_WAYS = Object.freeze([
  { value: "LOGISTICS", label: "物流" },
  { value: "SELF_PICK_UP", label: "自提" },
]);

/**
 * 按后端返回的配送方式编码过滤出界面可选项，保持标准展示顺序。
 *
 * @param {string[]|null|undefined} availableCodes 后端返回的可用配送方式列表
 * @returns {Array<{value: string, label: string}>} 过滤后的配送方式列表
 */
export function filterAvailableShippingMethods(availableCodes) {
  if (!Array.isArray(availableCodes) || availableCodes.length === 0) {
    return [];
  }
  const codeSet = new Set(availableCodes.map((code) => String(code)));
  return SHIPPING_WAYS.filter((item) => codeSet.has(item.value));
}

/**
 * 解析结算页发票展示状态与抬头标题。
 * 当 receiptContent 为「不开发票」时视为未开启发票。
 *
 * @param {Record<string, any>|null|undefined} invoiceData 发票对象（receiptVO）
 * @returns {{ hasInvoiceInfo: boolean, displayTitle: string }} 发票展示信息
 */
export function resolveInvoiceDisplay(invoiceData) {
  const data = invoiceData || {};
  const displayTitle =
    data.personalName || data.companyName || data.receiptTitle || "";
  const content = data.receiptContent;
  if (content && String(content).trim() === "不开发票") {
    return { hasInvoiceInfo: false, displayTitle };
  }
  const hasInvoiceInfo = Boolean(
    (displayTitle && String(displayTitle).trim()) ||
      (content && String(content).trim())
  );
  return { hasInvoiceInfo, displayTitle };
}

/**
 * 计算礼品卡总抵扣金额（单位：元）。
 * 优先级：TradeDTO.giftCardDeductTotal > giftCardDeductItems 明细累加 > priceDetailDTO 兼容字段。
 *
 * @param {{
 *   tradeGiftCardDeductTotal?: number|string|null,
 *   giftCardDeductItems?: Array<{deductAmount?: number|string}>,
 *   priceDetailDTO?: Record<string, any>
 * }} input 结算礼品卡抵扣相关数据
 * @returns {number} 抵扣金额（元），异常值兜底返回 0
 */
export function calcGiftCardDeductAmount({
  tradeGiftCardDeductTotal = null,
  giftCardDeductItems = [],
  priceDetailDTO = {},
} = {}) {
  if (
    tradeGiftCardDeductTotal != null &&
    tradeGiftCardDeductTotal !== "" &&
    Number(tradeGiftCardDeductTotal) > 0
  ) {
    return Number(tradeGiftCardDeductTotal);
  }
  const items = Array.isArray(giftCardDeductItems) ? giftCardDeductItems : [];
  let sum = 0;
  items.forEach((it) => {
    const amt = Number(it?.deductAmount || 0);
    if (Number.isFinite(amt)) {
      sum += amt;
    }
  });
  if (sum > 0) {
    return sum;
  }
  const p = priceDetailDTO || {};
  const raw =
    p.giftCardPrice != null
      ? p.giftCardPrice
      : p.giftCardDiscountPrice != null
        ? p.giftCardDiscountPrice
        : p.memberCardPrice != null
          ? p.memberCardPrice
          : 0;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * 从结算响应（TradeDTO）中提取当前已选礼品卡凭证 ID 列表（统一转为字符串并去重）。
 * 优先级：selectedGiftCardIds > giftCardDeductItems[].credentialId > 历史单卡兼容字段。
 *
 * @param {Record<string, any>|null|undefined} result 结算接口返回的 TradeDTO
 * @returns {string[]} 已选礼品卡凭证 ID 数组
 */
export function extractSelectedGiftCardIds(result) {
  if (!result) {
    return [];
  }
  const selectedIds = result.selectedGiftCardIds;
  if (Array.isArray(selectedIds) && selectedIds.length) {
    return Array.from(
      new Set(
        selectedIds
          .map((id) => (id != null && id !== "" ? String(id) : ""))
          .filter(Boolean)
      )
    );
  }
  const items = Array.isArray(result.giftCardDeductItems)
    ? result.giftCardDeductItems
    : [];
  if (items.length) {
    return Array.from(
      new Set(
        items
          .map((it) =>
            it?.credentialId != null && it.credentialId !== ""
              ? String(it.credentialId)
              : ""
          )
          .filter(Boolean)
      )
    );
  }
  const pd = result.priceDetailDTO || {};
  const singleId =
    result.selectedGiftCardCredentialId ||
    result.usedGiftCardCredentialId ||
    pd.selectedGiftCardCredentialId ||
    pd.usedGiftCardCredentialId ||
    (result.selectedGiftCard &&
      (result.selectedGiftCard.id || result.selectedGiftCard.credentialId)) ||
    (result.giftCardCashSelected && result.giftCardCashSelected.id) ||
    null;
  return singleId != null && singleId !== "" ? [String(singleId)] : [];
}

/**
 * 格式化礼品卡面值：整数去小数位，小数保留最多两位并去尾部多余 0；空值返回 "—"。
 *
 * @param {number|string|null|undefined} val 礼品卡面值（元）
 * @returns {string} 格式化后的面值文本
 */
export function formatGiftFaceValue(val) {
  if (val == null || val === "") {
    return "—";
  }
  const n = Number(val);
  if (Number.isNaN(n)) {
    return String(val);
  }
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, "");
}

/**
 * 格式化礼品卡有效期文案。
 * 无过期时间、非法时间或年份 >= 2099 均视为「长期有效」。
 *
 * @param {{ expireTime?: string|number|Date }|null|undefined} row 礼品卡对象
 * @returns {string} 有效期展示文本
 */
export function formatGiftExpire(row) {
  const t = row && row.expireTime;
  if (!t) {
    return "长期有效";
  }
  const d = new Date(t);
  if (Number.isNaN(d.getTime()) || d.getFullYear() >= 2099) {
    return "长期有效";
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day} 到期`;
}

/**
 * 从结算数据中提取所有已选优惠券映射（包含平台券与全部已选店铺券）。
 *
 * @param {Record<string, any>|null|undefined} result 结算接口返回的 TradeDTO
 * @returns {Record<string, any>} 以 memberCoupon.id 为键的已选优惠券映射
 */
export function extractSelectedCouponMap(result) {
  const selected = {};
  if (!result) {
    return selected;
  }
  const platformCouponId = result.platformCoupon?.memberCoupon?.id;
  if (platformCouponId) {
    selected[platformCouponId] = result.platformCoupon;
  }
  if (result.storeCoupons && typeof result.storeCoupons === "object") {
    Object.values(result.storeCoupons).forEach((couponEntry) => {
      const storeCouponId = couponEntry?.memberCoupon?.id;
      if (storeCouponId) {
        selected[storeCouponId] = couponEntry;
      }
    });
  }
  return selected;
}

/**
 * 计算可用优惠券列表中处于已选中状态的优惠券 ID 列表。
 *
 * @param {Array<{ id?: string|number }>} couponList 可用优惠券列表
 * @param {Record<string, any>} selectedCouponMap 已选优惠券映射
 * @returns {Array<string|number>} 已选优惠券 ID 列表
 */
export function resolveUsedCouponIds(couponList, selectedCouponMap) {
  if (!Array.isArray(couponList) || !selectedCouponMap) {
    return [];
  }
  const usedIds = [];
  couponList.forEach((item) => {
    if (
      item?.id != null &&
      selectedCouponMap[item.id] &&
      item.id === selectedCouponMap[item.id]?.memberCoupon?.id
    ) {
      usedIds.push(item.id);
    }
  });
  return usedIds;
}

/**
 * 计算结算商品 SKU 总件数。
 *
 * @param {Array<{ num?: number|string }>|null|undefined} skuList 结算 SKU 列表
 * @returns {number} 商品总件数
 */
export function calcTotalSkuQuantity(skuList) {
  if (!Array.isArray(skuList)) {
    return 0;
  }
  return skuList.reduce((sum, item) => sum + (Number(item?.num) || 0), 0);
}

/**
 * 返回店铺随单实物赠品列表，无赠品时返回空数组。
 *
 * @param {{ giftItemList?: Array<any> }|null|undefined} shop 店铺购物车分组对象
 * @returns {Array<any>} 赠品列表
 */
export function getShopGiftItems(shop) {
  if (shop && Array.isArray(shop.giftItemList) && shop.giftItemList.length > 0) {
    return shop.giftItemList;
  }
  return [];
}

/**
 * 生成优惠券适用范围展示文案。
 *
 * @param {string|null|undefined} type 范围类型（ALL / PORTION_GOODS / PORTION_GOODS_CATEGORY）
 * @param {string|null|undefined} storeName 店铺名称（"platform" 表示平台通用）
 * @returns {string} 可用范围描述
 */
export function formatCouponUseScope(type, storeName) {
  const shop = storeName && storeName !== "platform" ? storeName : "平台";
  let goods = "全部商品";
  switch (type) {
    case "ALL":
      goods = "全部商品";
      break;
    case "PORTION_GOODS":
      goods = "部分商品";
      break;
    case "PORTION_GOODS_CATEGORY":
      goods = "部分分类商品";
      break;
    default:
      break;
  }
  return `${shop}${goods}可用`;
}

/**
 * 构建提交订单（createTrade）请求体。
 * 仅收集填写了非空备注的店铺；当所有店铺均无备注时省略 remark 字段以保持接口契约一致。
 *
 * @param {{
 *   way?: string,
 *   goodsList?: Array<{ storeId?: string, remark?: string }>,
 *   client?: string
 * }} input 建单参数来源
 * @returns {{ client: string, way?: string, remark?: Array<{ remark: string, storeId: string }> }} 建单请求体
 */
export function buildCreateTradePayload({
  way,
  goodsList = [],
  client = "PC",
} = {}) {
  const params = {
    client,
    way,
  };
  const remarks = [];
  if (Array.isArray(goodsList)) {
    goodsList.forEach((shop) => {
      if (shop?.remark) {
        remarks.push({
          remark: shop.remark,
          storeId: shop.storeId,
        });
      }
    });
  }
  if (remarks.length > 0) {
    params.remark = remarks;
  }
  return params;
}
