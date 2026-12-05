/**
 * 商家端商品发布页（goodsOperationSec）纯函数模块单元测试：
 * 覆盖 SKU 笛卡尔积、历史行保留、详情回显、批量/单元格校验、分类参数归一化、单/多规格载荷组装与定价边界。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  buildSkuTableColumns,
  buildSkuTableRows,
  generateSkuCode,
  generateSkuCombinations,
  generateSpuCode,
  getWeightedCharLength,
  parseDetailSkuList,
  truncateWeightedChars,
  validateBatchFillValues,
  validateSkuCellValue,
} from "../src/views/goods/goods-seller/helpers/goodsSkuHelper.mjs";
import {
  buildMultiSkuPayload,
  buildSingleSkuPayload,
  findMissingRequiredParams,
  getParamOptions,
  normalizeBrandId,
  normalizeGoodsParams,
  parseOssSelectionUrl,
  resolveGoodsMinPrice,
  resolveSubmitQuantity,
  tabForInvalidFields,
  validateScheduledUpperTime,
} from "../src/views/goods/goods-seller/helpers/goodsFormHelper.mjs";

test("generateSpuCode and generateSkuCode match backend timestamp prefix format", () => {
  const fixedDate = new Date(2026, 11, 5, 9, 8, 7);
  assert.equal(generateSpuCode(fixedDate, () => 0.05), "P2026120509080705");
  assert.equal(generateSkuCode(fixedDate, () => 0.0042), "S202612050908070042");
});

test("weighted char length counts Chinese as 2 and ASCII as 1", () => {
  assert.equal(getWeightedCharLength("红色XL"), 6);
  assert.equal(truncateWeightedChars("超级长的中文规格名称测试", 10), "超级长的中");
});

test("generateSkuCombinations builds Cartesian product and prioritizes first spec images", () => {
  const skuInfo = [
    {
      name: "颜色",
      spec_values: [
        { value: "红", images: ["https://img/red.png"] },
        { value: "蓝", images: ["https://img/blue.png"] },
      ],
    },
    {
      name: "尺码",
      spec_values: [{ value: "M" }, { value: "L" }],
    },
  ];
  const combos = generateSkuCombinations(skuInfo, ["https://img/default.png"]);
  assert.equal(combos.length, 4);
  assert.deepEqual(combos[0], { 颜色: "红", 尺码: "M", images: ["https://img/red.png"] });
  assert.deepEqual(combos[3], { 颜色: "蓝", 尺码: "L", images: ["https://img/blue.png"] });
});

test("buildSkuTableColumns toggles weight, appointment capacity, and quantity by goods type", () => {
  const physicalCols = buildSkuTableColumns({
    skuInfo: [{ name: "颜色" }],
    needsLogistics: true,
    isAppointmentGoods: false,
    isECouponGoods: false,
  });
  assert.deepEqual(
    physicalCols.map((c) => c.title),
    ["颜色", "价格", "重量", "库存", "SKU编码"],
  );

  const appointmentCols = buildSkuTableColumns({
    skuInfo: [{ name: "套餐" }],
    needsLogistics: false,
    isAppointmentGoods: true,
    isECouponGoods: false,
  });
  assert.deepEqual(
    appointmentCols.map((c) => c.title),
    ["套餐", "价格", "可预约数量", "SKU编码"],
  );

  const eCouponCols = buildSkuTableColumns({
    skuInfo: [{ name: "面额" }],
    needsLogistics: false,
    isAppointmentGoods: false,
    isECouponGoods: true,
  });
  assert.deepEqual(
    eCouponCols.map((c) => c.title),
    ["面额", "价格", "SKU编码"],
  );
});

test("buildSkuTableRows renders placeholder when values empty and preserves existing rows when adding values", () => {
  const emptySpecInfo = [{ name: "颜色", spec_values: [] }];
  const placeholderRows = buildSkuTableRows({
    skuInfo: emptySpecInfo,
    existingSkus: [],
    singleSku: { price: "99", weight: "1.5", quantity: "10" },
    inheritFallback: true,
  });
  assert.equal(placeholderRows.length, 1);
  assert.equal(placeholderRows[0]._isPlaceholder, true);
  assert.equal(placeholderRows[0]["颜色"], "-");
  assert.equal(placeholderRows[0].price, "99");

  const skuInfo = [
    { name: "颜色", spec_values: [{ value: "红" }, { value: "蓝" }] },
  ];
  const merged = buildSkuTableRows({
    skuInfo,
    existingSkus: [{ 颜色: "红", id: "sku-1", sn: "S-EXISTING", price: "88", quantity: "12", weight: "0.5" }],
    singleSku: { price: "99", weight: "1", quantity: "5" },
    inheritFallback: true,
    generateCode: () => "S-NEW",
  });
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, "sku-1");
  assert.equal(merged[0].sn, "S-EXISTING");
  assert.equal(merged[0].price, "88");
  assert.equal(merged[1].id, "");
  assert.equal(merged[1].sn, "S-NEW");
  assert.equal(merged[1].price, "88");
});

test("parseDetailSkuList distinguishes multi-spec and single-spec backend payloads", () => {
  const multi = parseDetailSkuList([
    {
      id: "1",
      sn: "S1",
      price: 19.9,
      quantity: 5,
      weight: 0.2,
      goodsGalleryList: ["https://img/1.png"],
      specList: [
        { specName: "颜色", specValue: "红", specNameId: "10", specValueId: "101" },
        { specName: "images", specImage: ["https://img/1.png"] },
      ],
    },
  ]);
  assert.equal(multi.isMultiSpec, true);
  assert.equal(multi.openImage, true);
  assert.equal(multi.skuInfo.length, 1);
  assert.equal(multi.skuInfo[0].name, "颜色");
  assert.equal(multi.skuTableData[0]["颜色"], "红");

  const single = parseDetailSkuList(
    [
      {
        id: "2",
        sn: "",
        price: 50,
        cost: 20,
        quantity: 100,
        weight: 1,
        goodsGalleryList: [],
        specList: [{ specName: "sn", specValue: "IGNORED" }],
      },
    ],
    { generateCode: () => "S-FALLBACK" },
  );
  assert.equal(single.isMultiSpec, false);
  assert.equal(single.singleSku.sn, "S-FALLBACK");
  assert.equal(single.singleSku.price, 50);
  assert.equal(single.singleSku.cost, 20);
});

test("validateBatchFillValues and validateSkuCellValue guard invalid numbers and decimals", () => {
  assert.equal(validateBatchFillValues({}).ok, false);
  assert.equal(validateBatchFillValues({ price: "-1" }).ok, false);
  assert.equal(validateBatchFillValues({ quantity: "1.5" }).ok, false);
  assert.equal(validateBatchFillValues({ price: "19.9", quantity: "10", weight: "0.5" }).ok, true);

  assert.equal(validateSkuCellValue("weight", "1.25").ok, true);
  assert.equal(validateSkuCellValue("weight", "-2").ok, false);
  assert.equal(validateSkuCellValue("quantity", "10").ok, true);
  assert.equal(validateSkuCellValue("quantity", "10.5").ok, false);
});

test("normalizeGoodsParams flattens grouped params, restores values by id/name, and sorts", () => {
  const response = [
    {
      groupName: "基础",
      params: [
        { id: 2, paramName: "产地", sort: 20, required: 1 },
        { id: 1, paramName: "材质", sort: 10, required: 1 },
      ],
    },
  ];
  const existing = [
    { goodsParamsItemDTOList: [{ paramId: "1", paramName: "材质", paramValue: "纯棉" }] },
  ];
  const result = normalizeGoodsParams(response, existing);
  assert.deepEqual(
    result.goodsParams.map((p) => p.paramName),
    ["材质", "产地"],
  );
  assert.equal(result.goodsParams[0].paramValue, "纯棉");
  assert.equal(result.goodsParams[1].paramValue, "");
  assert.deepEqual(findMissingRequiredParams(result.goodsParams, result.goodsParamsDTOList), ["产地"]);
});

test("buildSingleSkuPayload enforces type rules and forces zero quantity for e-coupon/appointment", () => {
  assert.equal(
    buildSingleSkuPayload({ singleSku: { price: "" }, needsLogistics: true }).ok,
    false,
  );
  assert.equal(
    buildSingleSkuPayload({ singleSku: { price: "10", quantity: "" }, needsLogistics: true }).ok,
    false,
  );

  const eCoupon = buildSingleSkuPayload({
    singleSku: { price: "29.9", quantity: "99", sn: "S-EC" },
    goodsGalleryFiles: ["https://img/cover.png"],
    needsLogistics: false,
    isECouponGoods: true,
  });
  assert.equal(eCoupon.ok, true);
  assert.equal(eCoupon.sku.quantity, 0);
  assert.equal(eCoupon.sku.weight, 0);
  assert.deepEqual(eCoupon.sku.images, ["https://img/cover.png"]);
  assert.equal(resolveSubmitQuantity({ quantity: 88 }, { isAppointmentGoods: true }), 0);
});

test("buildMultiSkuPayload validates placeholder, spec images, and per-row prices", () => {
  const placeholder = buildMultiSkuPayload({
    skuTableData: [{ _isPlaceholder: true }],
    skuInfo: [{ name: "颜色", spec_values: [] }],
  });
  assert.equal(placeholder.ok, false);

  const missingImage = buildMultiSkuPayload({
    skuTableData: [{ 颜色: "红", price: "10", quantity: "5", sn: "S1" }],
    skuInfo: [{ name: "颜色", spec_values: [{ value: "红", images: [] }] }],
    openImage: true,
  });
  assert.equal(missingImage.ok, false);
  assert.match(missingImage.message, /所有规格图片不能为空/);

  const valid = buildMultiSkuPayload({
    skuTableData: [
      { id: "k1", 颜色: "红", price: "39.9", quantity: "5", sn: "S1", weight: "0.4" },
      { id: "k2", 颜色: "蓝", price: "29.9", quantity: "8", sn: "S2", weight: "0.5" },
    ],
    skuInfo: [
      {
        name: "颜色",
        spec_values: [
          { value: "红", images: ["https://img/r.png"] },
          { value: "蓝", images: ["https://img/b.png"] },
        ],
      },
    ],
    openImage: true,
  });
  assert.equal(valid.ok, true);
  assert.equal(resolveGoodsMinPrice(valid.skuList), 29.9);
  assert.deepEqual(valid.skuList[0].images, ["https://img/r.png"]);
});

test("form utility helpers handle brand, OSS url, options, invalid field tabs, and scheduled time", () => {
  assert.equal(normalizeBrandId(0), "");
  assert.equal(normalizeBrandId("0"), "");
  assert.equal(normalizeBrandId("12345"), "12345");
  assert.equal(parseOssSelectionUrl("1001,https://cdn/a.png"), "https://cdn/a.png");
  assert.equal(parseOssSelectionUrl({ url: "https://cdn/b.png" }), "https://cdn/b.png");
  assert.deepEqual(getParamOptions(" 红 , 蓝 ,, 绿 "), ["红", "蓝", "绿"]);
  assert.equal(tabForInvalidFields({ goodsGalleryFiles: [] }), "specs");
  assert.equal(tabForInvalidFields({ templateId: [] }), "other");
  assert.equal(tabForInvalidFields({ goodsName: [] }), "basic");

  const now = new Date("2026/12/05 12:00:00").getTime();
  assert.equal(validateScheduledUpperTime("", now).ok, false);
  assert.equal(validateScheduledUpperTime("2026-12-05 11:59:59", now).ok, false);
  assert.equal(validateScheduledUpperTime("2026-12-05 12:05:00", now).ok, true);
});
