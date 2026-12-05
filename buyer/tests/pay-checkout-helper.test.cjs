/**
 * PC 买家端订单结算页纯函数（payHelper.mjs）单元测试
 * 覆盖配送方式过滤、发票解析、礼品卡多级优先级抵扣与勾选、跨店优惠券选中态同步及建单参数契约。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const helperUrl = pathToFileURL(
  path.join(__dirname, "../src/pages/payment/helpers/payHelper.mjs")
).href;

let helperPromise;
function loadHelper() {
  if (!helperPromise) {
    helperPromise = import(helperUrl);
  }
  return helperPromise;
}

test("filterAvailableShippingMethods preserves canonical order and ignores unknown codes", async () => {
  const { filterAvailableShippingMethods } = await loadHelper();
  assert.deepEqual(
    filterAvailableShippingMethods(["SELF_PICK_UP", "UNKNOWN", "LOGISTICS"]),
    [
      { value: "LOGISTICS", label: "物流" },
      { value: "SELF_PICK_UP", label: "自提" },
    ]
  );
  assert.deepEqual(filterAvailableShippingMethods([]), []);
  assert.deepEqual(filterAvailableShippingMethods(null), []);
});

test("resolveInvoiceDisplay handles 不开发票, title precedence, and blank fields", async () => {
  const { resolveInvoiceDisplay } = await loadHelper();

  assert.deepEqual(
    resolveInvoiceDisplay({
      personalName: "张三",
      receiptContent: " 不开发票 ",
    }),
    { hasInvoiceInfo: false, displayTitle: "张三" }
  );

  assert.deepEqual(
    resolveInvoiceDisplay({
      companyName: "星辰科技",
      receiptTitle: "默认抬头",
      receiptContent: "商品明细",
    }),
    { hasInvoiceInfo: true, displayTitle: "星辰科技" }
  );

  assert.deepEqual(resolveInvoiceDisplay({ receiptContent: "   " }), {
    hasInvoiceInfo: false,
    displayTitle: "",
  });
});

test("calcGiftCardDeductAmount follows 3-tier priority and guards invalid numbers", async () => {
  const { calcGiftCardDeductAmount } = await loadHelper();

  // 1. TradeDTO.giftCardDeductTotal 优先
  assert.equal(
    calcGiftCardDeductAmount({
      tradeGiftCardDeductTotal: "88.5",
      giftCardDeductItems: [{ deductAmount: 50 }],
      priceDetailDTO: { giftCardPrice: 20 },
    }),
    88.5
  );

  // 2. 次优使用 giftCardDeductItems 明细累加
  assert.equal(
    calcGiftCardDeductAmount({
      tradeGiftCardDeductTotal: 0,
      giftCardDeductItems: [
        { deductAmount: "30.25" },
        { deductAmount: 19.75 },
        { deductAmount: "not-a-number" },
      ],
      priceDetailDTO: { giftCardPrice: 10 },
    }),
    50
  );

  // 3. 兜底依次回退 priceDetailDTO.giftCardPrice > giftCardDiscountPrice > memberCardPrice
  assert.equal(
    calcGiftCardDeductAmount({
      priceDetailDTO: { giftCardDiscountPrice: "15.5", memberCardPrice: 9 },
    }),
    15.5
  );
  assert.equal(
    calcGiftCardDeductAmount({
      priceDetailDTO: { memberCardPrice: 12 },
    }),
    12
  );
  assert.equal(
    calcGiftCardDeductAmount({
      priceDetailDTO: { giftCardPrice: -5 },
    }),
    0
  );
});

test("extractSelectedGiftCardIds follows priority, normalizes to string, and deduplicates", async () => {
  const { extractSelectedGiftCardIds } = await loadHelper();

  assert.deepEqual(
    extractSelectedGiftCardIds({
      selectedGiftCardIds: [101, "101", "202", null, ""],
      giftCardDeductItems: [{ credentialId: 999 }],
    }),
    ["101", "202"]
  );

  assert.deepEqual(
    extractSelectedGiftCardIds({
      giftCardDeductItems: [{ credentialId: 301 }, { credentialId: "302" }],
    }),
    ["301", "302"]
  );

  assert.deepEqual(
    extractSelectedGiftCardIds({
      priceDetailDTO: { usedGiftCardCredentialId: 405 },
    }),
    ["405"]
  );

  assert.deepEqual(extractSelectedGiftCardIds(null), []);
});

test("formatGiftFaceValue and formatGiftExpire format edge values properly", async () => {
  const { formatGiftFaceValue, formatGiftExpire } = await loadHelper();

  assert.equal(formatGiftFaceValue(100), "100");
  assert.equal(formatGiftFaceValue("99.50"), "99.5");
  assert.equal(formatGiftFaceValue(12.345), "12.35");
  assert.equal(formatGiftFaceValue(null), "—");
  assert.equal(formatGiftFaceValue(""), "—");

  assert.equal(formatGiftExpire(null), "长期有效");
  assert.equal(formatGiftExpire({ expireTime: "invalid-date" }), "长期有效");
  assert.equal(formatGiftExpire({ expireTime: "2099-12-31T23:59:59" }), "长期有效");
  assert.equal(formatGiftExpire({ expireTime: "2027-03-08T10:00:00" }), "2027-03-08 到期");
});

test("extractSelectedCouponMap and resolveUsedCouponIds keep platform and all multi-store coupons", async () => {
  const { extractSelectedCouponMap, resolveUsedCouponIds } = await loadHelper();

  const tradeResult = {
    platformCoupon: { memberCoupon: { id: "c-plat" } },
    storeCoupons: {
      storeA: { memberCoupon: { id: "c-store-1" } },
      storeB: { memberCoupon: { id: "c-store-2" } },
    },
  };
  const selectedMap = extractSelectedCouponMap(tradeResult);
  assert.deepEqual(Object.keys(selectedMap).sort(), [
    "c-plat",
    "c-store-1",
    "c-store-2",
  ]);

  const usedIds = resolveUsedCouponIds(
    [
      { id: "c-plat" },
      { id: "c-unused" },
      { id: "c-store-1" },
      { id: "c-store-2" },
    ],
    selectedMap
  );
  assert.deepEqual(usedIds, ["c-plat", "c-store-1", "c-store-2"]);
});

test("calcTotalSkuQuantity, formatCouponUseScope, getShopGiftItems, and buildCreateTradePayload preserve contracts", async () => {
  const {
    calcTotalSkuQuantity,
    formatCouponUseScope,
    getShopGiftItems,
    buildCreateTradePayload,
  } = await loadHelper();

  assert.equal(
    calcTotalSkuQuantity([{ num: 2 }, { num: "3" }, { num: 0 }, {}]),
    5
  );
  assert.equal(calcTotalSkuQuantity(null), 0);

  assert.equal(formatCouponUseScope("ALL", "platform"), "平台全部商品可用");
  assert.equal(
    formatCouponUseScope("PORTION_GOODS", "旗舰店"),
    "旗舰店部分商品可用"
  );
  assert.equal(
    formatCouponUseScope("PORTION_GOODS_CATEGORY", "旗舰店"),
    "旗舰店部分分类商品可用"
  );

  assert.deepEqual(getShopGiftItems({ giftItemList: [{ skuId: "g1" }] }), [
    { skuId: "g1" },
  ]);
  assert.deepEqual(getShopGiftItems({}), []);

  // 无备注时不能携带 remark 字段
  const noRemarkPayload = buildCreateTradePayload({
    way: "CART",
    goodsList: [{ storeId: "s1", remark: "" }],
  });
  assert.deepEqual(noRemarkPayload, { client: "PC", way: "CART" });
  assert.equal("remark" in noRemarkPayload, false);

  // 有备注时仅收集非空备注店铺
  const withRemarkPayload = buildCreateTradePayload({
    way: "BUY_NOW",
    goodsList: [
      { storeId: "s1", remark: "周末派送" },
      { storeId: "s2", remark: "" },
    ],
  });
  assert.deepEqual(withRemarkPayload, {
    client: "PC",
    way: "BUY_NOW",
    remark: [{ remark: "周末派送", storeId: "s1" }],
  });
});
